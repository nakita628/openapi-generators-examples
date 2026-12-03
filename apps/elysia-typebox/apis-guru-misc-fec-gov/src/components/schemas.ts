import { t } from 'elysia'

export const AuditCandidateSearchSchema = t.Object({
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
})

export const AuditCandidateSearchListSchema = t.Object({
  results: t.Optional(t.Array(AuditCandidateSearchSchema)),
})

export const AuditCaseSubCategorySchema = t.Object({
  sub_category_id: t.Optional(t.String()),
  sub_category_name: t.Optional(t.String()),
})

export const AuditCaseCategoryRelationSchema = t.Object({
  primary_category_id: t.Optional(t.String()),
  primary_category_name: t.Optional(t.String()),
  sub_category_list: t.Optional(t.Array(AuditCaseSubCategorySchema)),
})

export const AuditCaseSchema = t.Object({
  audit_case_id: t.Optional(t.String()),
  audit_id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  candidate_id: t.Optional(t.String()),
  candidate_name: t.Optional(t.String()),
  committee_description: t.Optional(t.String()),
  committee_designation: t.Optional(t.String()),
  committee_id: t.Optional(t.String()),
  committee_name: t.Optional(t.String()),
  committee_type: t.Optional(t.String()),
  cycle: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  far_release_date: t.Optional(t.Date()),
  link_to_report: t.Optional(
    t.Union([t.String({ description: '\nURL for retrieving the PDF document\n' }), t.Null()]),
  ),
  primary_category_list: t.Optional(t.Array(AuditCaseCategoryRelationSchema)),
})

export const OffsetInfoSchema = t.Object({
  count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  pages: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const AuditCaseCategoryRelationPageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(AuditCaseCategoryRelationSchema)),
})

export const AuditCasePageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(AuditCaseSchema)),
})

export const AuditCaseSubCategoryPageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(AuditCaseSubCategorySchema)),
})

export const AuditCategoryRelationSchema = t.Object({
  sub_category_id: t.Optional(t.String()),
  sub_category_name: t.Optional(t.String()),
})

export const AuditCategorySchema = t.Object({
  primary_category_id: t.Optional(t.String()),
  primary_category_name: t.Optional(t.String()),
  sub_category_list: t.Optional(t.Array(AuditCategoryRelationSchema)),
})

export const AuditCategoryPageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(AuditCategorySchema)),
})

export const AuditCategoryRelationPageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(AuditCategoryRelationSchema)),
})

export const AuditCommitteeSearchSchema = t.Object({
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
})

export const AuditCommitteeSearchListSchema = t.Object({
  results: t.Optional(t.Array(AuditCommitteeSearchSchema)),
})

export const AuditPrimaryCategorySchema = t.Object({
  primary_category_id: t.Optional(t.String()),
  primary_category_name: t.Optional(t.String()),
})

export const AuditPrimaryCategoryPageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(AuditPrimaryCategorySchema)),
})

export const BaseF3FilingSchema = t.Object({
  amended_address: t.Optional(t.Union([t.String(), t.Null()])),
  amended_by: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  amendment: t.Optional(t.Union([t.String(), t.Null()])),
  amendment_chain: t.Optional(
    t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ),
  beginning_image_number: t.Optional(t.String()),
  candidate_first_name: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_id: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_last_name: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_middle_name: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_name: t.Optional(t.String()),
  candidate_prefix: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_suffix: t.Optional(t.Union([t.String(), t.Null()])),
  cash_on_hand_beginning_period: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  city: t.Optional(t.Union([t.String(), t.Null()])),
  committee_id: t.Optional(
    t.Union([
      t.String({
        description:
          "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
      }),
      t.Null(),
    ]),
  ),
  committee_name: t.Optional(
    t.Union([
      t.String({
        description:
          'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
      }),
      t.Null(),
    ]),
  ),
  coverage_end_date: t.Optional(t.Union([t.Date(), t.Null()])),
  coverage_start_date: t.Optional(t.Union([t.Date(), t.Null()])),
  csv_url: t.Optional(t.String()),
  district: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  document_description: t.Optional(t.String()),
  election_date: t.Optional(t.Union([t.Date(), t.Null()])),
  election_state: t.Optional(t.Union([t.String(), t.Null()])),
  f3z1: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  fec_file_id: t.Optional(t.String()),
  fec_url: t.Optional(t.String()),
  file_number: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  general_election: t.Optional(t.Union([t.String(), t.Null()])),
  is_amended: t.Optional(t.Boolean()),
  most_recent: t.Optional(t.Boolean()),
  most_recent_filing: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  pdf_url: t.Optional(t.String()),
  prefix: t.Optional(t.Union([t.String(), t.Null()])),
  primary_election: t.Optional(t.Union([t.String(), t.Null()])),
  receipt_date: t.Optional(t.Union([t.Date(), t.Null()])),
  report: t.Optional(t.Union([t.String(), t.Null()])),
  report_type: t.Optional(t.Union([t.String(), t.Null()])),
  report_year: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  rpt_pgi: t.Optional(
    t.Union([
      t.String({
        description: 'Election type \nConvention, Primary,\nGeneral, Special,\nRunoff etc.\n',
      }),
      t.Null(),
    ]),
  ),
  runoff_election: t.Optional(t.Union([t.String(), t.Null()])),
  sign_date: t.Optional(t.Union([t.Date(), t.Null()])),
  special_election: t.Optional(t.Union([t.String(), t.Null()])),
  state: t.Optional(t.Union([t.String(), t.Null()])),
  street_1: t.Optional(t.Union([t.String(), t.Null()])),
  street_2: t.Optional(t.Union([t.String(), t.Null()])),
  suffix: t.Optional(t.Union([t.String(), t.Null()])),
  summary_lines: t.Optional(t.String()),
  treasurer_first_name: t.Optional(t.Union([t.String(), t.Null()])),
  treasurer_last_name: t.Optional(t.Union([t.String(), t.Null()])),
  treasurer_middle_name: t.Optional(t.Union([t.String(), t.Null()])),
  treasurer_name: t.Optional(t.String()),
  zip: t.Optional(t.Union([t.String(), t.Null()])),
})

export const BaseF3FilingPageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(BaseF3FilingSchema)),
})

export const BaseF3PFilingSchema = t.Object({
  amended_by: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  amendment: t.Optional(t.Union([t.String(), t.Null()])),
  amendment_chain: t.Optional(
    t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ),
  beginning_image_number: t.Optional(t.String()),
  cash_on_hand_beginning_period: t.Optional(t.Union([t.Number({ format: 'float' }), t.Null()])),
  cash_on_hand_end_period: t.Optional(t.Union([t.Number({ format: 'float' }), t.Null()])),
  city: t.Optional(t.Union([t.String(), t.Null()])),
  committee_id: t.Optional(
    t.Union([
      t.String({
        description:
          "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
      }),
      t.Null(),
    ]),
  ),
  committee_name: t.Optional(
    t.Union([
      t.String({
        description:
          'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
      }),
      t.Null(),
    ]),
  ),
  coverage_end_date: t.Optional(t.Union([t.Date(), t.Null()])),
  coverage_start_date: t.Optional(t.Union([t.Date(), t.Null()])),
  csv_url: t.Optional(t.String()),
  debts_owed_by_committee: t.Optional(t.Union([t.Number({ format: 'float' }), t.Null()])),
  debts_owed_to_committee: t.Optional(t.Union([t.Number({ format: 'float' }), t.Null()])),
  document_description: t.Optional(t.String()),
  election_date: t.Optional(t.Union([t.Date(), t.Null()])),
  election_state: t.Optional(t.Union([t.String(), t.Null()])),
  expenditure_subject_to_limits: t.Optional(t.Union([t.Number({ format: 'float' }), t.Null()])),
  fec_file_id: t.Optional(t.String()),
  fec_url: t.Optional(t.String()),
  file_number: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  general_election: t.Optional(t.Union([t.String(), t.Null()])),
  is_amended: t.Optional(t.Boolean()),
  most_recent: t.Optional(t.Boolean()),
  most_recent_filing: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  net_contributions_cycle_to_date: t.Optional(t.Union([t.Number({ format: 'float' }), t.Null()])),
  net_operating_expenditures_cycle_to_date: t.Optional(
    t.Union([t.Number({ format: 'float' }), t.Null()]),
  ),
  pdf_url: t.Optional(t.String()),
  prefix: t.Optional(t.Union([t.String(), t.Null()])),
  primary_election: t.Optional(t.Union([t.String(), t.Null()])),
  receipt_date: t.Optional(t.Union([t.Date(), t.Null()])),
  report: t.Optional(t.Union([t.String(), t.Null()])),
  report_type: t.Optional(t.Union([t.String(), t.Null()])),
  report_year: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  rpt_pgi: t.Optional(
    t.Union([
      t.String({
        description: 'Election type \nConvention, Primary,\nGeneral, Special,\nRunoff etc.\n',
      }),
      t.Null(),
    ]),
  ),
  sign_date: t.Optional(t.Union([t.Date(), t.Null()])),
  state: t.Optional(t.Union([t.String(), t.Null()])),
  street_1: t.Optional(t.Union([t.String(), t.Null()])),
  street_2: t.Optional(t.Union([t.String(), t.Null()])),
  subtotal_summary_period: t.Optional(t.Union([t.String(), t.Null()])),
  suffix: t.Optional(t.Union([t.String(), t.Null()])),
  summary_lines: t.Optional(t.String()),
  treasurer_first_name: t.Optional(t.Union([t.String(), t.Null()])),
  treasurer_last_name: t.Optional(t.Union([t.String(), t.Null()])),
  treasurer_middle_name: t.Optional(t.Union([t.String(), t.Null()])),
  treasurer_name: t.Optional(t.String()),
  zip: t.Optional(t.Union([t.String(), t.Null()])),
})

export const BaseF3PFilingPageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(BaseF3PFilingSchema)),
})

export const BaseF3XFilingSchema = t.Object({
  amend_address: t.Optional(t.Union([t.String(), t.Null()])),
  amended_by: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  amendment: t.Optional(t.Union([t.String(), t.Null()])),
  amendment_chain: t.Optional(
    t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ),
  beginning_image_number: t.Optional(t.String()),
  city: t.Optional(t.Union([t.String(), t.Null()])),
  committee_id: t.Optional(
    t.Union([
      t.String({
        description:
          "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
      }),
      t.Null(),
    ]),
  ),
  committee_name: t.Optional(
    t.Union([
      t.String({
        description:
          'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
      }),
      t.Null(),
    ]),
  ),
  coverage_end_date: t.Optional(t.Union([t.Date(), t.Null()])),
  coverage_start_date: t.Optional(t.Union([t.Date(), t.Null()])),
  csv_url: t.Optional(t.String()),
  document_description: t.Optional(t.String()),
  election_date: t.Optional(t.Union([t.Date(), t.Null()])),
  election_state: t.Optional(t.Union([t.String(), t.Null()])),
  fec_file_id: t.Optional(t.String()),
  fec_url: t.Optional(t.String()),
  file_number: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  is_amended: t.Optional(t.Boolean()),
  most_recent: t.Optional(t.Boolean()),
  most_recent_filing: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  pdf_url: t.Optional(t.String()),
  qualified_multicandidate_committee: t.Optional(t.Union([t.String(), t.Null()])),
  receipt_date: t.Optional(t.Union([t.Date(), t.Null()])),
  report: t.Optional(t.Union([t.String(), t.Null()])),
  report_type: t.Optional(t.Union([t.String(), t.Null()])),
  report_year: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  rpt_pgi: t.Optional(
    t.Union([
      t.String({
        description: 'Election type \nConvention, Primary,\nGeneral, Special,\nRunoff etc.\n',
      }),
      t.Null(),
    ]),
  ),
  sign_date: t.Optional(t.Union([t.Date(), t.Null()])),
  state: t.Optional(t.Union([t.String(), t.Null()])),
  street_1: t.Optional(t.Union([t.String(), t.Null()])),
  street_2: t.Optional(t.Union([t.String(), t.Null()])),
  summary_lines: t.Optional(t.String()),
  zip: t.Optional(t.Union([t.String(), t.Null()])),
})

export const BaseF3XFilingPageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(BaseF3XFilingSchema)),
})

export const CCTotalsByCandidateSchema = t.Object({
  candidate_id: t.Optional(t.String()),
  cycle: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  support_oppose_indicator: t.Optional(t.String()),
  total: t.Optional(t.Number()),
})

export const CCTotalsByCandidatePageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(CCTotalsByCandidateSchema)),
})

export const CalendarDateSchema = t.Object({
  all_day: t.Optional(t.Union([t.Boolean(), t.Null()])),
  calendar_category_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '\nEach type of event has a calendar category with an integer id. Options are: Open Meetings: 32, Executive Sessions: 39, Public Hearings: 40,\nConferences: 33, Roundtables: 34, Election Dates: 36, Federal Holidays: 37, FEA Periods: 38, Commission Meetings: 20,\nReporting Deadlines: 21, Conferences and Outreach: 22, AOs and Rules: 23, Other: 24, Quarterly: 25, Monthly: 26,\nPre and Post-Elections: 27, EC Periods:28, and IE Periods: 29\n',
      }),
      t.Null(),
    ]),
  ),
  category: t.Optional(
    t.Union([
      t.String({
        description:
          '\nEach type of event has a calendar category with an integer id. Options are: Open Meetings: 32, Executive Sessions: 39, Public Hearings: 40,\nConferences: 33, Roundtables: 34, Election Dates: 36, Federal Holidays: 37, FEA Periods: 38, Commission Meetings: 20,\nReporting Deadlines: 21, Conferences and Outreach: 22, AOs and Rules: 23, Other: 24, Quarterly: 25, Monthly: 26,\nPre and Post-Elections: 27, EC Periods:28, and IE Periods: 29\n',
      }),
      t.Null(),
    ]),
  ),
  description: t.Optional(t.String()),
  end_date: t.Optional(t.String()),
  event_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'An unique ID for an event. Useful for downloading a single event to your calendar. This ID is not a permanent, persistent ID.',
    }),
  ),
  location: t.Optional(
    t.Union([t.String({ description: '\nCan be state address or room.\n' }), t.Null()]),
  ),
  start_date: t.Optional(t.String()),
  state: t.Optional(
    t.Union([
      t.Array(t.String(), {
        description:
          'The state field only applies to election dates and reporting deadlines, reporting periods and all other dates do not have the array of states to filter on',
      }),
      t.Null(),
    ]),
  ),
  summary: t.Optional(t.String()),
  url: t.Optional(t.Union([t.String({ description: '\nA url for that event\n' }), t.Null()])),
})

export const CalendarDatePageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(CalendarDateSchema)),
})

export const CandidateSchema = t.Object({
  active_through: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Last year a candidate was active. This field is specific to the candidate_id so if the same person runs for another office, there may be a different record for them.',
      }),
      t.Null(),
    ]),
  ),
  candidate_id: t.Optional(
    t.Union([
      t.String({
        description:
          '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
      }),
      t.Null(),
    ]),
  ),
  candidate_inactive: t.Optional(
    t.Union([
      t.Boolean({
        description:
          ' Candidates who are actively seeking office. If no value is specified, all candidates\nare returned. When True is specified, only active candidates are returned. When False is\nspecified, only inactive candidates are returned.\n',
      }),
      t.Null(),
    ]),
  ),
  candidate_status: t.Optional(
    t.Union([
      t.String({
        maxLength: 1,
        description:
          'One-letter code explaining if the candidate is:\n        - C present candidate\n        - F future candidate\n        - N not yet a candidate\n        - P prior candidate\n',
      }),
      t.Null(),
    ]),
  ),
  cycles: t.Optional(
    t.Union([
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          '\nTwo-year election cycle in which a candidate runs for office.\nCalculated from Form 2. The cycle begins with\nan odd year and is named for its ending, even year. This cycle follows\nthe traditional house election cycle and subdivides the presidential\nand Senate elections into comparable two-year blocks. To retrieve data for\nthe entire four years of a presidential term or six years of a senatorial term,\nyou will need the `election_full` flag.\n',
      }),
      t.Null(),
    ]),
  ),
  district: t.Optional(
    t.Union([
      t.String({
        maxLength: 2,
        description:
          'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
      }),
      t.Null(),
    ]),
  ),
  district_number: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'One-letter code explaining if the candidate is:\n        - C present candidate\n        - F future candidate\n        - N not yet a candidate\n        - P prior candidate\n',
      }),
      t.Null(),
    ]),
  ),
  election_districts: t.Optional(
    t.Union([
      t.Array(t.String(), {
        description:
          'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
      }),
      t.Null(),
    ]),
  ),
  election_years: t.Optional(
    t.Union([
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description: 'Years in which a candidate ran for office.',
      }),
      t.Null(),
    ]),
  ),
  federal_funds_flag: t.Optional(t.Boolean()),
  first_file_date: t.Optional(
    t.Union([
      t.Date({
        description:
          "The day the FEC received the candidate's first filing. This is a F2 candidate registration.",
      }),
      t.Null(),
    ]),
  ),
  has_raised_funds: t.Optional(t.Boolean()),
  inactive_election_years: t.Optional(
    t.Union([
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description: 'inactive years',
      }),
      t.Null(),
    ]),
  ),
  incumbent_challenge: t.Optional(
    t.Union([
      t.String({
        maxLength: 1,
        description:
          "One-letter code ('I', 'C', 'O') explaining if the candidate is an incumbent, a challenger, or if the seat is open.",
      }),
      t.Null(),
    ]),
  ),
  incumbent_challenge_full: t.Optional(
    t.Union([
      t.String({
        maxLength: 10,
        description:
          'Explains if the candidate is an incumbent, a challenger, or if the seat is open.',
      }),
      t.Null(),
    ]),
  ),
  last_f2_date: t.Optional(
    t.Union([
      t.Date({ description: "The day the FEC received the candidate's most recent Form 2" }),
      t.Null(),
    ]),
  ),
  last_file_date: t.Optional(
    t.Union([
      t.Date({ description: "The day the FEC received the candidate's most recent filing" }),
      t.Null(),
    ]),
  ),
  load_date: t.Optional(
    t.Union([
      t.Date({
        description:
          'Date the information was loaded into the FEC systems. This can be affected by reseting systems and other factors, refer to receipt_date for the day that the FEC received the paper or electronic document. Keep in mind that paper filings take more time to process and there can be a lag between load_date and receipt_date. This field can be helpful to identify paper records that have been processed recently.',
      }),
      t.Null(),
    ]),
  ),
  name: t.Optional(
    t.Union([
      t.String({ maxLength: 100, description: 'Name of candidate running for office' }),
      t.Null(),
    ]),
  ),
  office: t.Optional(
    t.Union([
      t.String({ maxLength: 1, description: 'Federal office candidate runs for: H, S or P' }),
      t.Null(),
    ]),
  ),
  office_full: t.Optional(
    t.Union([
      t.String({
        maxLength: 9,
        description: 'Federal office candidate runs for: House, Senate or presidential',
      }),
      t.Null(),
    ]),
  ),
  party: t.Optional(
    t.Union([
      t.String({
        maxLength: 3,
        description:
          'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
      }),
      t.Null(),
    ]),
  ),
  party_full: t.Optional(
    t.Union([
      t.String({ maxLength: 255, description: 'Party affiliated with a candidate or committee' }),
      t.Null(),
    ]),
  ),
  principal_committees: t.Optional(
    t.Array(
      t.Object({
        affiliated_committee_name: t.Optional(
          t.Union([
            t.String({
              maxLength: 100,
              description: '\nAffiliated committee or connected organization\n',
            }),
            t.Null(),
          ]),
        ),
        candidate_ids: t.Optional(
          t.Union([
            t.Array(t.String(), {
              description:
                '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
            }),
            t.Null(),
          ]),
        ),
        committee_id: t.String({
          description:
            "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
        }),
        committee_type: t.Optional(
          t.Union([
            t.String({
              maxLength: 1,
              description:
                'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
            }),
            t.Null(),
          ]),
        ),
        committee_type_full: t.Optional(
          t.Union([
            t.String({
              maxLength: 50,
              description:
                'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
            }),
            t.Null(),
          ]),
        ),
        cycles: t.Optional(
          t.Union([
            t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
              description:
                '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
            }),
            t.Null(),
          ]),
        ),
        designation: t.Optional(
          t.Union([
            t.String({
              maxLength: 1,
              description:
                'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
            }),
            t.Null(),
          ]),
        ),
        designation_full: t.Optional(
          t.Union([
            t.String({
              maxLength: 25,
              description:
                'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
            }),
            t.Null(),
          ]),
        ),
        filing_frequency: t.Optional(
          t.Union([
            t.String({
              maxLength: 1,
              description:
                'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
            }),
            t.Null(),
          ]),
        ),
        first_f1_date: t.Optional(
          t.Union([
            t.Date({ description: "The day the FEC received the committee's first Form 1" }),
            t.Null(),
          ]),
        ),
        first_file_date: t.Optional(
          t.Union([
            t.Date({
              description:
                "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
            }),
            t.Null(),
          ]),
        ),
        last_f1_date: t.Optional(
          t.Union([
            t.Date({ description: "The day the FEC received the committee's most recent Form 1" }),
            t.Null(),
          ]),
        ),
        last_file_date: t.Optional(
          t.Union([
            t.Date({ description: "The day the FEC received the committee's most recent filing" }),
            t.Null(),
          ]),
        ),
        name: t.Optional(
          t.Union([
            t.String({
              maxLength: 100,
              description:
                'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
            }),
            t.Null(),
          ]),
        ),
        organization_type: t.Optional(
          t.Union([
            t.String({
              maxLength: 1,
              description:
                'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
            }),
            t.Null(),
          ]),
        ),
        organization_type_full: t.Optional(
          t.Union([
            t.String({
              maxLength: 100,
              description:
                'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
            }),
            t.Null(),
          ]),
        ),
        party: t.Optional(
          t.Union([
            t.String({
              maxLength: 3,
              description:
                'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
            }),
            t.Null(),
          ]),
        ),
        party_full: t.Optional(
          t.Union([
            t.String({
              maxLength: 50,
              description:
                'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
            }),
            t.Null(),
          ]),
        ),
        state: t.Optional(
          t.Union([
            t.String({
              maxLength: 2,
              description: "\nState of the committee's address as filed on the Form 1\n",
            }),
            t.Null(),
          ]),
        ),
        treasurer_name: t.Optional(
          t.Union([
            t.String({
              maxLength: 100,
              description:
                "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
            }),
            t.Null(),
          ]),
        ),
      }),
    ),
  ),
  state: t.Optional(
    t.Union([
      t.String({
        maxLength: 2,
        description: 'US state or territory where a candidate runs for office',
      }),
      t.Null(),
    ]),
  ),
})

export const CandidateCommitteeTotalsHouseSenateSchema = t.Object({
  all_other_loans: t.Optional(t.Union([t.Number(), t.Null()])),
  candidate_contribution: t.Optional(t.Union([t.Number(), t.Null()])),
  candidate_election_year: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description:
      '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
  }),
  candidate_id: t.String({
    description:
      '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
  }),
  contribution_refunds: t.Optional(t.Union([t.Number(), t.Null()])),
  contributions: t.Optional(t.Union([t.Number({ description: 'Contribution' }), t.Null()])),
  coverage_end_date: t.Optional(t.Union([t.Date(), t.Null()])),
  coverage_start_date: t.Optional(t.Union([t.Date(), t.Null()])),
  cycle: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description:
      '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
  }),
  disbursements: t.Optional(t.Union([t.Number({ description: 'Disbursements' }), t.Null()])),
  election_full: t.Boolean(),
  exempt_legal_accounting_disbursement: t.Optional(t.Union([t.Number(), t.Null()])),
  federal_funds: t.Optional(t.Union([t.Number(), t.Null()])),
  fundraising_disbursements: t.Optional(t.Union([t.Number(), t.Null()])),
  individual_contributions: t.Optional(t.Union([t.Number(), t.Null()])),
  individual_itemized_contributions: t.Optional(
    t.Union([
      t.Number({
        description:
          'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less.',
      }),
      t.Null(),
    ]),
  ),
  individual_unitemized_contributions: t.Optional(
    t.Union([
      t.Number({
        description:
          'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total.',
      }),
      t.Null(),
    ]),
  ),
  last_beginning_image_number: t.Optional(t.String()),
  last_cash_on_hand_end_period: t.Optional(t.Number()),
  last_debts_owed_by_committee: t.Optional(t.Union([t.Number(), t.Null()])),
  last_debts_owed_to_committee: t.Optional(t.Union([t.Number(), t.Null()])),
  last_net_contributions: t.Optional(t.Union([t.Number(), t.Null()])),
  last_net_operating_expenditures: t.Optional(t.Union([t.Number(), t.Null()])),
  last_report_type_full: t.Optional(t.Union([t.String(), t.Null()])),
  last_report_year: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  loan_repayments: t.Optional(t.Union([t.Number(), t.Null()])),
  loan_repayments_candidate_loans: t.Optional(t.Union([t.Number(), t.Null()])),
  loan_repayments_other_loans: t.Optional(t.Union([t.Number(), t.Null()])),
  loans: t.Optional(t.Union([t.Number(), t.Null()])),
  loans_made_by_candidate: t.Optional(t.Union([t.Number(), t.Null()])),
  net_contributions: t.Optional(t.Union([t.Number(), t.Null()])),
  net_operating_expenditures: t.Optional(t.Union([t.Number(), t.Null()])),
  offsets_to_fundraising_expenditures: t.Optional(t.Union([t.Number(), t.Null()])),
  offsets_to_legal_accounting: t.Optional(t.Union([t.Number(), t.Null()])),
  offsets_to_operating_expenditures: t.Optional(t.Union([t.Number(), t.Null()])),
  operating_expenditures: t.Optional(t.Union([t.Number(), t.Null()])),
  other_disbursements: t.Optional(t.Union([t.Number(), t.Null()])),
  other_political_committee_contributions: t.Optional(t.Union([t.Number(), t.Null()])),
  other_receipts: t.Optional(t.Union([t.Number(), t.Null()])),
  political_party_committee_contributions: t.Optional(t.Union([t.Number(), t.Null()])),
  receipts: t.Optional(t.Union([t.Number(), t.Null()])),
  refunded_individual_contributions: t.Optional(t.Union([t.Number(), t.Null()])),
  refunded_other_political_committee_contributions: t.Optional(t.Union([t.Number(), t.Null()])),
  refunded_political_party_committee_contributions: t.Optional(t.Union([t.Number(), t.Null()])),
  total_offsets_to_operating_expenditures: t.Optional(t.Union([t.Number(), t.Null()])),
  transaction_coverage_date: t.Optional(t.Union([t.Date(), t.Null()])),
  transfers_from_other_authorized_committee: t.Optional(t.Union([t.Number(), t.Null()])),
  transfers_to_other_authorized_committee: t.Optional(t.Union([t.Number(), t.Null()])),
})

export const CandidateCommitteeTotalsHouseSenatePageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(CandidateCommitteeTotalsHouseSenateSchema)),
})

export const CandidateCommitteeTotalsPresidentialSchema = t.Object({
  candidate_contribution: t.Optional(t.Union([t.Number(), t.Null()])),
  candidate_election_year: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description:
      '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
  }),
  candidate_id: t.String({
    description:
      '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
  }),
  contribution_refunds: t.Optional(t.Union([t.Number(), t.Null()])),
  contributions: t.Optional(t.Union([t.Number({ description: 'Contribution' }), t.Null()])),
  coverage_end_date: t.Optional(t.Union([t.Date(), t.Null()])),
  coverage_start_date: t.Optional(t.Union([t.Date(), t.Null()])),
  cycle: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description:
      '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
  }),
  disbursements: t.Optional(t.Union([t.Number({ description: 'Disbursements' }), t.Null()])),
  election_full: t.Boolean(),
  exempt_legal_accounting_disbursement: t.Optional(t.Union([t.Number(), t.Null()])),
  federal_funds: t.Optional(t.Union([t.Number(), t.Null()])),
  fundraising_disbursements: t.Optional(t.Union([t.Number(), t.Null()])),
  individual_contributions: t.Optional(t.Union([t.Number(), t.Null()])),
  individual_itemized_contributions: t.Optional(
    t.Union([
      t.Number({
        description:
          'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less.',
      }),
      t.Null(),
    ]),
  ),
  individual_unitemized_contributions: t.Optional(
    t.Union([
      t.Number({
        description:
          'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total.',
      }),
      t.Null(),
    ]),
  ),
  last_beginning_image_number: t.Optional(t.String()),
  last_cash_on_hand_end_period: t.Optional(t.Number()),
  last_debts_owed_by_committee: t.Optional(t.Union([t.Number(), t.Null()])),
  last_debts_owed_to_committee: t.Optional(t.Union([t.Number(), t.Null()])),
  last_report_type_full: t.Optional(t.Union([t.String(), t.Null()])),
  last_report_year: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  loan_repayments_made: t.Optional(t.Union([t.Number(), t.Null()])),
  loans_received: t.Optional(t.Union([t.Number(), t.Null()])),
  loans_received_from_candidate: t.Optional(t.Union([t.Number(), t.Null()])),
  net_contributions: t.Optional(t.Union([t.Number(), t.Null()])),
  net_operating_expenditures: t.Optional(t.Union([t.Number(), t.Null()])),
  offsets_to_fundraising_expenditures: t.Optional(t.Union([t.Number(), t.Null()])),
  offsets_to_legal_accounting: t.Optional(t.Union([t.Number(), t.Null()])),
  offsets_to_operating_expenditures: t.Optional(t.Union([t.Number(), t.Null()])),
  operating_expenditures: t.Optional(t.Union([t.Number(), t.Null()])),
  other_disbursements: t.Optional(t.Union([t.Number(), t.Null()])),
  other_loans_received: t.Optional(t.Union([t.Number(), t.Null()])),
  other_political_committee_contributions: t.Optional(t.Union([t.Number(), t.Null()])),
  other_receipts: t.Optional(t.Union([t.Number(), t.Null()])),
  political_party_committee_contributions: t.Optional(t.Union([t.Number(), t.Null()])),
  receipts: t.Optional(t.Union([t.Number(), t.Null()])),
  refunded_individual_contributions: t.Optional(t.Union([t.Number(), t.Null()])),
  refunded_other_political_committee_contributions: t.Optional(t.Union([t.Number(), t.Null()])),
  refunded_political_party_committee_contributions: t.Optional(t.Union([t.Number(), t.Null()])),
  repayments_loans_made_by_candidate: t.Optional(t.Union([t.Number(), t.Null()])),
  repayments_other_loans: t.Optional(t.Union([t.Number(), t.Null()])),
  total_offsets_to_operating_expenditures: t.Optional(t.Union([t.Number(), t.Null()])),
  transaction_coverage_date: t.Optional(t.Union([t.Date(), t.Null()])),
  transfers_from_affiliated_committee: t.Optional(t.Union([t.Number(), t.Null()])),
  transfers_to_other_authorized_committee: t.Optional(t.Union([t.Number(), t.Null()])),
})

export const CandidateCommitteeTotalsPresidentialPageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(CandidateCommitteeTotalsPresidentialSchema)),
})

export const CandidateDetailSchema = t.Object({
  active_through: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Last year a candidate was active. This field is specific to the candidate_id so if the same person runs for another office, there may be a different record for them.',
      }),
      t.Null(),
    ]),
  ),
  address_city: t.Optional(
    t.Union([
      t.String({
        maxLength: 100,
        description: "City of candidate's address, as reported on their Form 2.",
      }),
      t.Null(),
    ]),
  ),
  address_state: t.Optional(
    t.Union([
      t.String({
        maxLength: 2,
        description: "State of candidate's address, as reported on their Form 2.",
      }),
      t.Null(),
    ]),
  ),
  address_street_1: t.Optional(
    t.Union([
      t.String({
        maxLength: 200,
        description: "Street of candidate's address, as reported on their Form 2.",
      }),
      t.Null(),
    ]),
  ),
  address_street_2: t.Optional(
    t.Union([
      t.String({
        maxLength: 200,
        description:
          "Additional street information of candidate's address, as reported on their Form 2.",
      }),
      t.Null(),
    ]),
  ),
  address_zip: t.Optional(
    t.Union([
      t.String({
        maxLength: 10,
        description: "Zip code of candidate's address, as reported on their Form 2.",
      }),
      t.Null(),
    ]),
  ),
  candidate_id: t.Optional(
    t.Union([
      t.String({
        description:
          '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
      }),
      t.Null(),
    ]),
  ),
  candidate_inactive: t.Optional(
    t.Union([t.Boolean({ description: 'True indicates that a candidate is inactive.' }), t.Null()]),
  ),
  candidate_status: t.Optional(
    t.Union([
      t.String({
        maxLength: 1,
        description:
          'One-letter code explaining if the candidate is:\n        - C present candidate\n        - F future candidate\n        - N not yet a candidate\n        - P prior candidate\n',
      }),
      t.Null(),
    ]),
  ),
  cycles: t.Optional(
    t.Union([
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          '\nTwo-year election cycle in which a candidate runs for office.\nCalculated from Form 2. The cycle begins with\nan odd year and is named for its ending, even year. This cycle follows\nthe traditional house election cycle and subdivides the presidential\nand Senate elections into comparable two-year blocks. To retrieve data for\nthe entire four years of a presidential term or six years of a senatorial term,\nyou will need the `election_full` flag.\n',
      }),
      t.Null(),
    ]),
  ),
  district: t.Optional(
    t.Union([
      t.String({
        maxLength: 2,
        description:
          'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
      }),
      t.Null(),
    ]),
  ),
  district_number: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'One-letter code explaining if the candidate is:\n        - C present candidate\n        - F future candidate\n        - N not yet a candidate\n        - P prior candidate\n',
      }),
      t.Null(),
    ]),
  ),
  election_districts: t.Optional(
    t.Union([
      t.Array(t.String(), {
        description:
          'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
      }),
      t.Null(),
    ]),
  ),
  election_years: t.Optional(
    t.Union([
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description: 'Years in which a candidate ran for office.',
      }),
      t.Null(),
    ]),
  ),
  federal_funds_flag: t.Optional(t.Boolean()),
  first_file_date: t.Optional(
    t.Union([
      t.Date({
        description:
          "The day the FEC received the candidate's first filing. This is a F2 candidate registration.",
      }),
      t.Null(),
    ]),
  ),
  flags: t.Optional(t.Union([t.String(), t.Null()])),
  has_raised_funds: t.Optional(t.Boolean()),
  incumbent_challenge: t.Optional(
    t.Union([
      t.String({
        maxLength: 1,
        description:
          "One-letter code ('I', 'C', 'O') explaining if the candidate is an incumbent, a challenger, or if the seat is open.",
      }),
      t.Null(),
    ]),
  ),
  incumbent_challenge_full: t.Optional(
    t.Union([
      t.String({
        maxLength: 10,
        description:
          'Explains if the candidate is an incumbent, a challenger, or if the seat is open.',
      }),
      t.Null(),
    ]),
  ),
  last_f2_date: t.Optional(
    t.Union([
      t.Date({ description: "The day the FEC received the candidate's most recent Form 2" }),
      t.Null(),
    ]),
  ),
  last_file_date: t.Optional(
    t.Union([
      t.Date({ description: "The day the FEC received the candidate's most recent filing" }),
      t.Null(),
    ]),
  ),
  load_date: t.Optional(
    t.Union([
      t.Date({
        description:
          'Date the information was loaded into the FEC systems. This can be affected by reseting systems and other factors, refer to receipt_date for the day that the FEC received the paper or electronic document. Keep in mind that paper filings take more time to process and there can be a lag between load_date and receipt_date. This field can be helpful to identify paper records that have been processed recently.',
      }),
      t.Null(),
    ]),
  ),
  name: t.Optional(
    t.Union([
      t.String({ maxLength: 100, description: 'Name of candidate running for office' }),
      t.Null(),
    ]),
  ),
  office: t.Optional(
    t.Union([
      t.String({ maxLength: 1, description: 'Federal office candidate runs for: H, S or P' }),
      t.Null(),
    ]),
  ),
  office_full: t.Optional(
    t.Union([
      t.String({
        maxLength: 9,
        description: 'Federal office candidate runs for: House, Senate or presidential',
      }),
      t.Null(),
    ]),
  ),
  party: t.Optional(
    t.Union([
      t.String({
        maxLength: 3,
        description:
          'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
      }),
      t.Null(),
    ]),
  ),
  party_full: t.Optional(
    t.Union([
      t.String({ maxLength: 255, description: 'Party affiliated with a candidate or committee' }),
      t.Null(),
    ]),
  ),
  state: t.Optional(
    t.Union([
      t.String({
        maxLength: 2,
        description: 'US state or territory where a candidate runs for office',
      }),
      t.Null(),
    ]),
  ),
})

export const CandidateDetailPageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(CandidateDetailSchema)),
})

export const CandidateFlagsSchema = t.Object({
  candidate_id: t.String({
    description:
      '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
  }),
  federal_funds_flag: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'A boolean the describes if a presidential candidate has accepted federal funds. The flag will be false for House and Senate candidates.',
      }),
      t.Null(),
    ]),
  ),
  has_raised_funds: t.Optional(
    t.Union([
      t.Boolean({
        description:
          "A boolean that describes if a candidate's committee has ever received any receipts for their campaign for this particular office. (Candidates have separate candidate IDs for each office.)",
      }),
      t.Null(),
    ]),
  ),
})

export const CandidateFlagsPageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(CandidateFlagsSchema)),
})

export const CandidateHistorySchema = t.Object({
  active_through: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Last year a candidate was active. This field is specific to the candidate_id so if the same person runs for another office, there may be a different record for them.',
      }),
      t.Null(),
    ]),
  ),
  address_city: t.Optional(
    t.Union([
      t.String({
        maxLength: 100,
        description: "City of candidate's address, as reported on their Form 2.",
      }),
      t.Null(),
    ]),
  ),
  address_state: t.Optional(
    t.Union([
      t.String({
        maxLength: 2,
        description: "State of candidate's address, as reported on their Form 2.",
      }),
      t.Null(),
    ]),
  ),
  address_street_1: t.Optional(
    t.Union([
      t.String({
        maxLength: 200,
        description: "Street of candidate's address, as reported on their Form 2.",
      }),
      t.Null(),
    ]),
  ),
  address_street_2: t.Optional(
    t.Union([
      t.String({
        maxLength: 200,
        description:
          "Additional street information of candidate's address, as reported on their Form 2.",
      }),
      t.Null(),
    ]),
  ),
  address_zip: t.Optional(
    t.Union([
      t.String({
        maxLength: 10,
        description: "Zip code of candidate's address, as reported on their Form 2.",
      }),
      t.Null(),
    ]),
  ),
  candidate_election_year: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The last year of the cycle for this election.',
      }),
      t.Null(),
    ]),
  ),
  candidate_id: t.String({
    description:
      '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
  }),
  candidate_inactive: t.Optional(
    t.Union([
      t.Boolean({ description: '\nTrue indicates that a candidate is inactive.\n' }),
      t.Null(),
    ]),
  ),
  candidate_status: t.Optional(
    t.Union([
      t.String({
        maxLength: 1,
        description:
          'One-letter code explaining if the candidate is:\n        - C present candidate\n        - F future candidate\n        - N not yet a candidate\n        - P prior candidate\n',
      }),
      t.Null(),
    ]),
  ),
  cycles: t.Optional(
    t.Union([
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          '\nTwo-year election cycle in which a candidate runs for office.\nCalculated from Form 2. The cycle begins with\nan odd year and is named for its ending, even year. This cycle follows\nthe traditional house election cycle and subdivides the presidential\nand Senate elections into comparable two-year blocks. To retrieve data for\nthe entire four years of a presidential term or six years of a senatorial term,\nyou will need the `election_full` flag.\n',
      }),
      t.Null(),
    ]),
  ),
  district: t.Optional(
    t.Union([
      t.String({
        maxLength: 2,
        description:
          'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
      }),
      t.Null(),
    ]),
  ),
  district_number: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'One-letter code explaining if the candidate is:\n        - C present candidate\n        - F future candidate\n        - N not yet a candidate\n        - P prior candidate\n',
      }),
      t.Null(),
    ]),
  ),
  election_districts: t.Optional(
    t.Union([
      t.Array(t.String(), {
        description:
          'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
      }),
      t.Null(),
    ]),
  ),
  election_years: t.Optional(
    t.Union([
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description: 'Years in which a candidate ran for office.',
      }),
      t.Null(),
    ]),
  ),
  fec_cycles_in_election: t.Optional(
    t.Union([
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description: 'FEC cycles are included in candidate election years.',
      }),
      t.Null(),
    ]),
  ),
  first_file_date: t.Optional(
    t.Union([
      t.Date({
        description:
          "The day the FEC received the candidate's first filing. This is a F2 candidate registration.",
      }),
      t.Null(),
    ]),
  ),
  flags: t.Optional(t.Union([t.String(), t.Null()])),
  incumbent_challenge: t.Optional(
    t.Union([
      t.String({
        maxLength: 1,
        description:
          "One-letter code ('I', 'C', 'O') explaining if the candidate is an incumbent, a challenger, or if the seat is open.",
      }),
      t.Null(),
    ]),
  ),
  incumbent_challenge_full: t.Optional(
    t.Union([
      t.String({
        maxLength: 10,
        description:
          'Explains if the candidate is an incumbent, a challenger, or if the seat is open.',
      }),
      t.Null(),
    ]),
  ),
  last_f2_date: t.Optional(
    t.Union([
      t.Date({ description: "The day the FEC received the candidate's most recent Form 2" }),
      t.Null(),
    ]),
  ),
  last_file_date: t.Optional(
    t.Union([
      t.Date({ description: "The day the FEC received the candidate's most recent filing" }),
      t.Null(),
    ]),
  ),
  load_date: t.Optional(
    t.Union([
      t.Date({
        description:
          'Date the information was loaded into the FEC systems. This can be affected by reseting systems and other factors, refer to receipt_date for the day that the FEC received the paper or electronic document. Keep in mind that paper filings take more time to process and there can be a lag between load_date and receipt_date. This field can be helpful to identify paper records that have been processed recently.',
      }),
      t.Null(),
    ]),
  ),
  name: t.Optional(
    t.Union([
      t.String({ maxLength: 100, description: 'Name of candidate running for office' }),
      t.Null(),
    ]),
  ),
  office: t.Optional(
    t.Union([
      t.String({ maxLength: 1, description: 'Federal office candidate runs for: H, S or P' }),
      t.Null(),
    ]),
  ),
  office_full: t.Optional(
    t.Union([
      t.String({
        maxLength: 9,
        description: 'Federal office candidate runs for: House, Senate or presidential',
      }),
      t.Null(),
    ]),
  ),
  party: t.Optional(
    t.Union([
      t.String({
        maxLength: 3,
        description:
          'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
      }),
      t.Null(),
    ]),
  ),
  party_full: t.Optional(
    t.Union([
      t.String({ maxLength: 255, description: 'Party affiliated with a candidate or committee' }),
      t.Null(),
    ]),
  ),
  rounded_election_years: t.Optional(
    t.Union([
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description: 'Rounded election years in which a candidate ran for office',
      }),
      t.Null(),
    ]),
  ),
  state: t.Optional(
    t.Union([
      t.String({
        maxLength: 2,
        description: 'US state or territory where a candidate runs for office',
      }),
      t.Null(),
    ]),
  ),
  two_year_period: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description:
      '\nTwo-year election cycle in which a candidate runs for office.\nCalculated from Form 2. The cycle begins with\nan odd year and is named for its ending, even year. This cycle follows\nthe traditional house election cycle and subdivides the presidential\nand Senate elections into comparable two-year blocks. To retrieve data for\nthe entire four years of a presidential term or six years of a senatorial term,\nyou will need the `election_full` flag.\n',
  }),
})

export const CandidateHistoryPageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(CandidateHistorySchema)),
})

export const CandidateHistoryTotalSchema = t.Object({
  active_through: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Last year a candidate was active. This field is specific to the candidate_id so if the same person runs for another office, there may be a different record for them.',
      }),
      t.Null(),
    ]),
  ),
  address_city: t.Optional(
    t.Union([
      t.String({
        maxLength: 100,
        description: "City of candidate's address, as reported on their Form 2.",
      }),
      t.Null(),
    ]),
  ),
  address_state: t.Optional(
    t.Union([
      t.String({
        maxLength: 2,
        description: "State of candidate's address, as reported on their Form 2.",
      }),
      t.Null(),
    ]),
  ),
  address_street_1: t.Optional(
    t.Union([
      t.String({
        maxLength: 200,
        description: "Street of candidate's address, as reported on their Form 2.",
      }),
      t.Null(),
    ]),
  ),
  address_street_2: t.Optional(
    t.Union([
      t.String({
        maxLength: 200,
        description:
          "Additional street information of candidate's address, as reported on their Form 2.",
      }),
      t.Null(),
    ]),
  ),
  address_zip: t.Optional(
    t.Union([
      t.String({
        maxLength: 10,
        description: "Zip code of candidate's address, as reported on their Form 2.",
      }),
      t.Null(),
    ]),
  ),
  candidate_election_year: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The last year of the cycle for this election.',
      }),
      t.Null(),
    ]),
  ),
  candidate_id: t.String({
    description:
      '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
  }),
  candidate_inactive: t.Optional(
    t.Union([
      t.Boolean({ description: '\nTrue indicates that a candidate is inactive.\n' }),
      t.Null(),
    ]),
  ),
  candidate_status: t.Optional(
    t.Union([
      t.String({
        maxLength: 1,
        description:
          'One-letter code explaining if the candidate is:\n        - C present candidate\n        - F future candidate\n        - N not yet a candidate\n        - P prior candidate\n',
      }),
      t.Null(),
    ]),
  ),
  cash_on_hand_end_period: t.Optional(
    t.Union([t.Number({ description: 'Ending cash balance on the most recent filing' }), t.Null()]),
  ),
  coverage_end_date: t.Optional(
    t.Union([t.Date({ description: 'Ending date of the reporting period' }), t.Null()]),
  ),
  coverage_start_date: t.Optional(
    t.Union([t.Date({ description: 'Beginning date of the reporting period' }), t.Null()]),
  ),
  cycle: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description:
      '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
  }),
  cycles: t.Optional(
    t.Union([
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          '\nTwo-year election cycle in which a candidate runs for office.\nCalculated from Form 2. The cycle begins with\nan odd year and is named for its ending, even year. This cycle follows\nthe traditional house election cycle and subdivides the presidential\nand Senate elections into comparable two-year blocks. To retrieve data for\nthe entire four years of a presidential term or six years of a senatorial term,\nyou will need the `election_full` flag.\n',
      }),
      t.Null(),
    ]),
  ),
  debts_owed_by_committee: t.Optional(
    t.Union([t.Number({ description: 'Debts owed by the committee' }), t.Null()]),
  ),
  disbursements: t.Optional(t.Union([t.Number(), t.Null()])),
  district: t.Optional(
    t.Union([
      t.String({
        maxLength: 2,
        description:
          'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
      }),
      t.Null(),
    ]),
  ),
  district_number: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'One-letter code explaining if the candidate is:\n        - C present candidate\n        - F future candidate\n        - N not yet a candidate\n        - P prior candidate\n',
      }),
      t.Null(),
    ]),
  ),
  election_districts: t.Optional(
    t.Union([
      t.Array(t.String(), {
        description:
          'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
      }),
      t.Null(),
    ]),
  ),
  election_year: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Year of election',
    }),
  ),
  election_years: t.Optional(
    t.Union([
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description: 'Years in which a candidate ran for office.',
      }),
      t.Null(),
    ]),
  ),
  fec_cycles_in_election: t.Optional(
    t.Union([
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description: 'FEC cycles are included in candidate election years.',
      }),
      t.Null(),
    ]),
  ),
  federal_funds_flag: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'A boolean the describes if a presidential candidate has accepted federal funds. The flag will be false for House and Senate candidates.',
      }),
      t.Null(),
    ]),
  ),
  first_file_date: t.Optional(
    t.Union([
      t.Date({
        description:
          "The day the FEC received the candidate's first filing. This is a F2 candidate registration.",
      }),
      t.Null(),
    ]),
  ),
  flags: t.Optional(t.Union([t.String(), t.Null()])),
  has_raised_funds: t.Optional(
    t.Union([
      t.Boolean({
        description:
          "A boolean that describes if a candidate's committee has ever received any receipts for their campaign for this particular office. (Candidates have separate candidate IDs for each office.)",
      }),
      t.Null(),
    ]),
  ),
  incumbent_challenge: t.Optional(
    t.Union([
      t.String({
        maxLength: 1,
        description:
          "One-letter code ('I', 'C', 'O') explaining if the candidate is an incumbent, a challenger, or if the seat is open.",
      }),
      t.Null(),
    ]),
  ),
  incumbent_challenge_full: t.Optional(
    t.Union([
      t.String({
        maxLength: 10,
        description:
          'Explains if the candidate is an incumbent, a challenger, or if the seat is open.',
      }),
      t.Null(),
    ]),
  ),
  individual_itemized_contributions: t.Optional(
    t.Union([
      t.Number({
        description:
          'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less.',
      }),
      t.Null(),
    ]),
  ),
  is_election: t.Boolean(),
  last_f2_date: t.Optional(
    t.Union([
      t.Date({ description: "The day the FEC received the candidate's most recent Form 2" }),
      t.Null(),
    ]),
  ),
  last_file_date: t.Optional(
    t.Union([
      t.Date({ description: "The day the FEC received the candidate's most recent filing" }),
      t.Null(),
    ]),
  ),
  load_date: t.Optional(
    t.Union([
      t.Date({
        description:
          'Date the information was loaded into the FEC systems. This can be affected by reseting systems and other factors, refer to receipt_date for the day that the FEC received the paper or electronic document. Keep in mind that paper filings take more time to process and there can be a lag between load_date and receipt_date. This field can be helpful to identify paper records that have been processed recently.',
      }),
      t.Null(),
    ]),
  ),
  name: t.Optional(
    t.Union([
      t.String({ maxLength: 100, description: 'Name of candidate running for office' }),
      t.Null(),
    ]),
  ),
  office: t.Optional(
    t.Union([
      t.String({ maxLength: 1, description: 'Federal office candidate runs for: H, S or P' }),
      t.Null(),
    ]),
  ),
  office_full: t.Optional(
    t.Union([
      t.String({
        maxLength: 9,
        description: 'Federal office candidate runs for: House, Senate or presidential',
      }),
      t.Null(),
    ]),
  ),
  other_political_committee_contributions: t.Optional(
    t.Union([t.Number({ description: 'Other committees contributions' }), t.Null()]),
  ),
  party: t.Optional(
    t.Union([
      t.String({
        maxLength: 3,
        description:
          'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
      }),
      t.Null(),
    ]),
  ),
  party_full: t.Optional(
    t.Union([
      t.String({ maxLength: 255, description: 'Party affiliated with a candidate or committee' }),
      t.Null(),
    ]),
  ),
  receipts: t.Optional(t.Union([t.Number(), t.Null()])),
  rounded_election_years: t.Optional(
    t.Union([
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description: 'Rounded election years in which a candidate ran for office',
      }),
      t.Null(),
    ]),
  ),
  state: t.Optional(
    t.Union([
      t.String({
        maxLength: 2,
        description: 'US state or territory where a candidate runs for office',
      }),
      t.Null(),
    ]),
  ),
  transfers_from_other_authorized_committee: t.Optional(
    t.Union([t.Number({ description: 'Transfers from authorized committees' }), t.Null()]),
  ),
  two_year_period: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description:
      '\nTwo-year election cycle in which a candidate runs for office.\nCalculated from Form 2. The cycle begins with\nan odd year and is named for its ending, even year. This cycle follows\nthe traditional house election cycle and subdivides the presidential\nand Senate elections into comparable two-year blocks. To retrieve data for\nthe entire four years of a presidential term or six years of a senatorial term,\nyou will need the `election_full` flag.\n',
  }),
})

export const CandidateHistoryTotalPageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(CandidateHistoryTotalSchema)),
})

export const CandidatePageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(CandidateSchema)),
})

export const CandidateSearchSchema = t.Object({
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
  office_sought: t.Optional(t.String()),
})

export const CandidateSearchListSchema = t.Object({
  results: t.Optional(t.Array(CandidateSearchSchema)),
})

export const CandidateTotalSchema = t.Object({
  candidate_id: t.String({
    description:
      '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
  }),
  candidate_inactive: t.Optional(
    t.Union([
      t.Boolean({ description: '\nTrue indicates that a candidate is inactive.\n' }),
      t.Null(),
    ]),
  ),
  cash_on_hand_end_period: t.Optional(
    t.Union([t.Number({ description: 'Ending cash balance on the most recent filing' }), t.Null()]),
  ),
  coverage_end_date: t.Optional(
    t.Union([t.Date({ description: 'Ending date of the reporting period' }), t.Null()]),
  ),
  coverage_start_date: t.Optional(
    t.Union([t.Date({ description: 'Beginning date of the reporting period' }), t.Null()]),
  ),
  cycle: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description:
      '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
  }),
  debts_owed_by_committee: t.Optional(
    t.Union([t.Number({ description: 'Debts owed by the committee' }), t.Null()]),
  ),
  disbursements: t.Optional(t.Union([t.Number(), t.Null()])),
  district: t.Optional(
    t.Union([
      t.String({
        maxLength: 2,
        description:
          'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
      }),
      t.Null(),
    ]),
  ),
  district_number: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
      }),
      t.Null(),
    ]),
  ),
  election_year: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Year of election',
    }),
  ),
  federal_funds_flag: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'A boolean the describes if a presidential candidate has accepted federal funds. The flag will be false for House and Senate candidates.',
      }),
      t.Null(),
    ]),
  ),
  has_raised_funds: t.Optional(
    t.Union([
      t.Boolean({
        description:
          "A boolean that describes if a candidate's committee has ever received any receipts for their campaign for this particular office. (Candidates have separate candidate IDs for each office.)",
      }),
      t.Null(),
    ]),
  ),
  individual_itemized_contributions: t.Optional(
    t.Union([
      t.Number({
        description:
          'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less.',
      }),
      t.Null(),
    ]),
  ),
  is_election: t.Boolean(),
  office: t.Optional(
    t.Union([
      t.String({ maxLength: 1, description: 'Federal office candidate runs for: H, S or P' }),
      t.Null(),
    ]),
  ),
  other_political_committee_contributions: t.Optional(
    t.Union([t.Number({ description: 'Other committees contributions' }), t.Null()]),
  ),
  party: t.Optional(
    t.Union([
      t.String({
        maxLength: 3,
        description:
          'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
      }),
      t.Null(),
    ]),
  ),
  receipts: t.Optional(t.Union([t.Number(), t.Null()])),
  state: t.Optional(
    t.Union([
      t.String({
        maxLength: 2,
        description: 'US state or territory where a candidate runs for office',
      }),
      t.Null(),
    ]),
  ),
  transfers_from_other_authorized_committee: t.Optional(
    t.Union([t.Number({ description: 'Transfers from authorized committees' }), t.Null()]),
  ),
})

export const CandidateTotalAggregateSchema = t.Object({
  district: t.Optional(t.String()),
  district_number: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  election_year: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  office: t.Optional(t.String()),
  party: t.Optional(t.String()),
  state: t.Optional(t.String()),
  total_cash_on_hand_end_period: t.Optional(t.Number()),
  total_debts_owed_by_committee: t.Optional(t.Number()),
  total_disbursements: t.Optional(t.Number()),
  total_individual_itemized_contributions: t.Optional(t.Number()),
  total_other_political_committee_contributions: t.Optional(t.Number()),
  total_receipts: t.Optional(t.Number()),
  total_transfers_from_other_authorized_committee: t.Optional(t.Number()),
})

export const CandidateTotalAggregatePageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(CandidateTotalAggregateSchema)),
})

export const CandidateTotalPageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(CandidateTotalSchema)),
})

export const CommitteeSchema = t.Object({
  affiliated_committee_name: t.Optional(
    t.Union([
      t.String({
        maxLength: 100,
        description: '\nAffiliated committee or connected organization\n',
      }),
      t.Null(),
    ]),
  ),
  candidate_ids: t.Optional(
    t.Union([
      t.Array(t.String(), {
        description:
          '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
      }),
      t.Null(),
    ]),
  ),
  committee_id: t.String({
    description:
      "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  }),
  committee_type: t.Optional(
    t.Union([
      t.String({
        maxLength: 1,
        description:
          'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
      }),
      t.Null(),
    ]),
  ),
  committee_type_full: t.Optional(
    t.Union([
      t.String({
        maxLength: 50,
        description:
          'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
      }),
      t.Null(),
    ]),
  ),
  cycles: t.Optional(
    t.Union([
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
      }),
      t.Null(),
    ]),
  ),
  designation: t.Optional(
    t.Union([
      t.String({
        maxLength: 1,
        description:
          'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
      }),
      t.Null(),
    ]),
  ),
  designation_full: t.Optional(
    t.Union([
      t.String({
        maxLength: 25,
        description:
          'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
      }),
      t.Null(),
    ]),
  ),
  filing_frequency: t.Optional(
    t.Union([
      t.String({
        maxLength: 1,
        description:
          'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
      }),
      t.Null(),
    ]),
  ),
  first_f1_date: t.Optional(
    t.Union([
      t.Date({ description: "The day the FEC received the committee's first Form 1" }),
      t.Null(),
    ]),
  ),
  first_file_date: t.Optional(
    t.Union([
      t.Date({
        description:
          "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
      }),
      t.Null(),
    ]),
  ),
  last_f1_date: t.Optional(
    t.Union([
      t.Date({ description: "The day the FEC received the committee's most recent Form 1" }),
      t.Null(),
    ]),
  ),
  last_file_date: t.Optional(
    t.Union([
      t.Date({ description: "The day the FEC received the committee's most recent filing" }),
      t.Null(),
    ]),
  ),
  name: t.Optional(
    t.Union([
      t.String({
        maxLength: 100,
        description:
          'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
      }),
      t.Null(),
    ]),
  ),
  organization_type: t.Optional(
    t.Union([
      t.String({
        maxLength: 1,
        description:
          'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
      }),
      t.Null(),
    ]),
  ),
  organization_type_full: t.Optional(
    t.Union([
      t.String({
        maxLength: 100,
        description:
          'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
      }),
      t.Null(),
    ]),
  ),
  party: t.Optional(
    t.Union([
      t.String({
        maxLength: 3,
        description:
          'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
      }),
      t.Null(),
    ]),
  ),
  party_full: t.Optional(
    t.Union([
      t.String({
        maxLength: 50,
        description:
          'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
      }),
      t.Null(),
    ]),
  ),
  sponsor_candidate_ids: t.Optional(
    t.Union([
      t.Array(t.String(), {
        description:
          '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office. This is a filter for Leadership PAC sponsor.\n',
      }),
      t.Null(),
    ]),
  ),
  sponsor_candidate_list: t.Optional(
    t.Array(
      t.Object({
        sponsor_candidate_id: t.Optional(
          t.Union([
            t.String({
              description:
                '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
            }),
            t.Null(),
          ]),
        ),
        sponsor_candidate_name: t.Optional(
          t.Union([
            t.String({ maxLength: 100, description: 'Name of candidate running for office' }),
            t.Null(),
          ]),
        ),
      }),
    ),
  ),
  state: t.Optional(
    t.Union([
      t.String({
        maxLength: 2,
        description: "\nState of the committee's address as filed on the Form 1\n",
      }),
      t.Null(),
    ]),
  ),
  treasurer_name: t.Optional(
    t.Union([
      t.String({
        maxLength: 100,
        description:
          "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
      }),
      t.Null(),
    ]),
  ),
})

export const CommitteeDetailSchema = t.Object({
  affiliated_committee_name: t.Optional(
    t.Union([
      t.String({
        maxLength: 100,
        description: '\nAffiliated committee or connected organization\n',
      }),
      t.Null(),
    ]),
  ),
  candidate_ids: t.Optional(
    t.Union([
      t.Array(t.String(), {
        description:
          '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
      }),
      t.Null(),
    ]),
  ),
  city: t.Optional(
    t.Union([
      t.String({ maxLength: 50, description: '\nCity of committee as reported on the Form 1\n' }),
      t.Null(),
    ]),
  ),
  committee_id: t.String({
    description:
      "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  }),
  committee_type: t.Optional(
    t.Union([
      t.String({
        maxLength: 1,
        description:
          'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
      }),
      t.Null(),
    ]),
  ),
  committee_type_full: t.Optional(
    t.Union([
      t.String({
        maxLength: 50,
        description:
          'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
      }),
      t.Null(),
    ]),
  ),
  custodian_city: t.Optional(
    t.Union([
      t.String({
        maxLength: 50,
        description: '\nCity of committee custodian as reported on the Form 1\n',
      }),
      t.Null(),
    ]),
  ),
  custodian_name_1: t.Optional(
    t.Union([
      t.String({
        maxLength: 50,
        description: '\nName 1 of committee custodian as reported on the Form 1\n',
      }),
      t.Null(),
    ]),
  ),
  custodian_name_2: t.Optional(
    t.Union([
      t.String({
        maxLength: 50,
        description: '\nName 2 of committee custodian as reported on the Form 1\n',
      }),
      t.Null(),
    ]),
  ),
  custodian_name_full: t.Optional(
    t.Union([
      t.String({
        maxLength: 100,
        description: '\nFull name of committee custodian as reported on the Form 1\n',
      }),
      t.Null(),
    ]),
  ),
  custodian_name_middle: t.Optional(
    t.Union([
      t.String({
        maxLength: 50,
        description: '\nMiddle name of committee custodian as reported on the Form 1\n',
      }),
      t.Null(),
    ]),
  ),
  custodian_name_prefix: t.Optional(
    t.Union([
      t.String({
        maxLength: 50,
        description: '\nName prefix of committee custodian as reported on the Form 1\n',
      }),
      t.Null(),
    ]),
  ),
  custodian_name_suffix: t.Optional(
    t.Union([
      t.String({
        maxLength: 50,
        description: '\nSuffix name of the committee custodian as reported on the Form 1\n',
      }),
      t.Null(),
    ]),
  ),
  custodian_name_title: t.Optional(
    t.Union([
      t.String({
        maxLength: 50,
        description: '\nName title of the committee custodian as reported on the Form 1\n',
      }),
      t.Null(),
    ]),
  ),
  custodian_phone: t.Optional(
    t.Union([
      t.String({
        maxLength: 15,
        description: '\nPhone number of committee custodian as reported on the Form 1\n',
      }),
      t.Null(),
    ]),
  ),
  custodian_state: t.Optional(
    t.Union([
      t.String({
        maxLength: 2,
        description: '\nState of committee custodian as reported on the Form 1\n',
      }),
      t.Null(),
    ]),
  ),
  custodian_street_1: t.Optional(
    t.Union([
      t.String({
        maxLength: 50,
        description: '\nStreet address of the committee custodian as reported on the Form 1\n',
      }),
      t.Null(),
    ]),
  ),
  custodian_street_2: t.Optional(
    t.Union([
      t.String({
        maxLength: 50,
        description:
          '\nSecond line of the street address of the committee custodian as reported on the Form 1\n',
      }),
      t.Null(),
    ]),
  ),
  custodian_zip: t.Optional(
    t.Union([
      t.String({
        maxLength: 9,
        description: '\nZip code of the committee custodian as reported on the Form 1\n',
      }),
      t.Null(),
    ]),
  ),
  cycles: t.Optional(
    t.Union([
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
      }),
      t.Null(),
    ]),
  ),
  designation: t.Optional(
    t.Union([
      t.String({
        maxLength: 1,
        description:
          'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
      }),
      t.Null(),
    ]),
  ),
  designation_full: t.Optional(
    t.Union([
      t.String({
        maxLength: 25,
        description:
          'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
      }),
      t.Null(),
    ]),
  ),
  email: t.Optional(
    t.Union([
      t.String({ maxLength: 50, description: '\nEmail as reported on the Form 1\n' }),
      t.Null(),
    ]),
  ),
  fax: t.Optional(
    t.Union([
      t.String({ maxLength: 10, description: '\nFax as reported on the Form 1\n' }),
      t.Null(),
    ]),
  ),
  filing_frequency: t.Optional(
    t.Union([
      t.String({
        maxLength: 1,
        description:
          'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
      }),
      t.Null(),
    ]),
  ),
  first_f1_date: t.Optional(
    t.Union([
      t.Date({ description: "The day the FEC received the committee's first Form 1" }),
      t.Null(),
    ]),
  ),
  first_file_date: t.Optional(
    t.Union([
      t.Date({
        description:
          "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
      }),
      t.Null(),
    ]),
  ),
  form_type: t.Optional(
    t.Union([
      t.String({
        maxLength: 3,
        description:
          'The form where the underlying data comes from, for example, Form 1 would appear as F1:\n    - F1   Statement of Organization\n    - F1M  Notification of Multicandidate Status\n    - F2   Statement of Candidacy\n    - F3   Report of Receipts and Disbursements for an Authorized Committee\n    - F3P  Report of Receipts and Disbursements by an Authorized Committee of a Candidate for     The Office of President or Vice President\n    - F3L  Report of Contributions Bundled by Lobbyists/Registrants and Lobbyist/Registrant PACs\n    - F3X  Report of Receipts and Disbursements for other than an Authorized Committee\n    - F4   Report of Receipts and Disbursements for a Committee or Organization Supporting a Nomination Convention\n    - F5   Report of Independent Expenditures Made and Contributions Received\n    - F6   48 Hour Notice of Contributions/Loans Received\n    - F7   Report of Communication Costs by Corporations and Membership Organizations\n    - F8   Debt Settlement Plan\n    - F9   24 Hour Notice of Disbursements for Electioneering Communications\n    - F13  Report of Donations Accepted for Inaugural Committee\n    - F99  Miscellaneous Text\n    - FRQ  Request for Additional Information\n',
      }),
      t.Null(),
    ]),
  ),
  jfc_committee: t.Optional(
    t.Array(
      t.Object({
        joint_committee_id: t.Optional(
          t.Union([
            t.String({
              description:
                "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
            }),
            t.Null(),
          ]),
        ),
        joint_committee_name: t.Optional(
          t.Union([
            t.String({
              maxLength: 100,
              description:
                'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
            }),
            t.Null(),
          ]),
        ),
      }),
    ),
  ),
  last_f1_date: t.Optional(
    t.Union([
      t.Date({ description: "The day the FEC received the committee's most recent Form 1" }),
      t.Null(),
    ]),
  ),
  last_file_date: t.Optional(
    t.Union([
      t.Date({ description: "The day the FEC received the committee's most recent filing" }),
      t.Null(),
    ]),
  ),
  leadership_pac: t.Optional(
    t.Union([
      t.String({
        maxLength: 50,
        description: '\nIndicates if the committee is a leadership PAC\n',
      }),
      t.Null(),
    ]),
  ),
  lobbyist_registrant_pac: t.Optional(
    t.Union([
      t.String({
        maxLength: 1,
        description: '\nIndicates if the committee is a lobbyist registrant PAC\n',
      }),
      t.Null(),
    ]),
  ),
  name: t.Optional(
    t.Union([
      t.String({
        maxLength: 100,
        description:
          'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
      }),
      t.Null(),
    ]),
  ),
  organization_type: t.Optional(
    t.Union([
      t.String({
        maxLength: 1,
        description:
          'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
      }),
      t.Null(),
    ]),
  ),
  organization_type_full: t.Optional(
    t.Union([
      t.String({
        maxLength: 100,
        description:
          'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
      }),
      t.Null(),
    ]),
  ),
  party: t.Optional(
    t.Union([
      t.String({
        maxLength: 3,
        description:
          'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
      }),
      t.Null(),
    ]),
  ),
  party_full: t.Optional(
    t.Union([
      t.String({
        maxLength: 50,
        description:
          'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
      }),
      t.Null(),
    ]),
  ),
  party_type: t.Optional(
    t.Union([
      t.String({
        maxLength: 3,
        description: '\nCode for the type of party the committee is, only if applicable\n',
      }),
      t.Null(),
    ]),
  ),
  party_type_full: t.Optional(
    t.Union([
      t.String({
        maxLength: 15,
        description: '\nDescription of the type of party the committee is, only if applicable\n',
      }),
      t.Null(),
    ]),
  ),
  sponsor_candidate_ids: t.Optional(
    t.Union([
      t.Array(t.String(), {
        description:
          '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office. This is a filter for Leadership PAC sponsor.\n',
      }),
      t.Null(),
    ]),
  ),
  state: t.Optional(
    t.Union([
      t.String({
        maxLength: 2,
        description: "\nState of the committee's address as filed on the Form 1\n",
      }),
      t.Null(),
    ]),
  ),
  state_full: t.Optional(
    t.Union([
      t.String({ maxLength: 50, description: '\nState of committee as reported on the Form 1\n' }),
      t.Null(),
    ]),
  ),
  street_1: t.Optional(
    t.Union([
      t.String({
        maxLength: 50,
        description: '\nStreet address of committee as reported on the Form 1\n',
      }),
      t.Null(),
    ]),
  ),
  street_2: t.Optional(
    t.Union([
      t.String({
        maxLength: 50,
        description: '\nSecond line of street address of committee as reported on the Form 1\n',
      }),
      t.Null(),
    ]),
  ),
  treasurer_city: t.Optional(
    t.Union([
      t.String({
        maxLength: 50,
        description: '\nCity of committee treasurer as reported on the Form 1\n',
      }),
      t.Null(),
    ]),
  ),
  treasurer_name: t.Optional(
    t.Union([
      t.String({
        maxLength: 100,
        description:
          "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
      }),
      t.Null(),
    ]),
  ),
  treasurer_name_1: t.Optional(
    t.Union([
      t.String({
        maxLength: 50,
        description: '\nName 1 of committee treasurer as reported on the Form 1\n',
      }),
      t.Null(),
    ]),
  ),
  treasurer_name_2: t.Optional(
    t.Union([
      t.String({
        maxLength: 50,
        description: '\nName 2 of committee treasurer as reported on the Form 1\n',
      }),
      t.Null(),
    ]),
  ),
  treasurer_name_middle: t.Optional(
    t.Union([
      t.String({
        maxLength: 50,
        description: '\nMiddle name of committee treasurer as reported on the Form 1\n',
      }),
      t.Null(),
    ]),
  ),
  treasurer_name_prefix: t.Optional(
    t.Union([
      t.String({
        maxLength: 50,
        description: '\nName Prefix of committee treasurer as reported on the Form 1\n',
      }),
      t.Null(),
    ]),
  ),
  treasurer_name_suffix: t.Optional(
    t.Union([
      t.String({
        maxLength: 50,
        description: '\nName suffix of committee treasurer as reported on the Form 1\n',
      }),
      t.Null(),
    ]),
  ),
  treasurer_name_title: t.Optional(
    t.Union([
      t.String({
        maxLength: 50,
        description: '\nName title of committee treasurer as reported on the Form 1\n',
      }),
      t.Null(),
    ]),
  ),
  treasurer_phone: t.Optional(
    t.Union([
      t.String({
        maxLength: 15,
        description: '\nPhone of committee treasurer as reported on the Form 1\n',
      }),
      t.Null(),
    ]),
  ),
  treasurer_state: t.Optional(
    t.Union([
      t.String({
        maxLength: 50,
        description: '\nState of committee treasurer as reported on the Form 1\n',
      }),
      t.Null(),
    ]),
  ),
  treasurer_street_1: t.Optional(
    t.Union([
      t.String({
        maxLength: 50,
        description: '\nStreet of committee treasurer as reported on the Form 1\n',
      }),
      t.Null(),
    ]),
  ),
  treasurer_street_2: t.Optional(
    t.Union([
      t.String({
        maxLength: 50,
        description:
          '\nSecond line of the street of committee treasurer as reported on the Form 1\n',
      }),
      t.Null(),
    ]),
  ),
  treasurer_zip: t.Optional(
    t.Union([
      t.String({
        maxLength: 9,
        description: '\nZip code of committee treasurer as reported on the Form 1\n',
      }),
      t.Null(),
    ]),
  ),
  website: t.Optional(
    t.Union([
      t.String({ maxLength: 50, description: '\nWebsite url as reported on the Form 1\n' }),
      t.Null(),
    ]),
  ),
  zip: t.Optional(
    t.Union([
      t.String({
        maxLength: 9,
        description: '\nZip code of committee as reported on the Form 1\n',
      }),
      t.Null(),
    ]),
  ),
})

export const CommitteeDetailPageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(CommitteeDetailSchema)),
})

export const CommitteeHistorySchema = t.Object({
  affiliated_committee_name: t.Optional(
    t.Union([
      t.String({
        maxLength: 100,
        description: '\nAffiliated committee or connected organization\n',
      }),
      t.Null(),
    ]),
  ),
  candidate_ids: t.Optional(
    t.Union([
      t.Array(t.String(), {
        description:
          '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
      }),
      t.Null(),
    ]),
  ),
  city: t.Optional(
    t.Union([
      t.String({ maxLength: 50, description: '\nCity of committee as reported on the Form 1\n' }),
      t.Null(),
    ]),
  ),
  committee_id: t.String({
    description:
      "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  }),
  committee_type: t.Optional(
    t.Union([
      t.String({
        maxLength: 1,
        description:
          'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
      }),
      t.Null(),
    ]),
  ),
  committee_type_full: t.Optional(
    t.Union([
      t.String({
        maxLength: 50,
        description:
          'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
      }),
      t.Null(),
    ]),
  ),
  cycle: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description:
      '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
  }),
  cycles: t.Optional(
    t.Union([
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
      }),
      t.Null(),
    ]),
  ),
  cycles_has_activity: t.Optional(
    t.Union([
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1), and the committee has filling activity during the cycle\n',
      }),
      t.Null(),
    ]),
  ),
  cycles_has_financial: t.Optional(
    t.Union([
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          "\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s), and the committee files the financial reports\n('F3', 'F3X', 'F3P', 'F3L', 'F4', 'F5', 'F7', 'F13') during this cycle.\n",
      }),
      t.Null(),
    ]),
  ),
  designation: t.Optional(
    t.Union([
      t.String({
        maxLength: 1,
        description:
          'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
      }),
      t.Null(),
    ]),
  ),
  designation_full: t.Optional(
    t.Union([
      t.String({
        maxLength: 25,
        description:
          'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
      }),
      t.Null(),
    ]),
  ),
  filing_frequency: t.Optional(
    t.Union([
      t.String({
        maxLength: 1,
        description:
          'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
      }),
      t.Null(),
    ]),
  ),
  first_f1_date: t.Optional(
    t.Union([
      t.Date({ description: "The day the FEC received the committee's first Form 1" }),
      t.Null(),
    ]),
  ),
  first_file_date: t.Optional(
    t.Union([
      t.Date({
        description:
          "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
      }),
      t.Null(),
    ]),
  ),
  is_active: t.Optional(
    t.Union([
      t.Boolean({ description: '\nTrue indicates that a committee is active.\n' }),
      t.Null(),
    ]),
  ),
  jfc_committee: t.Optional(
    t.Array(
      t.Object({
        joint_committee_id: t.Optional(
          t.Union([
            t.String({
              description:
                "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
            }),
            t.Null(),
          ]),
        ),
        joint_committee_name: t.Optional(
          t.Union([
            t.String({
              maxLength: 100,
              description:
                'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
            }),
            t.Null(),
          ]),
        ),
      }),
    ),
  ),
  last_cycle_has_activity: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: '\nThe latest two year election cycle that the committee has filings\n',
      }),
      t.Null(),
    ]),
  ),
  last_cycle_has_financial: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "\nThe latest two year election cycle that the committee files the financial reports\n('F3', 'F3X', 'F3P', 'F3L', 'F4', 'F5', 'F7', 'F13').\n",
      }),
      t.Null(),
    ]),
  ),
  last_f1_date: t.Optional(
    t.Union([
      t.Date({ description: "The day the FEC received the committee's most recent Form 1" }),
      t.Null(),
    ]),
  ),
  last_file_date: t.Optional(
    t.Union([
      t.Date({ description: "The day the FEC received the committee's most recent filing" }),
      t.Null(),
    ]),
  ),
  name: t.Optional(
    t.Union([
      t.String({
        maxLength: 100,
        description:
          'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
      }),
      t.Null(),
    ]),
  ),
  organization_type: t.Optional(
    t.Union([
      t.String({
        maxLength: 1,
        description:
          'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
      }),
      t.Null(),
    ]),
  ),
  organization_type_full: t.Optional(
    t.Union([
      t.String({
        maxLength: 100,
        description:
          'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
      }),
      t.Null(),
    ]),
  ),
  party: t.Optional(
    t.Union([
      t.String({
        maxLength: 3,
        description:
          'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
      }),
      t.Null(),
    ]),
  ),
  party_full: t.Optional(
    t.Union([
      t.String({
        maxLength: 50,
        description:
          'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
      }),
      t.Null(),
    ]),
  ),
  state: t.Optional(
    t.Union([
      t.String({
        maxLength: 2,
        description: "\nState of the committee's address as filed on the Form 1\n",
      }),
      t.Null(),
    ]),
  ),
  state_full: t.Optional(
    t.Union([
      t.String({ maxLength: 50, description: '\nState of committee as reported on the Form 1\n' }),
      t.Null(),
    ]),
  ),
  street_1: t.Optional(
    t.Union([
      t.String({
        maxLength: 50,
        description: '\nStreet address of committee as reported on the Form 1\n',
      }),
      t.Null(),
    ]),
  ),
  street_2: t.Optional(
    t.Union([
      t.String({
        maxLength: 50,
        description: '\nSecond line of street address of committee as reported on the Form 1\n',
      }),
      t.Null(),
    ]),
  ),
  treasurer_name: t.Optional(
    t.Union([
      t.String({
        maxLength: 100,
        description:
          "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
      }),
      t.Null(),
    ]),
  ),
  zip: t.Optional(
    t.Union([
      t.String({
        maxLength: 9,
        description: '\nZip code of committee as reported on the Form 1\n',
      }),
      t.Null(),
    ]),
  ),
})

export const CommitteeHistoryPageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(CommitteeHistorySchema)),
})

export const CommitteeHistoryProfileSchema = t.Object({
  affiliated_committee_name: t.Optional(
    t.Union([
      t.String({
        maxLength: 100,
        description: '\nAffiliated committee or connected organization\n',
      }),
      t.Null(),
    ]),
  ),
  candidate_ids: t.Optional(
    t.Union([
      t.Array(t.String(), {
        description:
          '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
      }),
      t.Null(),
    ]),
  ),
  city: t.Optional(
    t.Union([
      t.String({ maxLength: 50, description: '\nCity of committee as reported on the Form 1\n' }),
      t.Null(),
    ]),
  ),
  committee_id: t.String({
    description:
      "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  }),
  committee_label: t.Optional(
    t.Union([
      t.String({
        description:
          '\nDisplay the label of committee based on committee type, designation and organization type\n',
      }),
      t.Null(),
    ]),
  ),
  committee_type: t.Optional(
    t.Union([
      t.String({
        maxLength: 1,
        description:
          'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
      }),
      t.Null(),
    ]),
  ),
  committee_type_full: t.Optional(
    t.Union([
      t.String({
        maxLength: 50,
        description:
          'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
      }),
      t.Null(),
    ]),
  ),
  convert_to_pac_flag: t.Optional(
    t.Union([
      t.Boolean({
        description: 'True indicates that a candidate committee had been converted to a PAC',
      }),
      t.Null(),
    ]),
  ),
  cycle: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description:
      '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
  }),
  cycles: t.Optional(
    t.Union([
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
      }),
      t.Null(),
    ]),
  ),
  cycles_has_activity: t.Optional(
    t.Union([
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1), and the committee has filling activity during the cycle\n',
      }),
      t.Null(),
    ]),
  ),
  cycles_has_financial: t.Optional(
    t.Union([
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          "\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s), and the committee files the financial reports\n('F3', 'F3X', 'F3P', 'F3L', 'F4', 'F5', 'F7', 'F13') during this cycle.\n",
      }),
      t.Null(),
    ]),
  ),
  designation: t.Optional(
    t.Union([
      t.String({
        maxLength: 1,
        description:
          'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
      }),
      t.Null(),
    ]),
  ),
  designation_full: t.Optional(
    t.Union([
      t.String({
        maxLength: 25,
        description:
          'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
      }),
      t.Null(),
    ]),
  ),
  filing_frequency: t.Optional(
    t.Union([
      t.String({
        maxLength: 1,
        description:
          'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
      }),
      t.Null(),
    ]),
  ),
  first_f1_date: t.Optional(
    t.Union([
      t.Date({ description: "The day the FEC received the committee's first Form 1" }),
      t.Null(),
    ]),
  ),
  first_file_date: t.Optional(
    t.Union([
      t.Date({
        description:
          "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
      }),
      t.Null(),
    ]),
  ),
  former_candidate_election_year: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Year a candidate runs for federal office.',
      }),
      t.Null(),
    ]),
  ),
  former_candidate_id: t.Optional(
    t.Union([
      t.String({
        maxLength: 9,
        description:
          '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
      }),
      t.Null(),
    ]),
  ),
  former_candidate_name: t.Optional(
    t.Union([
      t.String({ maxLength: 90, description: 'Name of candidate running for office' }),
      t.Null(),
    ]),
  ),
  former_committee_name: t.Optional(
    t.Union([
      t.String({
        maxLength: 200,
        description:
          'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
      }),
      t.Null(),
    ]),
  ),
  is_active: t.Optional(
    t.Union([
      t.Boolean({ description: '\nTrue indicates that a committee is active.\n' }),
      t.Null(),
    ]),
  ),
  jfc_committee: t.Optional(
    t.Array(
      t.Object({
        joint_committee_id: t.Optional(
          t.Union([
            t.String({
              description:
                "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
            }),
            t.Null(),
          ]),
        ),
        joint_committee_name: t.Optional(
          t.Union([
            t.String({
              maxLength: 100,
              description:
                'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
            }),
            t.Null(),
          ]),
        ),
      }),
    ),
  ),
  last_cycle_has_activity: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: '\nThe latest two year election cycle that the committee has filings\n',
      }),
      t.Null(),
    ]),
  ),
  last_cycle_has_financial: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "\nThe latest two year election cycle that the committee files the financial reports\n('F3', 'F3X', 'F3P', 'F3L', 'F4', 'F5', 'F7', 'F13').\n",
      }),
      t.Null(),
    ]),
  ),
  last_f1_date: t.Optional(
    t.Union([
      t.Date({ description: "The day the FEC received the committee's most recent Form 1" }),
      t.Null(),
    ]),
  ),
  last_file_date: t.Optional(
    t.Union([
      t.Date({ description: "The day the FEC received the committee's most recent filing" }),
      t.Null(),
    ]),
  ),
  name: t.Optional(
    t.Union([
      t.String({
        maxLength: 100,
        description:
          'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
      }),
      t.Null(),
    ]),
  ),
  organization_type: t.Optional(
    t.Union([
      t.String({
        maxLength: 1,
        description:
          'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
      }),
      t.Null(),
    ]),
  ),
  organization_type_full: t.Optional(
    t.Union([
      t.String({
        maxLength: 100,
        description:
          'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
      }),
      t.Null(),
    ]),
  ),
  party: t.Optional(
    t.Union([
      t.String({
        maxLength: 3,
        description:
          'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
      }),
      t.Null(),
    ]),
  ),
  party_full: t.Optional(
    t.Union([
      t.String({
        maxLength: 50,
        description:
          'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
      }),
      t.Null(),
    ]),
  ),
  sponsor_candidate_ids: t.Optional(
    t.Union([
      t.Array(t.String(), {
        description:
          '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office. This is a filter for Leadership PAC sponsor.\n',
      }),
      t.Null(),
    ]),
  ),
  state: t.Optional(
    t.Union([
      t.String({
        maxLength: 2,
        description: "\nState of the committee's address as filed on the Form 1\n",
      }),
      t.Null(),
    ]),
  ),
  state_full: t.Optional(
    t.Union([
      t.String({ maxLength: 50, description: '\nState of committee as reported on the Form 1\n' }),
      t.Null(),
    ]),
  ),
  street_1: t.Optional(
    t.Union([
      t.String({
        maxLength: 50,
        description: '\nStreet address of committee as reported on the Form 1\n',
      }),
      t.Null(),
    ]),
  ),
  street_2: t.Optional(
    t.Union([
      t.String({
        maxLength: 50,
        description: '\nSecond line of street address of committee as reported on the Form 1\n',
      }),
      t.Null(),
    ]),
  ),
  treasurer_name: t.Optional(
    t.Union([
      t.String({
        maxLength: 100,
        description:
          "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
      }),
      t.Null(),
    ]),
  ),
  zip: t.Optional(
    t.Union([
      t.String({
        maxLength: 9,
        description: '\nZip code of committee as reported on the Form 1\n',
      }),
      t.Null(),
    ]),
  ),
})

export const CommitteeHistoryProfilePageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(CommitteeHistoryProfileSchema)),
})

export const CommitteePageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(CommitteeSchema)),
})

export const CommitteeReportsSchema = t.Object({
  aggregate_amount_personal_contributions_general: t.Optional(t.Union([t.Number(), t.Null()])),
  aggregate_contributions_personal_funds_primary: t.Optional(t.Union([t.Number(), t.Null()])),
  all_loans_received_period: t.Optional(t.Union([t.Number(), t.Null()])),
  all_loans_received_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  all_other_loans_period: t.Optional(t.Union([t.Number(), t.Null()])),
  all_other_loans_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  allocated_federal_election_levin_share_period: t.Optional(t.Union([t.Number(), t.Null()])),
  amendment_chain: t.Optional(
    t.Union([
      t.Array(t.Number(), {
        description:
          '\nThe first value in the chain is the original filing.  The ordering in the chain reflects the order the\namendments were filed up to the amendment being inspected.\n',
      }),
      t.Null(),
    ]),
  ),
  amendment_indicator: t.Optional(t.Union([t.String(), t.Null()])),
  amendment_indicator_full: t.Optional(t.Union([t.String(), t.Null()])),
  beginning_image_number: t.Optional(t.String()),
  calendar_ytd: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  candidate_contribution_period: t.Optional(t.Union([t.Number(), t.Null()])),
  candidate_contribution_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  cash_on_hand_beginning_calendar_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  cash_on_hand_beginning_period: t.Optional(
    t.Union([
      t.Number({ description: 'Balance for the committee at the start of the two-year period' }),
      t.Null(),
    ]),
  ),
  cash_on_hand_close_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  cash_on_hand_end_period: t.Optional(
    t.Union([t.Number({ description: 'Ending cash balance on the most recent filing' }), t.Null()]),
  ),
  committee_id: t.Optional(
    t.Union([
      t.String({
        description:
          "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
      }),
      t.Null(),
    ]),
  ),
  committee_name: t.Optional(
    t.Union([
      t.String({
        description:
          'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
      }),
      t.Null(),
    ]),
  ),
  committee_type: t.Optional(t.String()),
  coordinated_expenditures_by_party_committee_period: t.Optional(t.Union([t.Number(), t.Null()])),
  coordinated_expenditures_by_party_committee_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  coverage_end_date: t.Optional(
    t.Union([t.Date({ description: 'Ending date of the reporting period' }), t.Null()]),
  ),
  coverage_start_date: t.Optional(
    t.Union([t.Date({ description: 'Beginning date of the reporting period' }), t.Null()]),
  ),
  csv_url: t.Optional(t.String()),
  cycle: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
      }),
      t.Null(),
    ]),
  ),
  debts_owed_by_committee: t.Optional(
    t.Union([t.Number({ description: 'Debts owed by the committee' }), t.Null()]),
  ),
  debts_owed_to_committee: t.Optional(
    t.Union([t.Number({ description: 'Debts owed to the committee' }), t.Null()]),
  ),
  document_description: t.Optional(t.String()),
  end_image_number: t.Optional(t.String()),
  exempt_legal_accounting_disbursement_period: t.Optional(t.Union([t.Number(), t.Null()])),
  exempt_legal_accounting_disbursement_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  expenditure_subject_to_limits: t.Optional(t.Union([t.Number(), t.Null()])),
  fec_file_id: t.Optional(t.String()),
  fec_url: t.Optional(t.String()),
  fed_candidate_committee_contribution_refunds_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  fed_candidate_committee_contributions_period: t.Optional(t.Union([t.Number(), t.Null()])),
  fed_candidate_committee_contributions_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  fed_candidate_contribution_refunds_period: t.Optional(t.Union([t.Number(), t.Null()])),
  federal_funds_period: t.Optional(t.Union([t.Number(), t.Null()])),
  federal_funds_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  file_number: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  fundraising_disbursements_period: t.Optional(t.Union([t.Number(), t.Null()])),
  fundraising_disbursements_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  gross_receipt_authorized_committee_general: t.Optional(t.Union([t.Number(), t.Null()])),
  gross_receipt_authorized_committee_primary: t.Optional(t.Union([t.Number(), t.Null()])),
  gross_receipt_minus_personal_contribution_general: t.Optional(t.Union([t.Number(), t.Null()])),
  gross_receipt_minus_personal_contributions_primary: t.Optional(t.Union([t.Number(), t.Null()])),
  html_url: t.Optional(
    t.Union([t.String({ description: '\nHTML link to the filing.\n' }), t.Null()]),
  ),
  independent_contributions_period: t.Optional(t.Union([t.Number(), t.Null()])),
  independent_expenditures_period: t.Optional(t.Union([t.Number(), t.Null()])),
  independent_expenditures_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  individual_itemized_contributions_period: t.Optional(
    t.Union([
      t.Number({
        description:
          'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less. total for the reporting period',
      }),
      t.Null(),
    ]),
  ),
  individual_itemized_contributions_ytd: t.Optional(
    t.Union([
      t.Number({
        description:
          'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less. total for the year to date',
      }),
      t.Null(),
    ]),
  ),
  individual_unitemized_contributions_period: t.Optional(
    t.Union([
      t.Number({
        description:
          'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total. total for the reporting period',
      }),
      t.Null(),
    ]),
  ),
  individual_unitemized_contributions_ytd: t.Optional(
    t.Union([
      t.Number({
        description:
          'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total. total for the year to date',
      }),
      t.Null(),
    ]),
  ),
  is_amended: t.Optional(
    t.Union([
      t.Boolean({
        description:
          '\nFalse indicates that a report is the most recent. True indicates that the report has been superseded by an amendment.\n',
      }),
      t.Null(),
    ]),
  ),
  items_on_hand_liquidated: t.Optional(t.Union([t.Number(), t.Null()])),
  loan_repayments_candidate_loans_period: t.Optional(t.Union([t.Number(), t.Null()])),
  loan_repayments_candidate_loans_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  loan_repayments_made_period: t.Optional(t.Union([t.Number(), t.Null()])),
  loan_repayments_made_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  loan_repayments_other_loans_period: t.Optional(t.Union([t.Number(), t.Null()])),
  loan_repayments_other_loans_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  loan_repayments_received_period: t.Optional(t.Union([t.Number(), t.Null()])),
  loan_repayments_received_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  loans_made_by_candidate_period: t.Optional(t.Union([t.Number(), t.Null()])),
  loans_made_by_candidate_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  loans_made_period: t.Optional(t.Union([t.Number(), t.Null()])),
  loans_made_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  loans_received_from_candidate_period: t.Optional(t.Union([t.Number(), t.Null()])),
  loans_received_from_candidate_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  means_filed: t.Optional(
    t.Union([
      t.String({
        description: 'The method used to file with the FEC, either electronic or on paper.',
      }),
      t.Null(),
    ]),
  ),
  most_recent: t.Optional(
    t.Union([
      t.Boolean({
        description: '\nReport is either new or is the most-recently filed amendment\n',
      }),
      t.Null(),
    ]),
  ),
  most_recent_file_number: t.Optional(t.Union([t.Number(), t.Null()])),
  net_contributions_cycle_to_date: t.Optional(t.Union([t.Number(), t.Null()])),
  net_contributions_period: t.Optional(t.Union([t.Number(), t.Null()])),
  net_contributions_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  net_operating_expenditures_cycle_to_date: t.Optional(t.Union([t.Number(), t.Null()])),
  net_operating_expenditures_period: t.Optional(t.Union([t.Number(), t.Null()])),
  net_operating_expenditures_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  non_allocated_fed_election_activity_period: t.Optional(t.Union([t.Number(), t.Null()])),
  non_allocated_fed_election_activity_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  nonfed_share_allocated_disbursements_period: t.Optional(t.Union([t.Number(), t.Null()])),
  offsets_to_fundraising_expenditures_period: t.Optional(t.Union([t.Number(), t.Null()])),
  offsets_to_fundraising_expenditures_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  offsets_to_legal_accounting_period: t.Optional(t.Union([t.Number(), t.Null()])),
  offsets_to_legal_accounting_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  offsets_to_operating_expenditures_period: t.Optional(
    t.Union([
      t.Number({ description: 'Offsets to operating expenditures total for the reporting period' }),
      t.Null(),
    ]),
  ),
  offsets_to_operating_expenditures_ytd: t.Optional(
    t.Union([
      t.Number({ description: 'Offsets to operating expenditures total for the year to date' }),
      t.Null(),
    ]),
  ),
  operating_expenditures_period: t.Optional(t.Union([t.Number(), t.Null()])),
  operating_expenditures_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  other_disbursements_period: t.Optional(
    t.Union([
      t.Number({ description: 'Other disbursements total for the reporting period' }),
      t.Null(),
    ]),
  ),
  other_disbursements_ytd: t.Optional(
    t.Union([
      t.Number({ description: 'Other disbursements total for the year to date' }),
      t.Null(),
    ]),
  ),
  other_fed_operating_expenditures_period: t.Optional(t.Union([t.Number(), t.Null()])),
  other_fed_operating_expenditures_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  other_fed_receipts_period: t.Optional(t.Union([t.Number(), t.Null()])),
  other_fed_receipts_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  other_loans_received_period: t.Optional(t.Union([t.Number(), t.Null()])),
  other_loans_received_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  other_political_committee_contributions_period: t.Optional(
    t.Union([
      t.Number({ description: 'Other committees contributions total for the reporting period' }),
      t.Null(),
    ]),
  ),
  other_political_committee_contributions_ytd: t.Optional(
    t.Union([
      t.Number({ description: 'Other committees contributions total for the year to date' }),
      t.Null(),
    ]),
  ),
  other_receipts_period: t.Optional(t.Union([t.Number(), t.Null()])),
  other_receipts_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  pdf_url: t.Optional(t.String()),
  political_party_committee_contributions_period: t.Optional(
    t.Union([
      t.Number({ description: 'Party committees contributions total for the reporting period' }),
      t.Null(),
    ]),
  ),
  political_party_committee_contributions_ytd: t.Optional(
    t.Union([
      t.Number({ description: 'Party committees contributions total for the year to date' }),
      t.Null(),
    ]),
  ),
  previous_file_number: t.Optional(t.Union([t.Number(), t.Null()])),
  receipt_date: t.Optional(
    t.Union([
      t.Date({ description: 'Date the FEC received the electronic or paper record' }),
      t.Null(),
    ]),
  ),
  refunded_individual_contributions_period: t.Optional(
    t.Union([
      t.Number({ description: 'Individual refunds total for the reporting period' }),
      t.Null(),
    ]),
  ),
  refunded_individual_contributions_ytd: t.Optional(
    t.Union([t.Number({ description: 'Individual refunds total for the year to date' }), t.Null()]),
  ),
  refunded_other_political_committee_contributions_period: t.Optional(
    t.Union([
      t.Number({ description: 'Other committee refunds total for the reporting period' }),
      t.Null(),
    ]),
  ),
  refunded_other_political_committee_contributions_ytd: t.Optional(
    t.Union([
      t.Number({ description: 'Other committee refunds total for the year to date' }),
      t.Null(),
    ]),
  ),
  refunded_political_party_committee_contributions_period: t.Optional(
    t.Union([
      t.Number({ description: 'Political party refunds total for the reporting period' }),
      t.Null(),
    ]),
  ),
  refunded_political_party_committee_contributions_ytd: t.Optional(
    t.Union([
      t.Number({ description: 'Political party refunds total for the year to date' }),
      t.Null(),
    ]),
  ),
  refunds_total_contributions_col_total_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  repayments_loans_made_by_candidate_period: t.Optional(t.Union([t.Number(), t.Null()])),
  repayments_loans_made_candidate_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  repayments_other_loans_period: t.Optional(t.Union([t.Number(), t.Null()])),
  repayments_other_loans_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  report_form: t.Optional(t.String()),
  report_type: t.Optional(
    t.Union([
      t.String({
        description:
          'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
      }),
      t.Null(),
    ]),
  ),
  report_type_full: t.Optional(
    t.Union([
      t.String({
        description:
          'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
      }),
      t.Null(),
    ]),
  ),
  report_year: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
      }),
      t.Null(),
    ]),
  ),
  shared_fed_activity_nonfed_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  shared_fed_activity_period: t.Optional(t.Union([t.Number(), t.Null()])),
  shared_fed_activity_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  shared_fed_operating_expenditures_period: t.Optional(t.Union([t.Number(), t.Null()])),
  shared_fed_operating_expenditures_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  shared_nonfed_operating_expenditures_period: t.Optional(t.Union([t.Number(), t.Null()])),
  shared_nonfed_operating_expenditures_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  subtotal_period: t.Optional(t.Union([t.Number(), t.Null()])),
  subtotal_summary_page_period: t.Optional(t.Union([t.Number(), t.Null()])),
  subtotal_summary_period: t.Optional(t.Union([t.Number(), t.Null()])),
  subtotal_summary_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  total_contribution_refunds_col_total_period: t.Optional(t.Union([t.Number(), t.Null()])),
  total_contribution_refunds_period: t.Optional(
    t.Union([
      t.Number({ description: 'Total contribution refunds total for the reporting period' }),
      t.Null(),
    ]),
  ),
  total_contribution_refunds_ytd: t.Optional(
    t.Union([
      t.Number({ description: 'Total contribution refunds total for the year to date' }),
      t.Null(),
    ]),
  ),
  total_contributions_column_total_period: t.Optional(t.Union([t.Number(), t.Null()])),
  total_contributions_period: t.Optional(
    t.Union([t.Number({ description: 'Contribution total for the reporting period' }), t.Null()]),
  ),
  total_contributions_ytd: t.Optional(
    t.Union([t.Number({ description: 'Contribution total for the year to date' }), t.Null()]),
  ),
  total_disbursements_period: t.Optional(
    t.Union([t.Number({ description: 'Disbursements total for the reporting period' }), t.Null()]),
  ),
  total_disbursements_ytd: t.Optional(
    t.Union([t.Number({ description: 'Disbursements total for the year to date' }), t.Null()]),
  ),
  total_fed_disbursements_period: t.Optional(t.Union([t.Number(), t.Null()])),
  total_fed_disbursements_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  total_fed_election_activity_period: t.Optional(t.Union([t.Number(), t.Null()])),
  total_fed_election_activity_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  total_fed_operating_expenditures_period: t.Optional(t.Union([t.Number(), t.Null()])),
  total_fed_operating_expenditures_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  total_fed_receipts_period: t.Optional(t.Union([t.Number(), t.Null()])),
  total_fed_receipts_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  total_individual_contributions_period: t.Optional(
    t.Union([
      t.Number({ description: 'Individual contributions total for the reporting period' }),
      t.Null(),
    ]),
  ),
  total_individual_contributions_ytd: t.Optional(
    t.Union([
      t.Number({ description: 'Individual contributions total for the year to date' }),
      t.Null(),
    ]),
  ),
  total_loan_repayments_made_period: t.Optional(t.Union([t.Number(), t.Null()])),
  total_loan_repayments_made_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  total_loans_received_period: t.Optional(t.Union([t.Number(), t.Null()])),
  total_loans_received_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  total_nonfed_transfers_period: t.Optional(t.Union([t.Number(), t.Null()])),
  total_nonfed_transfers_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  total_offsets_to_operating_expenditures_period: t.Optional(t.Union([t.Number(), t.Null()])),
  total_offsets_to_operating_expenditures_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  total_operating_expenditures_period: t.Optional(t.Union([t.Number(), t.Null()])),
  total_operating_expenditures_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  total_period: t.Optional(t.Union([t.Number(), t.Null()])),
  total_receipts_period: t.Optional(
    t.Union([
      t.Number({
        description:
          'Anything of value (money, goods, services or property) received by a political committee total for the reporting period',
      }),
      t.Null(),
    ]),
  ),
  total_receipts_ytd: t.Optional(
    t.Union([
      t.Number({
        description:
          'Anything of value (money, goods, services or property) received by a political committee total for the year to date',
      }),
      t.Null(),
    ]),
  ),
  total_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  transfers_from_affiliated_committee_period: t.Optional(t.Union([t.Number(), t.Null()])),
  transfers_from_affiliated_committee_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  transfers_from_affiliated_party_period: t.Optional(t.Union([t.Number(), t.Null()])),
  transfers_from_affiliated_party_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  transfers_from_nonfed_account_period: t.Optional(t.Union([t.Number(), t.Null()])),
  transfers_from_nonfed_account_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  transfers_from_nonfed_levin_period: t.Optional(t.Union([t.Number(), t.Null()])),
  transfers_from_nonfed_levin_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  transfers_from_other_authorized_committee_period: t.Optional(t.Union([t.Number(), t.Null()])),
  transfers_from_other_authorized_committee_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  transfers_to_affiliated_committee_period: t.Optional(t.Union([t.Number(), t.Null()])),
  transfers_to_affilitated_committees_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  transfers_to_other_authorized_committee_period: t.Optional(t.Union([t.Number(), t.Null()])),
  transfers_to_other_authorized_committee_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
})

export const CommitteeReportsHouseSenateSchema = t.Object({
  aggregate_amount_personal_contributions_general: t.Optional(t.Union([t.Number(), t.Null()])),
  aggregate_contributions_personal_funds_primary: t.Optional(t.Union([t.Number(), t.Null()])),
  all_other_loans_period: t.Optional(t.Union([t.Number(), t.Null()])),
  all_other_loans_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  amendment_chain: t.Optional(
    t.Union([
      t.Array(t.Number(), {
        description:
          '\nThe first value in the chain is the original filing.  The ordering in the chain reflects the order the\namendments were filed up to the amendment being inspected.\n',
      }),
      t.Null(),
    ]),
  ),
  amendment_indicator: t.Optional(t.Union([t.String(), t.Null()])),
  amendment_indicator_full: t.Optional(t.Union([t.String(), t.Null()])),
  beginning_image_number: t.Optional(t.String()),
  candidate_contribution_period: t.Optional(t.Union([t.Number(), t.Null()])),
  candidate_contribution_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  cash_on_hand_beginning_period: t.Optional(
    t.Union([
      t.Number({ description: 'Balance for the committee at the start of the two-year period' }),
      t.Null(),
    ]),
  ),
  cash_on_hand_end_period: t.Optional(
    t.Union([t.Number({ description: 'Ending cash balance on the most recent filing' }), t.Null()]),
  ),
  committee_id: t.Optional(
    t.Union([
      t.String({
        description:
          "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
      }),
      t.Null(),
    ]),
  ),
  committee_name: t.Optional(
    t.Union([
      t.String({
        description:
          'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
      }),
      t.Null(),
    ]),
  ),
  committee_type: t.Optional(t.String()),
  coverage_end_date: t.Optional(
    t.Union([t.Date({ description: 'Ending date of the reporting period' }), t.Null()]),
  ),
  coverage_start_date: t.Optional(
    t.Union([t.Date({ description: 'Beginning date of the reporting period' }), t.Null()]),
  ),
  csv_url: t.Optional(t.String()),
  cycle: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
      }),
      t.Null(),
    ]),
  ),
  debts_owed_by_committee: t.Optional(
    t.Union([t.Number({ description: 'Debts owed by the committee' }), t.Null()]),
  ),
  debts_owed_to_committee: t.Optional(
    t.Union([t.Number({ description: 'Debts owed to the committee' }), t.Null()]),
  ),
  document_description: t.Optional(t.String()),
  end_image_number: t.Optional(t.String()),
  fec_file_id: t.Optional(t.String()),
  fec_url: t.Optional(t.String()),
  file_number: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  gross_receipt_authorized_committee_general: t.Optional(t.Union([t.Number(), t.Null()])),
  gross_receipt_authorized_committee_primary: t.Optional(t.Union([t.Number(), t.Null()])),
  gross_receipt_minus_personal_contribution_general: t.Optional(t.Union([t.Number(), t.Null()])),
  gross_receipt_minus_personal_contributions_primary: t.Optional(t.Union([t.Number(), t.Null()])),
  html_url: t.Optional(
    t.Union([t.String({ description: '\nHTML link to the filing.\n' }), t.Null()]),
  ),
  individual_itemized_contributions_period: t.Optional(
    t.Union([
      t.Number({
        description:
          'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less. total for the reporting period',
      }),
      t.Null(),
    ]),
  ),
  individual_itemized_contributions_ytd: t.Optional(
    t.Union([
      t.Number({
        description:
          'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less. total for the year to date',
      }),
      t.Null(),
    ]),
  ),
  individual_unitemized_contributions_period: t.Optional(
    t.Union([
      t.Number({
        description:
          'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total. total for the reporting period',
      }),
      t.Null(),
    ]),
  ),
  individual_unitemized_contributions_ytd: t.Optional(
    t.Union([
      t.Number({
        description:
          'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total. total for the year to date',
      }),
      t.Null(),
    ]),
  ),
  is_amended: t.Optional(
    t.Union([
      t.Boolean({
        description:
          '\nFalse indicates that a report is the most recent. True indicates that the report has been superseded by an amendment.\n',
      }),
      t.Null(),
    ]),
  ),
  loan_repayments_candidate_loans_period: t.Optional(t.Union([t.Number(), t.Null()])),
  loan_repayments_candidate_loans_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  loan_repayments_other_loans_period: t.Optional(t.Union([t.Number(), t.Null()])),
  loan_repayments_other_loans_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  loans_made_by_candidate_period: t.Optional(t.Union([t.Number(), t.Null()])),
  loans_made_by_candidate_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  means_filed: t.Optional(
    t.Union([
      t.String({
        description: 'The method used to file with the FEC, either electronic or on paper.',
      }),
      t.Null(),
    ]),
  ),
  most_recent: t.Optional(
    t.Union([
      t.Boolean({
        description: '\nReport is either new or is the most-recently filed amendment\n',
      }),
      t.Null(),
    ]),
  ),
  most_recent_file_number: t.Optional(t.Union([t.Number(), t.Null()])),
  net_contributions_period: t.Optional(t.Union([t.Number(), t.Null()])),
  net_contributions_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  net_operating_expenditures_period: t.Optional(t.Union([t.Number(), t.Null()])),
  net_operating_expenditures_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  offsets_to_operating_expenditures_period: t.Optional(
    t.Union([
      t.Number({ description: 'Offsets to operating expenditures total for the reporting period' }),
      t.Null(),
    ]),
  ),
  offsets_to_operating_expenditures_ytd: t.Optional(
    t.Union([
      t.Number({ description: 'Offsets to operating expenditures total for the year to date' }),
      t.Null(),
    ]),
  ),
  operating_expenditures_period: t.Optional(t.Union([t.Number(), t.Null()])),
  operating_expenditures_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  other_disbursements_period: t.Optional(
    t.Union([
      t.Number({ description: 'Other disbursements total for the reporting period' }),
      t.Null(),
    ]),
  ),
  other_disbursements_ytd: t.Optional(
    t.Union([
      t.Number({ description: 'Other disbursements total for the year to date' }),
      t.Null(),
    ]),
  ),
  other_political_committee_contributions_period: t.Optional(
    t.Union([
      t.Number({ description: 'Other committees contributions total for the reporting period' }),
      t.Null(),
    ]),
  ),
  other_political_committee_contributions_ytd: t.Optional(
    t.Union([
      t.Number({ description: 'Other committees contributions total for the year to date' }),
      t.Null(),
    ]),
  ),
  other_receipts_period: t.Optional(t.Union([t.Number(), t.Null()])),
  other_receipts_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  pdf_url: t.Optional(t.String()),
  political_party_committee_contributions_period: t.Optional(
    t.Union([
      t.Number({ description: 'Party committees contributions total for the reporting period' }),
      t.Null(),
    ]),
  ),
  political_party_committee_contributions_ytd: t.Optional(
    t.Union([
      t.Number({ description: 'Party committees contributions total for the year to date' }),
      t.Null(),
    ]),
  ),
  previous_file_number: t.Optional(t.Union([t.Number(), t.Null()])),
  receipt_date: t.Optional(
    t.Union([
      t.Date({ description: 'Date the FEC received the electronic or paper record' }),
      t.Null(),
    ]),
  ),
  refunded_individual_contributions_period: t.Optional(
    t.Union([
      t.Number({ description: 'Individual refunds total for the reporting period' }),
      t.Null(),
    ]),
  ),
  refunded_individual_contributions_ytd: t.Optional(
    t.Union([t.Number({ description: 'Individual refunds total for the year to date' }), t.Null()]),
  ),
  refunded_other_political_committee_contributions_period: t.Optional(
    t.Union([
      t.Number({ description: 'Other committee refunds total for the reporting period' }),
      t.Null(),
    ]),
  ),
  refunded_other_political_committee_contributions_ytd: t.Optional(
    t.Union([
      t.Number({ description: 'Other committee refunds total for the year to date' }),
      t.Null(),
    ]),
  ),
  refunded_political_party_committee_contributions_period: t.Optional(
    t.Union([
      t.Number({ description: 'Political party refunds total for the reporting period' }),
      t.Null(),
    ]),
  ),
  refunded_political_party_committee_contributions_ytd: t.Optional(
    t.Union([
      t.Number({ description: 'Political party refunds total for the year to date' }),
      t.Null(),
    ]),
  ),
  refunds_total_contributions_col_total_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  report_form: t.Optional(t.String()),
  report_type: t.Optional(
    t.Union([
      t.String({
        description:
          'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
      }),
      t.Null(),
    ]),
  ),
  report_type_full: t.Optional(
    t.Union([
      t.String({
        description:
          'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
      }),
      t.Null(),
    ]),
  ),
  report_year: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
      }),
      t.Null(),
    ]),
  ),
  subtotal_period: t.Optional(t.Union([t.Number(), t.Null()])),
  total_contribution_refunds_col_total_period: t.Optional(t.Union([t.Number(), t.Null()])),
  total_contribution_refunds_period: t.Optional(
    t.Union([
      t.Number({ description: 'Total contribution refunds total for the reporting period' }),
      t.Null(),
    ]),
  ),
  total_contribution_refunds_ytd: t.Optional(
    t.Union([
      t.Number({ description: 'Total contribution refunds total for the year to date' }),
      t.Null(),
    ]),
  ),
  total_contributions_column_total_period: t.Optional(t.Union([t.Number(), t.Null()])),
  total_contributions_period: t.Optional(
    t.Union([t.Number({ description: 'Contribution total for the reporting period' }), t.Null()]),
  ),
  total_contributions_ytd: t.Optional(
    t.Union([t.Number({ description: 'Contribution total for the year to date' }), t.Null()]),
  ),
  total_disbursements_period: t.Optional(
    t.Union([t.Number({ description: 'Disbursements total for the reporting period' }), t.Null()]),
  ),
  total_disbursements_ytd: t.Optional(
    t.Union([t.Number({ description: 'Disbursements total for the year to date' }), t.Null()]),
  ),
  total_individual_contributions_period: t.Optional(
    t.Union([
      t.Number({ description: 'Individual contributions total for the reporting period' }),
      t.Null(),
    ]),
  ),
  total_individual_contributions_ytd: t.Optional(
    t.Union([
      t.Number({ description: 'Individual contributions total for the year to date' }),
      t.Null(),
    ]),
  ),
  total_loan_repayments_made_period: t.Optional(t.Union([t.Number(), t.Null()])),
  total_loan_repayments_made_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  total_loans_received_period: t.Optional(t.Union([t.Number(), t.Null()])),
  total_loans_received_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  total_offsets_to_operating_expenditures_period: t.Optional(t.Union([t.Number(), t.Null()])),
  total_offsets_to_operating_expenditures_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  total_operating_expenditures_period: t.Optional(t.Union([t.Number(), t.Null()])),
  total_operating_expenditures_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  total_receipts_period: t.Optional(
    t.Union([
      t.Number({
        description:
          'Anything of value (money, goods, services or property) received by a political committee total for the reporting period',
      }),
      t.Null(),
    ]),
  ),
  total_receipts_ytd: t.Optional(
    t.Union([
      t.Number({
        description:
          'Anything of value (money, goods, services or property) received by a political committee total for the year to date',
      }),
      t.Null(),
    ]),
  ),
  transfers_from_other_authorized_committee_period: t.Optional(t.Union([t.Number(), t.Null()])),
  transfers_from_other_authorized_committee_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  transfers_to_other_authorized_committee_period: t.Optional(t.Union([t.Number(), t.Null()])),
  transfers_to_other_authorized_committee_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
})

export const CommitteeReportsHouseSenatePageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(CommitteeReportsHouseSenateSchema)),
})

export const CommitteeReportsIEOnlySchema = t.Object({
  beginning_image_number: t.Optional(t.String()),
  committee_id: t.Optional(t.Union([t.String(), t.Null()])),
  committee_name: t.Optional(t.Union([t.String(), t.Null()])),
  committee_type: t.Optional(t.String()),
  coverage_end_date: t.Optional(t.Union([t.Date(), t.Null()])),
  coverage_start_date: t.Optional(t.Union([t.Date(), t.Null()])),
  csv_url: t.Optional(t.String()),
  cycle: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  document_description: t.Optional(t.String()),
  end_image_number: t.Optional(t.String()),
  fec_file_id: t.Optional(t.String()),
  fec_url: t.Optional(t.String()),
  independent_contributions_period: t.Optional(t.Union([t.Number(), t.Null()])),
  independent_expenditures_period: t.Optional(t.Union([t.Number(), t.Null()])),
  is_amended: t.Optional(
    t.Union([
      t.Boolean({
        description:
          '\nFalse indicates that a report is the most recent. True indicates that the report has been superseded by an amendment.\n',
      }),
      t.Null(),
    ]),
  ),
  means_filed: t.Optional(
    t.Union([
      t.String({
        description: 'The method used to file with the FEC, either electronic or on paper.',
      }),
      t.Null(),
    ]),
  ),
  pdf_url: t.Optional(t.String()),
  receipt_date: t.Optional(
    t.Union([
      t.Date({ description: 'Date the FEC received the electronic or paper record' }),
      t.Null(),
    ]),
  ),
  report_form: t.Optional(t.String()),
  report_type: t.Optional(t.Union([t.String(), t.Null()])),
  report_type_full: t.Optional(t.Union([t.String(), t.Null()])),
  report_year: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
})

export const CommitteeReportsIEOnlyPageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(CommitteeReportsIEOnlySchema)),
})

export const CommitteeReportsPacPartySchema = t.Object({
  all_loans_received_period: t.Optional(t.Union([t.Number(), t.Null()])),
  all_loans_received_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  allocated_federal_election_levin_share_period: t.Optional(t.Union([t.Number(), t.Null()])),
  amendment_chain: t.Optional(
    t.Union([
      t.Array(t.Number(), {
        description:
          '\nThe first value in the chain is the original filing.  The ordering in the chain reflects the order the\namendments were filed up to the amendment being inspected.\n',
      }),
      t.Null(),
    ]),
  ),
  amendment_indicator: t.Optional(t.Union([t.String(), t.Null()])),
  amendment_indicator_full: t.Optional(t.Union([t.String(), t.Null()])),
  beginning_image_number: t.Optional(t.String()),
  calendar_ytd: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  cash_on_hand_beginning_calendar_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  cash_on_hand_beginning_period: t.Optional(
    t.Union([
      t.Number({ description: 'Balance for the committee at the start of the two-year period' }),
      t.Null(),
    ]),
  ),
  cash_on_hand_close_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  cash_on_hand_end_period: t.Optional(
    t.Union([t.Number({ description: 'Ending cash balance on the most recent filing' }), t.Null()]),
  ),
  committee_id: t.Optional(
    t.Union([
      t.String({
        description:
          "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
      }),
      t.Null(),
    ]),
  ),
  committee_name: t.Optional(
    t.Union([
      t.String({
        description:
          'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
      }),
      t.Null(),
    ]),
  ),
  committee_type: t.Optional(t.String()),
  coordinated_expenditures_by_party_committee_period: t.Optional(t.Union([t.Number(), t.Null()])),
  coordinated_expenditures_by_party_committee_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  coverage_end_date: t.Optional(
    t.Union([t.Date({ description: 'Ending date of the reporting period' }), t.Null()]),
  ),
  coverage_start_date: t.Optional(
    t.Union([t.Date({ description: 'Beginning date of the reporting period' }), t.Null()]),
  ),
  csv_url: t.Optional(t.String()),
  cycle: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
      }),
      t.Null(),
    ]),
  ),
  debts_owed_by_committee: t.Optional(
    t.Union([t.Number({ description: 'Debts owed by the committee' }), t.Null()]),
  ),
  debts_owed_to_committee: t.Optional(
    t.Union([t.Number({ description: 'Debts owed to the committee' }), t.Null()]),
  ),
  document_description: t.Optional(t.String()),
  end_image_number: t.Optional(t.String()),
  fec_file_id: t.Optional(t.String()),
  fec_url: t.Optional(t.String()),
  fed_candidate_committee_contribution_refunds_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  fed_candidate_committee_contributions_period: t.Optional(t.Union([t.Number(), t.Null()])),
  fed_candidate_committee_contributions_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  fed_candidate_contribution_refunds_period: t.Optional(t.Union([t.Number(), t.Null()])),
  file_number: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  html_url: t.Optional(
    t.Union([t.String({ description: '\nHTML link to the filing.\n' }), t.Null()]),
  ),
  independent_expenditures_period: t.Optional(t.Union([t.Number(), t.Null()])),
  independent_expenditures_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  individual_itemized_contributions_period: t.Optional(
    t.Union([
      t.Number({
        description:
          'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less. total for the reporting period',
      }),
      t.Null(),
    ]),
  ),
  individual_itemized_contributions_ytd: t.Optional(
    t.Union([
      t.Number({
        description:
          'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less. total for the year to date',
      }),
      t.Null(),
    ]),
  ),
  individual_unitemized_contributions_period: t.Optional(
    t.Union([
      t.Number({
        description:
          'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total. total for the reporting period',
      }),
      t.Null(),
    ]),
  ),
  individual_unitemized_contributions_ytd: t.Optional(
    t.Union([
      t.Number({
        description:
          'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total. total for the year to date',
      }),
      t.Null(),
    ]),
  ),
  is_amended: t.Optional(
    t.Union([
      t.Boolean({
        description:
          '\nFalse indicates that a report is the most recent. True indicates that the report has been superseded by an amendment.\n',
      }),
      t.Null(),
    ]),
  ),
  loan_repayments_made_period: t.Optional(t.Union([t.Number(), t.Null()])),
  loan_repayments_made_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  loan_repayments_received_period: t.Optional(t.Union([t.Number(), t.Null()])),
  loan_repayments_received_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  loans_made_period: t.Optional(t.Union([t.Number(), t.Null()])),
  loans_made_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  means_filed: t.Optional(
    t.Union([
      t.String({
        description: 'The method used to file with the FEC, either electronic or on paper.',
      }),
      t.Null(),
    ]),
  ),
  most_recent: t.Optional(
    t.Union([
      t.Boolean({
        description: '\nReport is either new or is the most-recently filed amendment\n',
      }),
      t.Null(),
    ]),
  ),
  most_recent_file_number: t.Optional(t.Union([t.Number(), t.Null()])),
  net_contributions_period: t.Optional(t.Union([t.Number(), t.Null()])),
  net_contributions_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  net_operating_expenditures_period: t.Optional(t.Union([t.Number(), t.Null()])),
  net_operating_expenditures_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  non_allocated_fed_election_activity_period: t.Optional(t.Union([t.Number(), t.Null()])),
  non_allocated_fed_election_activity_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  nonfed_share_allocated_disbursements_period: t.Optional(t.Union([t.Number(), t.Null()])),
  offsets_to_operating_expenditures_period: t.Optional(
    t.Union([
      t.Number({ description: 'Offsets to operating expenditures total for the reporting period' }),
      t.Null(),
    ]),
  ),
  offsets_to_operating_expenditures_ytd: t.Optional(
    t.Union([
      t.Number({ description: 'Offsets to operating expenditures total for the year to date' }),
      t.Null(),
    ]),
  ),
  other_disbursements_period: t.Optional(
    t.Union([
      t.Number({ description: 'Other disbursements total for the reporting period' }),
      t.Null(),
    ]),
  ),
  other_disbursements_ytd: t.Optional(
    t.Union([
      t.Number({ description: 'Other disbursements total for the year to date' }),
      t.Null(),
    ]),
  ),
  other_fed_operating_expenditures_period: t.Optional(t.Union([t.Number(), t.Null()])),
  other_fed_operating_expenditures_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  other_fed_receipts_period: t.Optional(t.Union([t.Number(), t.Null()])),
  other_fed_receipts_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  other_political_committee_contributions_period: t.Optional(
    t.Union([
      t.Number({ description: 'Other committees contributions total for the reporting period' }),
      t.Null(),
    ]),
  ),
  other_political_committee_contributions_ytd: t.Optional(
    t.Union([
      t.Number({ description: 'Other committees contributions total for the year to date' }),
      t.Null(),
    ]),
  ),
  pdf_url: t.Optional(t.String()),
  political_party_committee_contributions_period: t.Optional(
    t.Union([
      t.Number({ description: 'Party committees contributions total for the reporting period' }),
      t.Null(),
    ]),
  ),
  political_party_committee_contributions_ytd: t.Optional(
    t.Union([
      t.Number({ description: 'Party committees contributions total for the year to date' }),
      t.Null(),
    ]),
  ),
  previous_file_number: t.Optional(t.Union([t.Number(), t.Null()])),
  receipt_date: t.Optional(
    t.Union([
      t.Date({ description: 'Date the FEC received the electronic or paper record' }),
      t.Null(),
    ]),
  ),
  refunded_individual_contributions_period: t.Optional(
    t.Union([
      t.Number({ description: 'Individual refunds total for the reporting period' }),
      t.Null(),
    ]),
  ),
  refunded_individual_contributions_ytd: t.Optional(
    t.Union([t.Number({ description: 'Individual refunds total for the year to date' }), t.Null()]),
  ),
  refunded_other_political_committee_contributions_period: t.Optional(
    t.Union([
      t.Number({ description: 'Other committee refunds total for the reporting period' }),
      t.Null(),
    ]),
  ),
  refunded_other_political_committee_contributions_ytd: t.Optional(
    t.Union([
      t.Number({ description: 'Other committee refunds total for the year to date' }),
      t.Null(),
    ]),
  ),
  refunded_political_party_committee_contributions_period: t.Optional(
    t.Union([
      t.Number({ description: 'Political party refunds total for the reporting period' }),
      t.Null(),
    ]),
  ),
  refunded_political_party_committee_contributions_ytd: t.Optional(
    t.Union([
      t.Number({ description: 'Political party refunds total for the year to date' }),
      t.Null(),
    ]),
  ),
  report_form: t.Optional(t.String()),
  report_type: t.Optional(
    t.Union([
      t.String({
        description:
          'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
      }),
      t.Null(),
    ]),
  ),
  report_type_full: t.Optional(
    t.Union([
      t.String({
        description:
          'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
      }),
      t.Null(),
    ]),
  ),
  report_year: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
      }),
      t.Null(),
    ]),
  ),
  shared_fed_activity_nonfed_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  shared_fed_activity_period: t.Optional(t.Union([t.Number(), t.Null()])),
  shared_fed_activity_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  shared_fed_operating_expenditures_period: t.Optional(t.Union([t.Number(), t.Null()])),
  shared_fed_operating_expenditures_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  shared_nonfed_operating_expenditures_period: t.Optional(t.Union([t.Number(), t.Null()])),
  shared_nonfed_operating_expenditures_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  subtotal_summary_page_period: t.Optional(t.Union([t.Number(), t.Null()])),
  subtotal_summary_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  total_contribution_refunds_period: t.Optional(
    t.Union([
      t.Number({ description: 'Total contribution refunds total for the reporting period' }),
      t.Null(),
    ]),
  ),
  total_contribution_refunds_ytd: t.Optional(
    t.Union([
      t.Number({ description: 'Total contribution refunds total for the year to date' }),
      t.Null(),
    ]),
  ),
  total_contributions_period: t.Optional(
    t.Union([t.Number({ description: 'Contribution total for the reporting period' }), t.Null()]),
  ),
  total_contributions_ytd: t.Optional(
    t.Union([t.Number({ description: 'Contribution total for the year to date' }), t.Null()]),
  ),
  total_disbursements_period: t.Optional(
    t.Union([t.Number({ description: 'Disbursements total for the reporting period' }), t.Null()]),
  ),
  total_disbursements_ytd: t.Optional(
    t.Union([t.Number({ description: 'Disbursements total for the year to date' }), t.Null()]),
  ),
  total_fed_disbursements_period: t.Optional(t.Union([t.Number(), t.Null()])),
  total_fed_disbursements_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  total_fed_election_activity_period: t.Optional(t.Union([t.Number(), t.Null()])),
  total_fed_election_activity_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  total_fed_operating_expenditures_period: t.Optional(t.Union([t.Number(), t.Null()])),
  total_fed_operating_expenditures_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  total_fed_receipts_period: t.Optional(t.Union([t.Number(), t.Null()])),
  total_fed_receipts_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  total_individual_contributions_period: t.Optional(
    t.Union([
      t.Number({ description: 'Individual contributions total for the reporting period' }),
      t.Null(),
    ]),
  ),
  total_individual_contributions_ytd: t.Optional(
    t.Union([
      t.Number({ description: 'Individual contributions total for the year to date' }),
      t.Null(),
    ]),
  ),
  total_nonfed_transfers_period: t.Optional(t.Union([t.Number(), t.Null()])),
  total_nonfed_transfers_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  total_operating_expenditures_period: t.Optional(t.Union([t.Number(), t.Null()])),
  total_operating_expenditures_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  total_receipts_period: t.Optional(
    t.Union([
      t.Number({
        description:
          'Anything of value (money, goods, services or property) received by a political committee total for the reporting period',
      }),
      t.Null(),
    ]),
  ),
  total_receipts_ytd: t.Optional(
    t.Union([
      t.Number({
        description:
          'Anything of value (money, goods, services or property) received by a political committee total for the year to date',
      }),
      t.Null(),
    ]),
  ),
  transfers_from_affiliated_party_period: t.Optional(t.Union([t.Number(), t.Null()])),
  transfers_from_affiliated_party_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  transfers_from_nonfed_account_period: t.Optional(t.Union([t.Number(), t.Null()])),
  transfers_from_nonfed_account_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  transfers_from_nonfed_levin_period: t.Optional(t.Union([t.Number(), t.Null()])),
  transfers_from_nonfed_levin_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  transfers_to_affiliated_committee_period: t.Optional(t.Union([t.Number(), t.Null()])),
  transfers_to_affilitated_committees_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
})

export const CommitteeReportsPacPartyPageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(CommitteeReportsPacPartySchema)),
})

export const CommitteeReportsPageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(CommitteeReportsSchema)),
})

export const CommitteeReportsPresidentialSchema = t.Object({
  amendment_chain: t.Optional(
    t.Union([
      t.Array(t.Number(), {
        description:
          '\nThe first value in the chain is the original filing.  The ordering in the chain reflects the order the\namendments were filed up to the amendment being inspected.\n',
      }),
      t.Null(),
    ]),
  ),
  amendment_indicator: t.Optional(t.Union([t.String(), t.Null()])),
  amendment_indicator_full: t.Optional(t.Union([t.String(), t.Null()])),
  beginning_image_number: t.Optional(t.String()),
  candidate_contribution_period: t.Optional(t.Union([t.Number(), t.Null()])),
  candidate_contribution_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  cash_on_hand_beginning_period: t.Optional(
    t.Union([
      t.Number({ description: 'Balance for the committee at the start of the two-year period' }),
      t.Null(),
    ]),
  ),
  cash_on_hand_end_period: t.Optional(
    t.Union([t.Number({ description: 'Ending cash balance on the most recent filing' }), t.Null()]),
  ),
  committee_id: t.Optional(
    t.Union([
      t.String({
        description:
          "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
      }),
      t.Null(),
    ]),
  ),
  committee_name: t.Optional(
    t.Union([
      t.String({
        description:
          'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
      }),
      t.Null(),
    ]),
  ),
  committee_type: t.Optional(t.String()),
  coverage_end_date: t.Optional(
    t.Union([t.Date({ description: 'Ending date of the reporting period' }), t.Null()]),
  ),
  coverage_start_date: t.Optional(
    t.Union([t.Date({ description: 'Beginning date of the reporting period' }), t.Null()]),
  ),
  csv_url: t.Optional(t.String()),
  cycle: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
      }),
      t.Null(),
    ]),
  ),
  debts_owed_by_committee: t.Optional(
    t.Union([t.Number({ description: 'Debts owed by the committee' }), t.Null()]),
  ),
  debts_owed_to_committee: t.Optional(
    t.Union([t.Number({ description: 'Debts owed to the committee' }), t.Null()]),
  ),
  document_description: t.Optional(t.String()),
  end_image_number: t.Optional(t.String()),
  exempt_legal_accounting_disbursement_period: t.Optional(t.Union([t.Number(), t.Null()])),
  exempt_legal_accounting_disbursement_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  expenditure_subject_to_limits: t.Optional(t.Union([t.Number(), t.Null()])),
  fec_file_id: t.Optional(t.String()),
  fec_url: t.Optional(t.String()),
  federal_funds_period: t.Optional(t.Union([t.Number(), t.Null()])),
  federal_funds_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  file_number: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  fundraising_disbursements_period: t.Optional(t.Union([t.Number(), t.Null()])),
  fundraising_disbursements_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  html_url: t.Optional(
    t.Union([t.String({ description: '\nHTML link to the filing.\n' }), t.Null()]),
  ),
  individual_itemized_contributions_period: t.Optional(
    t.Union([
      t.Number({
        description:
          'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less. total for the reporting period',
      }),
      t.Null(),
    ]),
  ),
  individual_itemized_contributions_ytd: t.Optional(
    t.Union([
      t.Number({
        description:
          'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less. total for the year to date',
      }),
      t.Null(),
    ]),
  ),
  individual_unitemized_contributions_period: t.Optional(
    t.Union([
      t.Number({
        description:
          'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total. total for the reporting period',
      }),
      t.Null(),
    ]),
  ),
  individual_unitemized_contributions_ytd: t.Optional(
    t.Union([
      t.Number({
        description:
          'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total. total for the year to date',
      }),
      t.Null(),
    ]),
  ),
  is_amended: t.Optional(
    t.Union([
      t.Boolean({
        description:
          '\nFalse indicates that a report is the most recent. True indicates that the report has been superseded by an amendment.\n',
      }),
      t.Null(),
    ]),
  ),
  items_on_hand_liquidated: t.Optional(t.Union([t.Number(), t.Null()])),
  loans_received_from_candidate_period: t.Optional(t.Union([t.Number(), t.Null()])),
  loans_received_from_candidate_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  means_filed: t.Optional(
    t.Union([
      t.String({
        description: 'The method used to file with the FEC, either electronic or on paper.',
      }),
      t.Null(),
    ]),
  ),
  most_recent: t.Optional(
    t.Union([
      t.Boolean({
        description: '\nReport is either new or is the most-recently filed amendment\n',
      }),
      t.Null(),
    ]),
  ),
  most_recent_file_number: t.Optional(t.Union([t.Number(), t.Null()])),
  net_contributions_cycle_to_date: t.Optional(t.Union([t.Number(), t.Null()])),
  net_operating_expenditures_cycle_to_date: t.Optional(t.Union([t.Number(), t.Null()])),
  offsets_to_fundraising_expenditures_period: t.Optional(t.Union([t.Number(), t.Null()])),
  offsets_to_fundraising_expenditures_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  offsets_to_legal_accounting_period: t.Optional(t.Union([t.Number(), t.Null()])),
  offsets_to_legal_accounting_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  offsets_to_operating_expenditures_period: t.Optional(
    t.Union([
      t.Number({ description: 'Offsets to operating expenditures total for the reporting period' }),
      t.Null(),
    ]),
  ),
  offsets_to_operating_expenditures_ytd: t.Optional(
    t.Union([
      t.Number({ description: 'Offsets to operating expenditures total for the year to date' }),
      t.Null(),
    ]),
  ),
  operating_expenditures_period: t.Optional(t.Union([t.Number(), t.Null()])),
  operating_expenditures_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  other_disbursements_period: t.Optional(
    t.Union([
      t.Number({ description: 'Other disbursements total for the reporting period' }),
      t.Null(),
    ]),
  ),
  other_disbursements_ytd: t.Optional(
    t.Union([
      t.Number({ description: 'Other disbursements total for the year to date' }),
      t.Null(),
    ]),
  ),
  other_loans_received_period: t.Optional(t.Union([t.Number(), t.Null()])),
  other_loans_received_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  other_political_committee_contributions_period: t.Optional(
    t.Union([
      t.Number({ description: 'Other committees contributions total for the reporting period' }),
      t.Null(),
    ]),
  ),
  other_political_committee_contributions_ytd: t.Optional(
    t.Union([
      t.Number({ description: 'Other committees contributions total for the year to date' }),
      t.Null(),
    ]),
  ),
  other_receipts_period: t.Optional(t.Union([t.Number(), t.Null()])),
  other_receipts_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  pdf_url: t.Optional(t.String()),
  political_party_committee_contributions_period: t.Optional(
    t.Union([
      t.Number({ description: 'Party committees contributions total for the reporting period' }),
      t.Null(),
    ]),
  ),
  political_party_committee_contributions_ytd: t.Optional(
    t.Union([
      t.Number({ description: 'Party committees contributions total for the year to date' }),
      t.Null(),
    ]),
  ),
  previous_file_number: t.Optional(t.Union([t.Number(), t.Null()])),
  receipt_date: t.Optional(
    t.Union([
      t.Date({ description: 'Date the FEC received the electronic or paper record' }),
      t.Null(),
    ]),
  ),
  refunded_individual_contributions_period: t.Optional(
    t.Union([
      t.Number({ description: 'Individual refunds total for the reporting period' }),
      t.Null(),
    ]),
  ),
  refunded_individual_contributions_ytd: t.Optional(
    t.Union([t.Number({ description: 'Individual refunds total for the year to date' }), t.Null()]),
  ),
  refunded_other_political_committee_contributions_period: t.Optional(
    t.Union([
      t.Number({ description: 'Other committee refunds total for the reporting period' }),
      t.Null(),
    ]),
  ),
  refunded_other_political_committee_contributions_ytd: t.Optional(
    t.Union([
      t.Number({ description: 'Other committee refunds total for the year to date' }),
      t.Null(),
    ]),
  ),
  refunded_political_party_committee_contributions_period: t.Optional(
    t.Union([
      t.Number({ description: 'Political party refunds total for the reporting period' }),
      t.Null(),
    ]),
  ),
  refunded_political_party_committee_contributions_ytd: t.Optional(
    t.Union([
      t.Number({ description: 'Political party refunds total for the year to date' }),
      t.Null(),
    ]),
  ),
  repayments_loans_made_by_candidate_period: t.Optional(t.Union([t.Number(), t.Null()])),
  repayments_loans_made_candidate_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  repayments_other_loans_period: t.Optional(t.Union([t.Number(), t.Null()])),
  repayments_other_loans_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  report_form: t.Optional(t.String()),
  report_type: t.Optional(
    t.Union([
      t.String({
        description:
          'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
      }),
      t.Null(),
    ]),
  ),
  report_type_full: t.Optional(
    t.Union([
      t.String({
        description:
          'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
      }),
      t.Null(),
    ]),
  ),
  report_year: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
      }),
      t.Null(),
    ]),
  ),
  subtotal_summary_period: t.Optional(t.Union([t.Number(), t.Null()])),
  total_contribution_refunds_period: t.Optional(
    t.Union([
      t.Number({ description: 'Total contribution refunds total for the reporting period' }),
      t.Null(),
    ]),
  ),
  total_contribution_refunds_ytd: t.Optional(
    t.Union([
      t.Number({ description: 'Total contribution refunds total for the year to date' }),
      t.Null(),
    ]),
  ),
  total_contributions_period: t.Optional(
    t.Union([t.Number({ description: 'Contribution total for the reporting period' }), t.Null()]),
  ),
  total_contributions_ytd: t.Optional(
    t.Union([t.Number({ description: 'Contribution total for the year to date' }), t.Null()]),
  ),
  total_disbursements_period: t.Optional(
    t.Union([t.Number({ description: 'Disbursements total for the reporting period' }), t.Null()]),
  ),
  total_disbursements_ytd: t.Optional(
    t.Union([t.Number({ description: 'Disbursements total for the year to date' }), t.Null()]),
  ),
  total_individual_contributions_period: t.Optional(
    t.Union([
      t.Number({ description: 'Individual contributions total for the reporting period' }),
      t.Null(),
    ]),
  ),
  total_individual_contributions_ytd: t.Optional(
    t.Union([
      t.Number({ description: 'Individual contributions total for the year to date' }),
      t.Null(),
    ]),
  ),
  total_loan_repayments_made_period: t.Optional(t.Union([t.Number(), t.Null()])),
  total_loan_repayments_made_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  total_loans_received_period: t.Optional(t.Union([t.Number(), t.Null()])),
  total_loans_received_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  total_offsets_to_operating_expenditures_period: t.Optional(t.Union([t.Number(), t.Null()])),
  total_offsets_to_operating_expenditures_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  total_period: t.Optional(t.Union([t.Number(), t.Null()])),
  total_receipts_period: t.Optional(
    t.Union([
      t.Number({
        description:
          'Anything of value (money, goods, services or property) received by a political committee total for the reporting period',
      }),
      t.Null(),
    ]),
  ),
  total_receipts_ytd: t.Optional(
    t.Union([
      t.Number({
        description:
          'Anything of value (money, goods, services or property) received by a political committee total for the year to date',
      }),
      t.Null(),
    ]),
  ),
  total_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  transfers_from_affiliated_committee_period: t.Optional(t.Union([t.Number(), t.Null()])),
  transfers_from_affiliated_committee_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  transfers_to_other_authorized_committee_period: t.Optional(t.Union([t.Number(), t.Null()])),
  transfers_to_other_authorized_committee_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
})

export const CommitteeReportsPresidentialPageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(CommitteeReportsPresidentialSchema)),
})

export const CommitteeSearchSchema = t.Object({
  id: t.Optional(t.String()),
  is_active: t.Optional(t.Boolean()),
  name: t.Optional(t.String()),
})

export const CommitteeSearchListSchema = t.Object({
  results: t.Optional(t.Array(CommitteeSearchSchema)),
})

export const CommitteeTotalsSchema = t.Object({
  all_loans_received: t.Optional(t.Union([t.Number(), t.Null()])),
  all_other_loans: t.Optional(t.Union([t.Number(), t.Null()])),
  allocated_federal_election_levin_share: t.Optional(t.Union([t.Number(), t.Null()])),
  candidate_contribution: t.Optional(t.Union([t.Number(), t.Null()])),
  cash_on_hand_beginning_period: t.Optional(t.Union([t.Number(), t.Null()])),
  committee_designation: t.Optional(
    t.Union([
      t.String({
        description:
          'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
      }),
      t.Null(),
    ]),
  ),
  committee_designation_full: t.Optional(
    t.Union([
      t.String({
        description:
          'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
      }),
      t.Null(),
    ]),
  ),
  committee_id: t.Optional(
    t.Union([
      t.String({
        description:
          "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
      }),
      t.Null(),
    ]),
  ),
  committee_name: t.Optional(
    t.Union([
      t.String({
        description:
          'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
      }),
      t.Null(),
    ]),
  ),
  committee_state: t.Optional(
    t.Union([
      t.String({
        maxLength: 2,
        description: "\nState of the committee's address as filed on the Form 1\n",
      }),
      t.Null(),
    ]),
  ),
  committee_type: t.Optional(
    t.Union([
      t.String({
        description:
          'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
      }),
      t.Null(),
    ]),
  ),
  committee_type_full: t.Optional(
    t.Union([
      t.String({
        description:
          'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
      }),
      t.Null(),
    ]),
  ),
  contribution_refunds: t.Optional(t.Union([t.Number(), t.Null()])),
  contributions: t.Optional(t.Union([t.Number({ description: 'Contribution' }), t.Null()])),
  contributions_ie_and_party_expenditures_made_percent: t.Optional(t.Number()),
  convention_exp: t.Optional(t.Union([t.Number(), t.Null()])),
  coordinated_expenditures_by_party_committee: t.Optional(t.Union([t.Number(), t.Null()])),
  coverage_end_date: t.Optional(t.Union([t.Date(), t.Null()])),
  coverage_start_date: t.Optional(t.Union([t.Date(), t.Null()])),
  cycle: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description:
      '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
  }),
  disbursements: t.Optional(t.Union([t.Number({ description: 'Disbursements' }), t.Null()])),
  exempt_legal_accounting_disbursement: t.Optional(t.Union([t.Number(), t.Null()])),
  exp_prior_years_subject_limits: t.Optional(t.Union([t.Number(), t.Null()])),
  exp_subject_limits: t.Optional(t.Union([t.Number(), t.Null()])),
  fed_candidate_committee_contributions: t.Optional(t.Union([t.Number(), t.Null()])),
  fed_candidate_contribution_refunds: t.Optional(t.Union([t.Number(), t.Null()])),
  fed_disbursements: t.Optional(t.Union([t.Number(), t.Null()])),
  fed_election_activity: t.Optional(t.Union([t.Number(), t.Null()])),
  fed_operating_expenditures: t.Optional(t.Union([t.Number(), t.Null()])),
  fed_receipts: t.Optional(t.Union([t.Number(), t.Null()])),
  federal_funds: t.Optional(t.Union([t.Number(), t.Null()])),
  filing_frequency: t.Optional(
    t.Union([
      t.String({
        maxLength: 1,
        description:
          'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
      }),
      t.Null(),
    ]),
  ),
  filing_frequency_full: t.Optional(
    t.Union([
      t.String({
        description:
          'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
      }),
      t.Null(),
    ]),
  ),
  first_f1_date: t.Optional(
    t.Union([
      t.Date({ description: "The day the FEC received the committee's first Form 1" }),
      t.Null(),
    ]),
  ),
  first_file_date: t.Optional(
    t.Union([
      t.Date({
        description:
          "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
      }),
      t.Null(),
    ]),
  ),
  fundraising_disbursements: t.Optional(t.Union([t.Number(), t.Null()])),
  independent_expenditures: t.Optional(t.Union([t.Number(), t.Null()])),
  individual_contributions: t.Optional(t.Union([t.Number(), t.Null()])),
  individual_contributions_percent: t.Optional(t.Number()),
  individual_itemized_contributions: t.Optional(
    t.Union([
      t.Number({
        description:
          'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less.',
      }),
      t.Null(),
    ]),
  ),
  individual_unitemized_contributions: t.Optional(
    t.Union([
      t.Number({
        description:
          'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total.',
      }),
      t.Null(),
    ]),
  ),
  itemized_convention_exp: t.Optional(t.Union([t.Number(), t.Null()])),
  itemized_other_disb: t.Optional(t.Union([t.Number(), t.Null()])),
  itemized_other_income: t.Optional(t.Union([t.Number(), t.Null()])),
  itemized_other_refunds: t.Optional(t.Union([t.Number(), t.Null()])),
  itemized_refunds_relating_convention_exp: t.Optional(t.Union([t.Number(), t.Null()])),
  last_beginning_image_number: t.Optional(t.String()),
  last_cash_on_hand_end_period: t.Optional(t.Number()),
  last_debts_owed_by_committee: t.Optional(t.Union([t.Number(), t.Null()])),
  last_debts_owed_to_committee: t.Optional(t.Union([t.Number(), t.Null()])),
  last_report_type_full: t.Optional(t.Union([t.String(), t.Null()])),
  last_report_year: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  loan_repayments: t.Optional(t.Union([t.Number(), t.Null()])),
  loan_repayments_candidate_loans: t.Optional(t.Union([t.Number(), t.Null()])),
  loan_repayments_made: t.Optional(t.Union([t.Number(), t.Null()])),
  loan_repayments_other_loans: t.Optional(t.Union([t.Number(), t.Null()])),
  loan_repayments_received: t.Optional(t.Union([t.Number(), t.Null()])),
  loans: t.Optional(t.Union([t.Number(), t.Null()])),
  loans_and_loan_repayments_made: t.Optional(t.Union([t.Number(), t.Null()])),
  loans_and_loan_repayments_received: t.Optional(t.Union([t.Number(), t.Null()])),
  loans_made: t.Optional(t.Union([t.Number(), t.Null()])),
  loans_made_by_candidate: t.Optional(t.Union([t.Number(), t.Null()])),
  loans_received: t.Optional(t.Union([t.Number(), t.Null()])),
  loans_received_from_candidate: t.Optional(t.Union([t.Number(), t.Null()])),
  net_contributions: t.Optional(t.Union([t.Number(), t.Null()])),
  net_operating_expenditures: t.Optional(t.Union([t.Number(), t.Null()])),
  non_allocated_fed_election_activity: t.Optional(t.Union([t.Number(), t.Null()])),
  offsets_to_fundraising_expenditures: t.Optional(t.Union([t.Number(), t.Null()])),
  offsets_to_legal_accounting: t.Optional(t.Union([t.Number(), t.Null()])),
  offsets_to_operating_expenditures: t.Optional(t.Union([t.Number(), t.Null()])),
  operating_expenditures: t.Optional(t.Union([t.Number(), t.Null()])),
  operating_expenditures_percent: t.Optional(t.Number()),
  organization_type: t.Optional(
    t.Union([
      t.String({
        maxLength: 1,
        description:
          'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
      }),
      t.Null(),
    ]),
  ),
  organization_type_full: t.Optional(
    t.Union([
      t.String({
        maxLength: 100,
        description:
          'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
      }),
      t.Null(),
    ]),
  ),
  other_disbursements: t.Optional(t.Union([t.Number(), t.Null()])),
  other_fed_operating_expenditures: t.Optional(t.Union([t.Number(), t.Null()])),
  other_fed_receipts: t.Optional(t.Union([t.Number(), t.Null()])),
  other_loans_received: t.Optional(t.Union([t.Number(), t.Null()])),
  other_political_committee_contributions: t.Optional(t.Union([t.Number(), t.Null()])),
  other_receipts: t.Optional(t.Union([t.Number(), t.Null()])),
  other_refunds: t.Optional(t.Union([t.Number(), t.Null()])),
  party_and_other_committee_contributions_percent: t.Optional(t.Number()),
  party_full: t.Optional(
    t.Union([
      t.String({ description: 'Party affiliated with a candidate or committee' }),
      t.Null(),
    ]),
  ),
  pdf_url: t.Optional(t.String()),
  political_party_committee_contributions: t.Optional(t.Union([t.Number(), t.Null()])),
  receipts: t.Optional(t.Union([t.Number(), t.Null()])),
  refunded_individual_contributions: t.Optional(t.Union([t.Number(), t.Null()])),
  refunded_other_political_committee_contributions: t.Optional(t.Union([t.Number(), t.Null()])),
  refunded_political_party_committee_contributions: t.Optional(t.Union([t.Number(), t.Null()])),
  refunds_relating_convention_exp: t.Optional(t.Union([t.Number(), t.Null()])),
  repayments_loans_made_by_candidate: t.Optional(t.Union([t.Number(), t.Null()])),
  repayments_other_loans: t.Optional(t.Union([t.Number(), t.Null()])),
  report_form: t.Optional(t.String()),
  shared_fed_activity: t.Optional(t.Union([t.Number(), t.Null()])),
  shared_fed_activity_nonfed: t.Optional(t.Union([t.Number(), t.Null()])),
  shared_fed_operating_expenditures: t.Optional(t.Union([t.Number(), t.Null()])),
  shared_nonfed_operating_expenditures: t.Optional(t.Union([t.Number(), t.Null()])),
  total_exp_subject_limits: t.Optional(t.Union([t.Number(), t.Null()])),
  total_independent_contributions: t.Optional(t.Union([t.Number(), t.Null()])),
  total_independent_expenditures: t.Optional(t.Union([t.Number(), t.Null()])),
  total_offsets_to_operating_expenditures: t.Optional(t.Union([t.Number(), t.Null()])),
  total_transfers: t.Optional(t.Union([t.Number(), t.Null()])),
  transaction_coverage_date: t.Optional(t.Date()),
  transfers_from_affiliated_committee: t.Optional(t.Union([t.Number(), t.Null()])),
  transfers_from_affiliated_party: t.Optional(t.Union([t.Number(), t.Null()])),
  transfers_from_nonfed_account: t.Optional(t.Union([t.Number(), t.Null()])),
  transfers_from_nonfed_levin: t.Optional(t.Union([t.Number(), t.Null()])),
  transfers_from_other_authorized_committee: t.Optional(t.Union([t.Number(), t.Null()])),
  transfers_to_affiliated_committee: t.Optional(t.Union([t.Number(), t.Null()])),
  transfers_to_other_authorized_committee: t.Optional(t.Union([t.Number(), t.Null()])),
  treasurer_name: t.Optional(
    t.Union([
      t.String({
        maxLength: 100,
        description:
          "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
      }),
      t.Null(),
    ]),
  ),
  unitemized_convention_exp: t.Optional(t.Union([t.Number(), t.Null()])),
  unitemized_other_disb: t.Optional(t.Union([t.Number(), t.Null()])),
  unitemized_other_income: t.Optional(t.Union([t.Number(), t.Null()])),
  unitemized_other_refunds: t.Optional(t.Union([t.Number(), t.Null()])),
  unitemized_refunds_relating_convention_exp: t.Optional(t.Union([t.Number(), t.Null()])),
})

export const CommitteeTotalsHouseSenateSchema = t.Object({
  all_other_loans: t.Optional(t.Union([t.Number(), t.Null()])),
  candidate_contribution: t.Optional(t.Union([t.Number(), t.Null()])),
  cash_on_hand_beginning_period: t.Optional(t.Union([t.Number(), t.Null()])),
  committee_designation: t.Optional(
    t.Union([
      t.String({
        description:
          'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
      }),
      t.Null(),
    ]),
  ),
  committee_designation_full: t.Optional(
    t.Union([
      t.String({
        description:
          'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
      }),
      t.Null(),
    ]),
  ),
  committee_id: t.Optional(
    t.Union([
      t.String({
        description:
          "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
      }),
      t.Null(),
    ]),
  ),
  committee_name: t.Optional(
    t.Union([
      t.String({
        description:
          'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
      }),
      t.Null(),
    ]),
  ),
  committee_state: t.Optional(
    t.Union([
      t.String({
        maxLength: 2,
        description: "\nState of the committee's address as filed on the Form 1\n",
      }),
      t.Null(),
    ]),
  ),
  committee_type: t.Optional(
    t.Union([
      t.String({
        description:
          'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
      }),
      t.Null(),
    ]),
  ),
  committee_type_full: t.Optional(
    t.Union([
      t.String({
        description:
          'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
      }),
      t.Null(),
    ]),
  ),
  contribution_refunds: t.Optional(t.Union([t.Number(), t.Null()])),
  contributions: t.Optional(t.Union([t.Number({ description: 'Contribution' }), t.Null()])),
  contributions_ie_and_party_expenditures_made_percent: t.Optional(t.Number()),
  coverage_end_date: t.Optional(t.Union([t.Date(), t.Null()])),
  coverage_start_date: t.Optional(t.Union([t.Date(), t.Null()])),
  cycle: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description:
      '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
  }),
  disbursements: t.Optional(t.Union([t.Number({ description: 'Disbursements' }), t.Null()])),
  filing_frequency: t.Optional(
    t.Union([
      t.String({
        maxLength: 1,
        description:
          'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
      }),
      t.Null(),
    ]),
  ),
  filing_frequency_full: t.Optional(
    t.Union([
      t.String({
        description:
          'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
      }),
      t.Null(),
    ]),
  ),
  first_f1_date: t.Optional(
    t.Union([
      t.Date({ description: "The day the FEC received the committee's first Form 1" }),
      t.Null(),
    ]),
  ),
  first_file_date: t.Optional(
    t.Union([
      t.Date({
        description:
          "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
      }),
      t.Null(),
    ]),
  ),
  individual_contributions: t.Optional(t.Union([t.Number(), t.Null()])),
  individual_contributions_percent: t.Optional(t.Number()),
  individual_itemized_contributions: t.Optional(
    t.Union([
      t.Number({
        description:
          'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less.',
      }),
      t.Null(),
    ]),
  ),
  individual_unitemized_contributions: t.Optional(
    t.Union([
      t.Number({
        description:
          'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total.',
      }),
      t.Null(),
    ]),
  ),
  last_beginning_image_number: t.Optional(t.String()),
  last_cash_on_hand_end_period: t.Optional(t.Number()),
  last_debts_owed_by_committee: t.Optional(t.Union([t.Number(), t.Null()])),
  last_debts_owed_to_committee: t.Optional(t.Union([t.Number(), t.Null()])),
  last_report_type_full: t.Optional(t.Union([t.String(), t.Null()])),
  last_report_year: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  loan_repayments: t.Optional(t.Union([t.Number(), t.Null()])),
  loan_repayments_candidate_loans: t.Optional(t.Union([t.Number(), t.Null()])),
  loan_repayments_other_loans: t.Optional(t.Union([t.Number(), t.Null()])),
  loans: t.Optional(t.Union([t.Number(), t.Null()])),
  loans_made_by_candidate: t.Optional(t.Union([t.Number(), t.Null()])),
  net_contributions: t.Optional(t.Union([t.Number(), t.Null()])),
  net_operating_expenditures: t.Optional(t.Union([t.Number(), t.Null()])),
  offsets_to_operating_expenditures: t.Optional(t.Union([t.Number(), t.Null()])),
  operating_expenditures: t.Optional(t.Union([t.Number(), t.Null()])),
  operating_expenditures_percent: t.Optional(t.Number()),
  organization_type: t.Optional(
    t.Union([
      t.String({
        maxLength: 1,
        description:
          'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
      }),
      t.Null(),
    ]),
  ),
  organization_type_full: t.Optional(
    t.Union([
      t.String({
        maxLength: 100,
        description:
          'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
      }),
      t.Null(),
    ]),
  ),
  other_disbursements: t.Optional(t.Union([t.Number(), t.Null()])),
  other_political_committee_contributions: t.Optional(t.Union([t.Number(), t.Null()])),
  other_receipts: t.Optional(t.Union([t.Number(), t.Null()])),
  party_and_other_committee_contributions_percent: t.Optional(t.Number()),
  party_full: t.Optional(
    t.Union([
      t.String({ description: 'Party affiliated with a candidate or committee' }),
      t.Null(),
    ]),
  ),
  pdf_url: t.Optional(t.String()),
  political_party_committee_contributions: t.Optional(t.Union([t.Number(), t.Null()])),
  receipts: t.Optional(t.Union([t.Number(), t.Null()])),
  refunded_individual_contributions: t.Optional(t.Union([t.Number(), t.Null()])),
  refunded_other_political_committee_contributions: t.Optional(t.Union([t.Number(), t.Null()])),
  refunded_political_party_committee_contributions: t.Optional(t.Union([t.Number(), t.Null()])),
  report_form: t.Optional(t.String()),
  transaction_coverage_date: t.Optional(t.Date()),
  transfers_from_other_authorized_committee: t.Optional(t.Union([t.Number(), t.Null()])),
  transfers_to_other_authorized_committee: t.Optional(t.Union([t.Number(), t.Null()])),
  treasurer_name: t.Optional(
    t.Union([
      t.String({
        maxLength: 100,
        description:
          "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
      }),
      t.Null(),
    ]),
  ),
})

export const CommitteeTotalsHouseSenatePageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(CommitteeTotalsHouseSenateSchema)),
})

export const CommitteeTotalsIEOnlySchema = t.Object({
  committee_id: t.Optional(
    t.Union([
      t.String({
        description:
          "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
      }),
      t.Null(),
    ]),
  ),
  committee_state: t.Optional(
    t.Union([
      t.String({
        maxLength: 2,
        description: "\nState of the committee's address as filed on the Form 1\n",
      }),
      t.Null(),
    ]),
  ),
  contributions_ie_and_party_expenditures_made_percent: t.Optional(t.Number()),
  coverage_end_date: t.Optional(
    t.Union([t.Date({ description: 'Ending date of the reporting period' }), t.Null()]),
  ),
  coverage_start_date: t.Optional(
    t.Union([t.Date({ description: 'Beginning date of the reporting period' }), t.Null()]),
  ),
  cycle: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
      }),
      t.Null(),
    ]),
  ),
  filing_frequency: t.Optional(
    t.Union([
      t.String({
        maxLength: 1,
        description:
          'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
      }),
      t.Null(),
    ]),
  ),
  filing_frequency_full: t.Optional(
    t.Union([
      t.String({
        description:
          'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
      }),
      t.Null(),
    ]),
  ),
  first_file_date: t.Optional(
    t.Union([
      t.Date({
        description:
          "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
      }),
      t.Null(),
    ]),
  ),
  individual_contributions_percent: t.Optional(t.Number()),
  last_beginning_image_number: t.Optional(t.String()),
  last_cash_on_hand_end_period: t.Optional(t.Number()),
  operating_expenditures_percent: t.Optional(t.Number()),
  party_and_other_committee_contributions_percent: t.Optional(t.Number()),
  pdf_url: t.Optional(t.String()),
  report_form: t.Optional(t.String()),
  total_independent_contributions: t.Optional(t.Union([t.Number(), t.Null()])),
  total_independent_expenditures: t.Optional(t.Union([t.Number(), t.Null()])),
  transaction_coverage_date: t.Optional(t.Date()),
})

export const CommitteeTotalsIEOnlyPageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(CommitteeTotalsIEOnlySchema)),
})

export const CommitteeTotalsPacPartySchema = t.Object({
  all_loans_received: t.Optional(t.Union([t.Number(), t.Null()])),
  allocated_federal_election_levin_share: t.Optional(t.Union([t.Number(), t.Null()])),
  cash_on_hand_beginning_period: t.Optional(t.Union([t.Number(), t.Null()])),
  committee_designation: t.Optional(
    t.Union([
      t.String({
        description:
          'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
      }),
      t.Null(),
    ]),
  ),
  committee_designation_full: t.Optional(
    t.Union([
      t.String({
        description:
          'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
      }),
      t.Null(),
    ]),
  ),
  committee_id: t.Optional(
    t.Union([
      t.String({
        description:
          "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
      }),
      t.Null(),
    ]),
  ),
  committee_name: t.Optional(
    t.Union([
      t.String({
        description:
          'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
      }),
      t.Null(),
    ]),
  ),
  committee_state: t.Optional(
    t.Union([
      t.String({
        maxLength: 2,
        description: "\nState of the committee's address as filed on the Form 1\n",
      }),
      t.Null(),
    ]),
  ),
  committee_type: t.Optional(
    t.Union([
      t.String({
        description:
          'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
      }),
      t.Null(),
    ]),
  ),
  committee_type_full: t.Optional(
    t.Union([
      t.String({
        description:
          'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
      }),
      t.Null(),
    ]),
  ),
  contribution_refunds: t.Optional(t.Union([t.Number(), t.Null()])),
  contributions: t.Optional(t.Union([t.Number({ description: 'Contribution' }), t.Null()])),
  contributions_ie_and_party_expenditures_made_percent: t.Optional(t.Number()),
  convention_exp: t.Optional(t.Union([t.Number(), t.Null()])),
  coordinated_expenditures_by_party_committee: t.Optional(t.Union([t.Number(), t.Null()])),
  coverage_end_date: t.Optional(t.Union([t.Date(), t.Null()])),
  coverage_start_date: t.Optional(t.Union([t.Date(), t.Null()])),
  cycle: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description:
      '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
  }),
  disbursements: t.Optional(t.Union([t.Number({ description: 'Disbursements' }), t.Null()])),
  exp_prior_years_subject_limits: t.Optional(t.Union([t.Number(), t.Null()])),
  exp_subject_limits: t.Optional(t.Union([t.Number(), t.Null()])),
  fed_candidate_committee_contributions: t.Optional(t.Union([t.Number(), t.Null()])),
  fed_candidate_contribution_refunds: t.Optional(t.Union([t.Number(), t.Null()])),
  fed_disbursements: t.Optional(t.Union([t.Number(), t.Null()])),
  fed_election_activity: t.Optional(t.Union([t.Number(), t.Null()])),
  fed_operating_expenditures: t.Optional(t.Union([t.Number(), t.Null()])),
  fed_receipts: t.Optional(t.Union([t.Number(), t.Null()])),
  federal_funds: t.Optional(t.Union([t.Number(), t.Null()])),
  filing_frequency: t.Optional(
    t.Union([
      t.String({
        maxLength: 1,
        description:
          'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
      }),
      t.Null(),
    ]),
  ),
  filing_frequency_full: t.Optional(
    t.Union([
      t.String({
        description:
          'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
      }),
      t.Null(),
    ]),
  ),
  first_f1_date: t.Optional(
    t.Union([
      t.Date({ description: "The day the FEC received the committee's first Form 1" }),
      t.Null(),
    ]),
  ),
  first_file_date: t.Optional(
    t.Union([
      t.Date({
        description:
          "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
      }),
      t.Null(),
    ]),
  ),
  independent_expenditures: t.Optional(t.Union([t.Number(), t.Null()])),
  individual_contributions: t.Optional(t.Union([t.Number(), t.Null()])),
  individual_contributions_percent: t.Optional(t.Number()),
  individual_itemized_contributions: t.Optional(
    t.Union([
      t.Number({
        description:
          'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less.',
      }),
      t.Null(),
    ]),
  ),
  individual_unitemized_contributions: t.Optional(
    t.Union([
      t.Number({
        description:
          'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total.',
      }),
      t.Null(),
    ]),
  ),
  itemized_convention_exp: t.Optional(t.Union([t.Number(), t.Null()])),
  itemized_other_disb: t.Optional(t.Union([t.Number(), t.Null()])),
  itemized_other_income: t.Optional(t.Union([t.Number(), t.Null()])),
  itemized_other_refunds: t.Optional(t.Union([t.Number(), t.Null()])),
  itemized_refunds_relating_convention_exp: t.Optional(t.Union([t.Number(), t.Null()])),
  last_beginning_image_number: t.Optional(t.String()),
  last_cash_on_hand_end_period: t.Optional(t.Number()),
  last_debts_owed_by_committee: t.Optional(t.Union([t.Number(), t.Null()])),
  last_debts_owed_to_committee: t.Optional(t.Union([t.Number(), t.Null()])),
  last_report_type_full: t.Optional(t.Union([t.String(), t.Null()])),
  last_report_year: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  loan_repayments_made: t.Optional(t.Union([t.Number(), t.Null()])),
  loan_repayments_received: t.Optional(t.Union([t.Number(), t.Null()])),
  loans_and_loan_repayments_made: t.Optional(t.Union([t.Number(), t.Null()])),
  loans_and_loan_repayments_received: t.Optional(t.Union([t.Number(), t.Null()])),
  loans_made: t.Optional(t.Union([t.Number(), t.Null()])),
  net_contributions: t.Optional(t.Union([t.Number(), t.Null()])),
  net_operating_expenditures: t.Optional(t.Union([t.Number(), t.Null()])),
  non_allocated_fed_election_activity: t.Optional(t.Union([t.Number(), t.Null()])),
  offsets_to_operating_expenditures: t.Optional(t.Union([t.Number(), t.Null()])),
  operating_expenditures: t.Optional(t.Union([t.Number(), t.Null()])),
  operating_expenditures_percent: t.Optional(t.Number()),
  organization_type: t.Optional(
    t.Union([
      t.String({
        maxLength: 1,
        description:
          'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
      }),
      t.Null(),
    ]),
  ),
  organization_type_full: t.Optional(
    t.Union([
      t.String({
        maxLength: 100,
        description:
          'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
      }),
      t.Null(),
    ]),
  ),
  other_disbursements: t.Optional(t.Union([t.Number(), t.Null()])),
  other_fed_operating_expenditures: t.Optional(t.Union([t.Number(), t.Null()])),
  other_fed_receipts: t.Optional(t.Union([t.Number(), t.Null()])),
  other_political_committee_contributions: t.Optional(t.Union([t.Number(), t.Null()])),
  other_refunds: t.Optional(t.Union([t.Number(), t.Null()])),
  party_and_other_committee_contributions_percent: t.Optional(t.Number()),
  party_full: t.Optional(
    t.Union([
      t.String({ description: 'Party affiliated with a candidate or committee' }),
      t.Null(),
    ]),
  ),
  pdf_url: t.Optional(t.String()),
  political_party_committee_contributions: t.Optional(t.Union([t.Number(), t.Null()])),
  receipts: t.Optional(t.Union([t.Number(), t.Null()])),
  refunded_individual_contributions: t.Optional(t.Union([t.Number(), t.Null()])),
  refunded_other_political_committee_contributions: t.Optional(t.Union([t.Number(), t.Null()])),
  refunded_political_party_committee_contributions: t.Optional(t.Union([t.Number(), t.Null()])),
  refunds_relating_convention_exp: t.Optional(t.Union([t.Number(), t.Null()])),
  report_form: t.Optional(t.String()),
  shared_fed_activity: t.Optional(t.Union([t.Number(), t.Null()])),
  shared_fed_activity_nonfed: t.Optional(t.Union([t.Number(), t.Null()])),
  shared_fed_operating_expenditures: t.Optional(t.Union([t.Number(), t.Null()])),
  shared_nonfed_operating_expenditures: t.Optional(t.Union([t.Number(), t.Null()])),
  sponsor_candidate_ids: t.Optional(
    t.Union([
      t.Array(t.String(), {
        description:
          '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office. This is a filter for Leadership PAC sponsor.\n',
      }),
      t.Null(),
    ]),
  ),
  sponsor_candidate_list: t.Optional(
    t.Array(
      t.Object({
        sponsor_candidate_id: t.Optional(
          t.Union([
            t.String({
              description:
                '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
            }),
            t.Null(),
          ]),
        ),
        sponsor_candidate_name: t.Optional(
          t.Union([
            t.String({ maxLength: 100, description: 'Name of candidate running for office' }),
            t.Null(),
          ]),
        ),
      }),
    ),
  ),
  total_exp_subject_limits: t.Optional(t.Union([t.Number(), t.Null()])),
  total_transfers: t.Optional(t.Union([t.Number(), t.Null()])),
  transaction_coverage_date: t.Optional(t.Date()),
  transfers_from_affiliated_party: t.Optional(t.Union([t.Number(), t.Null()])),
  transfers_from_nonfed_account: t.Optional(t.Union([t.Number(), t.Null()])),
  transfers_from_nonfed_levin: t.Optional(t.Union([t.Number(), t.Null()])),
  transfers_to_affiliated_committee: t.Optional(t.Union([t.Number(), t.Null()])),
  treasurer_name: t.Optional(
    t.Union([
      t.String({
        maxLength: 100,
        description:
          "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
      }),
      t.Null(),
    ]),
  ),
  unitemized_convention_exp: t.Optional(t.Union([t.Number(), t.Null()])),
  unitemized_other_disb: t.Optional(t.Union([t.Number(), t.Null()])),
  unitemized_other_income: t.Optional(t.Union([t.Number(), t.Null()])),
  unitemized_other_refunds: t.Optional(t.Union([t.Number(), t.Null()])),
  unitemized_refunds_relating_convention_exp: t.Optional(t.Union([t.Number(), t.Null()])),
})

export const CommitteeTotalsPacPartyPageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(CommitteeTotalsPacPartySchema)),
})

export const CommitteeTotalsPageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(CommitteeTotalsSchema)),
})

export const CommitteeTotalsPerCycleSchema = t.Object({
  candidate_contribution: t.Optional(t.Union([t.Number(), t.Null()])),
  cash_on_hand_beginning_period: t.Optional(t.Union([t.Number(), t.Null()])),
  committee_designation: t.Optional(
    t.Union([
      t.String({
        description:
          'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
      }),
      t.Null(),
    ]),
  ),
  committee_designation_full: t.Optional(
    t.Union([
      t.String({
        description:
          'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
      }),
      t.Null(),
    ]),
  ),
  committee_id: t.Optional(
    t.Union([
      t.String({
        description:
          "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
      }),
      t.Null(),
    ]),
  ),
  committee_name: t.Optional(
    t.Union([
      t.String({
        description:
          'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
      }),
      t.Null(),
    ]),
  ),
  committee_state: t.Optional(
    t.Union([
      t.String({
        maxLength: 2,
        description: "\nState of the committee's address as filed on the Form 1\n",
      }),
      t.Null(),
    ]),
  ),
  committee_type: t.Optional(
    t.Union([
      t.String({
        description:
          'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
      }),
      t.Null(),
    ]),
  ),
  committee_type_full: t.Optional(
    t.Union([
      t.String({
        description:
          'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
      }),
      t.Null(),
    ]),
  ),
  contribution_refunds: t.Optional(t.Union([t.Number(), t.Null()])),
  contributions: t.Optional(t.Union([t.Number({ description: 'Contribution' }), t.Null()])),
  contributions_ie_and_party_expenditures_made_percent: t.Optional(t.Number()),
  coverage_end_date: t.Optional(t.Union([t.Date(), t.Null()])),
  coverage_start_date: t.Optional(t.Union([t.Date(), t.Null()])),
  cycle: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description:
      '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
  }),
  disbursements: t.Optional(t.Union([t.Number({ description: 'Disbursements' }), t.Null()])),
  exempt_legal_accounting_disbursement: t.Optional(t.Union([t.Number(), t.Null()])),
  federal_funds: t.Optional(t.Union([t.Number(), t.Null()])),
  filing_frequency: t.Optional(
    t.Union([
      t.String({
        maxLength: 1,
        description:
          'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
      }),
      t.Null(),
    ]),
  ),
  filing_frequency_full: t.Optional(
    t.Union([
      t.String({
        description:
          'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
      }),
      t.Null(),
    ]),
  ),
  first_f1_date: t.Optional(
    t.Union([
      t.Date({ description: "The day the FEC received the committee's first Form 1" }),
      t.Null(),
    ]),
  ),
  first_file_date: t.Optional(
    t.Union([
      t.Date({
        description:
          "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
      }),
      t.Null(),
    ]),
  ),
  fundraising_disbursements: t.Optional(t.Union([t.Number(), t.Null()])),
  individual_contributions: t.Optional(t.Union([t.Number(), t.Null()])),
  individual_contributions_percent: t.Optional(t.Number()),
  individual_itemized_contributions: t.Optional(
    t.Union([
      t.Number({
        description:
          'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less.',
      }),
      t.Null(),
    ]),
  ),
  individual_unitemized_contributions: t.Optional(
    t.Union([
      t.Number({
        description:
          'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total.',
      }),
      t.Null(),
    ]),
  ),
  last_beginning_image_number: t.Optional(t.String()),
  last_cash_on_hand_end_period: t.Optional(t.Number()),
  last_debts_owed_by_committee: t.Optional(t.Union([t.Number(), t.Null()])),
  last_debts_owed_to_committee: t.Optional(t.Union([t.Number(), t.Null()])),
  last_report_type_full: t.Optional(t.Union([t.String(), t.Null()])),
  last_report_year: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  loan_repayments_made: t.Optional(t.Union([t.Number(), t.Null()])),
  loans_received: t.Optional(t.Union([t.Number(), t.Null()])),
  loans_received_from_candidate: t.Optional(t.Union([t.Number(), t.Null()])),
  net_contributions: t.Optional(t.Union([t.Number(), t.Null()])),
  net_operating_expenditures: t.Optional(t.Union([t.Number(), t.Null()])),
  offsets_to_fundraising_expenditures: t.Optional(t.Union([t.Number(), t.Null()])),
  offsets_to_legal_accounting: t.Optional(t.Union([t.Number(), t.Null()])),
  offsets_to_operating_expenditures: t.Optional(t.Union([t.Number(), t.Null()])),
  operating_expenditures: t.Optional(t.Union([t.Number(), t.Null()])),
  operating_expenditures_percent: t.Optional(t.Number()),
  organization_type: t.Optional(
    t.Union([
      t.String({
        maxLength: 1,
        description:
          'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
      }),
      t.Null(),
    ]),
  ),
  organization_type_full: t.Optional(
    t.Union([
      t.String({
        maxLength: 100,
        description:
          'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
      }),
      t.Null(),
    ]),
  ),
  other_disbursements: t.Optional(t.Union([t.Number(), t.Null()])),
  other_loans_received: t.Optional(t.Union([t.Number(), t.Null()])),
  other_political_committee_contributions: t.Optional(t.Union([t.Number(), t.Null()])),
  other_receipts: t.Optional(t.Union([t.Number(), t.Null()])),
  party_and_other_committee_contributions_percent: t.Optional(t.Number()),
  party_full: t.Optional(
    t.Union([
      t.String({ description: 'Party affiliated with a candidate or committee' }),
      t.Null(),
    ]),
  ),
  pdf_url: t.Optional(t.String()),
  political_party_committee_contributions: t.Optional(t.Union([t.Number(), t.Null()])),
  receipts: t.Optional(t.Union([t.Number(), t.Null()])),
  refunded_individual_contributions: t.Optional(t.Union([t.Number(), t.Null()])),
  refunded_other_political_committee_contributions: t.Optional(t.Union([t.Number(), t.Null()])),
  refunded_political_party_committee_contributions: t.Optional(t.Union([t.Number(), t.Null()])),
  repayments_loans_made_by_candidate: t.Optional(t.Union([t.Number(), t.Null()])),
  repayments_other_loans: t.Optional(t.Union([t.Number(), t.Null()])),
  report_form: t.Optional(t.String()),
  total_offsets_to_operating_expenditures: t.Optional(t.Union([t.Number(), t.Null()])),
  transaction_coverage_date: t.Optional(t.Date()),
  transfers_from_affiliated_committee: t.Optional(t.Union([t.Number(), t.Null()])),
  transfers_to_other_authorized_committee: t.Optional(t.Union([t.Number(), t.Null()])),
  treasurer_name: t.Optional(
    t.Union([
      t.String({
        maxLength: 100,
        description:
          "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
      }),
      t.Null(),
    ]),
  ),
})

export const CommitteeTotalsPerCyclePageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(CommitteeTotalsPerCycleSchema)),
})

export const CommunicationCostSchema = t.Object({
  action_code: t.Optional(t.Union([t.String(), t.Null()])),
  action_code_full: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_first_name: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_id: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_last_name: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_middle_name: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_name: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_office: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_office_district: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_office_full: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_office_state: t.Optional(t.Union([t.String(), t.Null()])),
  committee_id: t.Optional(t.Union([t.String(), t.Null()])),
  committee_name: t.Optional(t.Union([t.String(), t.Null()])),
  communication_class: t.Optional(t.Union([t.String(), t.Null()])),
  communication_type: t.Optional(t.Union([t.String(), t.Null()])),
  communication_type_full: t.Optional(t.Union([t.String(), t.Null()])),
  cycle: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  file_number: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  form_type_code: t.Optional(t.Union([t.String(), t.Null()])),
  image_number: t.Optional(t.Union([t.String(), t.Null()])),
  original_sub_id: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  pdf_url: t.Optional(t.Union([t.String(), t.Null()])),
  primary_general_indicator: t.Optional(t.Union([t.String(), t.Null()])),
  primary_general_indicator_description: t.Optional(t.Union([t.String(), t.Null()])),
  purpose: t.Optional(t.Union([t.String(), t.Null()])),
  report_type: t.Optional(t.Union([t.String(), t.Null()])),
  report_year: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  schedule_type: t.Optional(t.Union([t.String(), t.Null()])),
  schedule_type_full: t.Optional(t.Union([t.String(), t.Null()])),
  state_full: t.Optional(t.Union([t.String(), t.Null()])),
  sub_id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  support_oppose_indicator: t.Optional(t.Union([t.String(), t.Null()])),
  tran_id: t.Optional(t.Union([t.String(), t.Null()])),
  transaction_amount: t.Optional(t.Union([t.Number(), t.Null()])),
  transaction_date: t.Optional(t.Union([t.Date(), t.Null()])),
  transaction_type: t.Optional(t.Union([t.String(), t.Null()])),
})

export const CommunicationCostByCandidateSchema = t.Object({
  candidate: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_id: t.Optional(t.String()),
  candidate_name: t.Optional(t.String()),
  committee: t.Optional(t.Union([t.String(), t.Null()])),
  committee_id: t.Optional(t.String()),
  committee_name: t.Optional(t.String()),
  count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  cycle: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  support_oppose_indicator: t.String({
    description:
      'Explains if the money was spent in order to support or oppose a candidate or candidates. (Coded S or O for support or oppose.) This indicator applies to independent expenditures and communication costs.',
  }),
  total: t.Optional(t.Number()),
})

export const CommunicationCostByCandidatePageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(CommunicationCostByCandidateSchema)),
})

export const CommunicationCostPageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(CommunicationCostSchema)),
})

export const ECTotalsByCandidateSchema = t.Object({
  candidate_id: t.Optional(t.String()),
  cycle: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  total: t.Optional(t.Number()),
})

export const ECTotalsByCandidatePageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(ECTotalsByCandidateSchema)),
})

export const EFilingsSchema = t.Object({
  amended_by: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  amendment_chain: t.Optional(
    t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ),
  amendment_number: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: '\nNumber of times the report has been amended.\n',
      }),
      t.Null(),
    ]),
  ),
  amends_file: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '\nFor amendments, this file_number is the file_number of the previous report that is being amended. Refer to the amended_by for the most recent version of the report.\n',
      }),
      t.Null(),
    ]),
  ),
  beginning_image_number: t.Optional(t.String()),
  committee_id: t.Optional(
    t.Union([
      t.String({
        description:
          "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
      }),
      t.Null(),
    ]),
  ),
  committee_name: t.Optional(
    t.Union([
      t.String({
        description:
          'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
      }),
      t.Null(),
    ]),
  ),
  coverage_end_date: t.Optional(
    t.Union([t.Date({ description: 'Ending date of the reporting period' }), t.Null()]),
  ),
  coverage_start_date: t.Optional(
    t.Union([t.Date({ description: 'Beginning date of the reporting period' }), t.Null()]),
  ),
  csv_url: t.Optional(t.String()),
  document_description: t.Optional(t.String()),
  ending_image_number: t.Optional(t.String()),
  fec_file_id: t.Optional(t.String()),
  fec_url: t.Optional(t.String()),
  file_number: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Filing ID number',
    }),
  ),
  filed_date: t.Optional(
    t.Union([
      t.Date({ description: 'Timestamp of electronic or paper record that FEC received' }),
      t.Null(),
    ]),
  ),
  form_type: t.Optional(
    t.Union([
      t.String({
        description:
          'The form where the underlying data comes from, for example, Form 1 would appear as F1:\n    - F1   Statement of Organization\n    - F1M  Notification of Multicandidate Status\n    - F2   Statement of Candidacy\n    - F3   Report of Receipts and Disbursements for an Authorized Committee\n    - F3P  Report of Receipts and Disbursements by an Authorized Committee of a Candidate for     The Office of President or Vice President\n    - F3L  Report of Contributions Bundled by Lobbyists/Registrants and Lobbyist/Registrant PACs\n    - F3X  Report of Receipts and Disbursements for other than an Authorized Committee\n    - F4   Report of Receipts and Disbursements for a Committee or Organization Supporting a Nomination Convention\n    - F5   Report of Independent Expenditures Made and Contributions Received\n    - F6   48 Hour Notice of Contributions/Loans Received\n    - F7   Report of Communication Costs by Corporations and Membership Organizations\n    - F8   Debt Settlement Plan\n    - F9   24 Hour Notice of Disbursements for Electioneering Communications\n    - F13  Report of Donations Accepted for Inaugural Committee\n    - F99  Miscellaneous Text\n    - FRQ  Request for Additional Information\n',
      }),
      t.Null(),
    ]),
  ),
  html_url: t.Optional(t.String()),
  is_amended: t.Optional(t.Boolean()),
  load_timestamp: t.Optional(
    t.Union([
      t.Date({
        description:
          'Date the information was loaded into the FEC systems. This can be affected by reseting systems and other factors, refer to receipt_date for the day that the FEC received the paper or electronic document. Keep in mind that paper filings take more time to process and there can be a lag between load_date and receipt_date. This field can be helpful to identify paper records that have been processed recently.',
      }),
      t.Null(),
    ]),
  ),
  most_recent: t.Optional(t.Boolean()),
  most_recent_filing: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  pdf_url: t.Optional(t.String()),
  receipt_date: t.Optional(
    t.Union([
      t.Date({ description: 'Date the FEC received the electronic or paper record' }),
      t.Null(),
    ]),
  ),
})

export const EFilingsPageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(EFilingsSchema)),
})

export const EfilingsAmendmentsSchema = t.Object({
  amendment_chain: t.Optional(
    t.Union([
      t.Array(t.Number(), {
        description:
          '\nThe first value in the chain is the original filing.  The ordering in the chain reflects the order the\namendments were filed up to the amendment being inspected.\n',
      }),
      t.Null(),
    ]),
  ),
  depth: t.Optional(t.Union([t.Number(), t.Null()])),
  file_number: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Filing ID number',
    }),
  ),
  last: t.Optional(t.Union([t.Number(), t.Null()])),
  longest_chain: t.Optional(t.Union([t.Array(t.Number()), t.Null()])),
  most_recent_filing: t.Optional(t.Union([t.Number(), t.Null()])),
  previous_file_number: t.Optional(
    t.Union([t.Number({ description: '\nPrevious filing ID number\n' }), t.Null()]),
  ),
})

export const EfilingsAmendmentsPageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(EfilingsAmendmentsSchema)),
})

export const ElectionSchema = t.Object({
  candidate_election_year: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  candidate_id: t.Optional(t.String()),
  candidate_name: t.Optional(t.String()),
  candidate_pcc_id: t.Optional(t.String()),
  candidate_pcc_name: t.Optional(t.String()),
  cash_on_hand_end_period: t.Optional(t.Number()),
  committee_ids: t.Optional(t.Array(t.String())),
  coverage_end_date: t.Optional(t.Date()),
  incumbent_challenge_full: t.Optional(t.String()),
  party_full: t.Optional(t.String()),
  total_disbursements: t.Optional(t.Number()),
  total_receipts: t.Optional(t.Number()),
})

export const ElectionDateSchema = t.Object({
  active_election: t.Optional(t.Boolean()),
  create_date: t.Optional(
    t.Union([t.Date({ description: 'Date the record was created' }), t.Null()]),
  ),
  election_date: t.Optional(t.Union([t.Date({ description: 'Date of election' }), t.Null()])),
  election_district: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
      }),
      t.Null(),
    ]),
  ),
  election_notes: t.Optional(t.Union([t.String(), t.Null()])),
  election_party: t.Optional(
    t.Union([
      t.String({
        description:
          'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
      }),
      t.Null(),
    ]),
  ),
  election_state: t.Optional(
    t.Union([
      t.String({ description: 'US state or territory where a candidate runs for office' }),
      t.Null(),
    ]),
  ),
  election_type_full: t.Optional(t.String()),
  election_type_id: t.Optional(
    t.Union([
      t.String({
        description: 'Election type \nConvention, Primary,\nGeneral, Special,\nRunoff etc.\n',
      }),
      t.Null(),
    ]),
  ),
  election_year: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Year of election',
      }),
      t.Null(),
    ]),
  ),
  office_sought: t.Optional(
    t.Union([t.String({ description: 'Federal office candidate runs for: H, S or P' }), t.Null()]),
  ),
  primary_general_date: t.Optional(t.Union([t.Date(), t.Null()])),
  update_date: t.Optional(
    t.Union([t.Date({ description: 'Date the record was updated' }), t.Null()]),
  ),
})

export const ElectionDatePageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(ElectionDateSchema)),
})

export const ElectionPageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(ElectionSchema)),
})

export const ElectionSearchSchema = t.Object({
  candidate_status: t.Optional(t.String()),
  cycle: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  district: t.Optional(t.String()),
  incumbent_id: t.Optional(t.String()),
  incumbent_name: t.Optional(t.String()),
  office: t.Optional(t.String()),
  state: t.Optional(t.String()),
})

export const ElectionSearchPageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(ElectionSearchSchema)),
})

export const ElectionSummarySchema = t.Object({
  count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disbursements: t.Optional(t.Number()),
  independent_expenditures: t.Optional(t.Number()),
  receipts: t.Optional(t.Number()),
})

export const ElectioneeringSchema = t.Object({
  amendment_indicator: t.Optional(t.Union([t.String(), t.Null()])),
  beginning_image_number: t.Optional(t.Union([t.String(), t.Null()])),
  calculated_candidate_share: t.Optional(
    t.Union([
      t.Number({
        description:
          '\n"If an electioneering cost targets several candidates, the total cost is\ndivided by the number of candidates. If it only mentions one candidate\nthe full cost of the communication is listed."\n',
      }),
      t.Null(),
    ]),
  ),
  candidate_district: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_id: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_name: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_office: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_state: t.Optional(t.Union([t.String(), t.Null()])),
  committee_id: t.Optional(t.Union([t.String(), t.Null()])),
  committee_name: t.Optional(t.Union([t.String(), t.Null()])),
  communication_date: t.Optional(
    t.Union([
      t.Date({
        description:
          '\nIt is the airing, broadcast, cablecast or other dissemination of the communication.\n',
      }),
      t.Null(),
    ]),
  ),
  disbursement_amount: t.Optional(t.Union([t.Number(), t.Null()])),
  disbursement_date: t.Optional(
    t.Union([
      t.Date({
        description:
          '\nDisbursement date includes actual disbursements and execution of contracts creating\nan obligation to make disbursements (SB date of disbursement).\n',
      }),
      t.Null(),
    ]),
  ),
  election_type: t.Optional(t.String()),
  file_number: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  link_id: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  number_of_candidates: t.Optional(t.Union([t.Number(), t.Null()])),
  payee_name: t.Optional(
    t.Union([
      t.String({ description: '\nName of the entity that received the payment.\n' }),
      t.Null(),
    ]),
  ),
  payee_state: t.Optional(t.Union([t.String(), t.Null()])),
  pdf_url: t.Optional(t.Union([t.String(), t.Null()])),
  public_distribution_date: t.Optional(
    t.Union([
      t.Date({
        description:
          '\nThe pubic distribution date is the date that triggers disclosure of the\nelectioneering communication (date reported on page 1 of Form 9).\n',
      }),
      t.Null(),
    ]),
  ),
  purpose_description: t.Optional(t.Union([t.String(), t.Null()])),
  receipt_date: t.Optional(t.Union([t.Date(), t.Null()])),
  report_year: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  sb_image_num: t.Optional(t.Union([t.String(), t.Null()])),
  sb_link_id: t.Optional(t.Union([t.String(), t.Null()])),
  sub_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: '\nThe identifier for each electioneering record.\n',
      }),
      t.Null(),
    ]),
  ),
})

export const ElectioneeringByCandidateSchema = t.Object({
  candidate: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_id: t.Optional(t.String()),
  candidate_name: t.Optional(t.String()),
  committee: t.Optional(t.Union([t.String(), t.Null()])),
  committee_id: t.Optional(t.String()),
  committee_name: t.Optional(t.String()),
  count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  cycle: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  total: t.Optional(t.Number()),
})

export const ElectioneeringByCandidatePageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(ElectioneeringByCandidateSchema)),
})

export const SeekInfoSchema = t.Object({
  count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  last_indexes: t.Optional(t.String()),
  pages: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const ElectioneeringPageSchema = t.Object({
  pagination: t.Optional(SeekInfoSchema),
  results: t.Optional(t.Array(ElectioneeringSchema)),
})

export const ElectionsListSchema = t.Object({
  cycle: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  district: t.Optional(
    t.Union([
      t.String({
        description:
          'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
      }),
      t.Null(),
    ]),
  ),
  office: t.Optional(
    t.Union([t.String({ description: 'Federal office candidate runs for: H, S or P' }), t.Null()]),
  ),
  state: t.Optional(t.Union([t.String({ description: 'US state or territory' }), t.Null()])),
})

export const ElectionsListPageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(ElectionsListSchema)),
})

export const EntityReceiptDisbursementTotalsSchema = t.Object({
  cumulative_candidate_disbursements: t.Optional(
    t.Union([
      t.Number({
        format: 'float',
        description:
          'Cumulative candidate disbursements in a two year period, adjusted to avoid double counting.',
      }),
      t.Null(),
    ]),
  ),
  cumulative_candidate_receipts: t.Optional(
    t.Union([
      t.Number({
        format: 'float',
        description:
          'Cumulative candidate receipts in a two year period, adjusted to avoid double counting.',
      }),
      t.Null(),
    ]),
  ),
  cumulative_pac_disbursements: t.Optional(
    t.Union([
      t.Number({
        format: 'float',
        description:
          'Cumulative PAC disbursements in a two year period, adjusted to avoid double counting.',
      }),
      t.Null(),
    ]),
  ),
  cumulative_pac_receipts: t.Optional(
    t.Union([
      t.Number({
        format: 'float',
        description:
          'Cumulative PAC recipts in a two year period, adjusted to avoid double counting.',
      }),
      t.Null(),
    ]),
  ),
  cumulative_party_disbursements: t.Optional(
    t.Union([
      t.Number({
        format: 'float',
        description:
          'Cumulative party disbursements in a two year period, adjusted to avoid double counting.',
      }),
      t.Null(),
    ]),
  ),
  cumulative_party_receipts: t.Optional(
    t.Union([
      t.Number({
        format: 'float',
        description:
          'Cumulative party receipts in a two year period, adjusted to avoid double counting.',
      }),
      t.Null(),
    ]),
  ),
  cycle: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
      }),
      t.Null(),
    ]),
  ),
  end_date: t.Optional(t.Date()),
})

export const EntityReceiptDisbursementTotalsPageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(EntityReceiptDisbursementTotalsSchema)),
})

export const FilingsSchema = t.Object({
  additional_bank_names: t.Optional(
    t.Union([
      t.Array(t.String(), {
        description:
          '\nAdditional banks or depositories in which the committee deposits funds, holds accounts, rents safety deposit boxes or maintains funds.\n',
      }),
      t.Null(),
    ]),
  ),
  amendment_chain: t.Optional(
    t.Union([
      t.Array(t.Number(), {
        description:
          '\nThe first value in the chain is the original filing.  The ordering in the chain reflects the order the\namendments were filed up to the amendment being inspected.\n',
      }),
      t.Null(),
    ]),
  ),
  amendment_indicator: t.Optional(
    t.Union([
      t.String({
        description:
          '\nThe first value in the chain is the original filing.  The ordering in the chain reflects the order the\namendments were filed up to the amendment being inspected.\n',
      }),
      t.Null(),
    ]),
  ),
  amendment_version: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: '\nAmendment version\n',
      }),
      t.Null(),
    ]),
  ),
  bank_depository_city: t.Optional(
    t.Union([
      t.String({ description: '\nCity of bank or depository as reported on the Form 1\n' }),
      t.Null(),
    ]),
  ),
  bank_depository_name: t.Optional(
    t.Union([
      t.String({
        description:
          '\nPrimary bank or depository in which the committee deposits funds, holds accounts, rents safety deposit boxes or maintains funds.\n',
      }),
      t.Null(),
    ]),
  ),
  bank_depository_state: t.Optional(
    t.Union([
      t.String({ description: '\nState of bank or depository as reported on the Form 1\n' }),
      t.Null(),
    ]),
  ),
  bank_depository_street_1: t.Optional(
    t.Union([
      t.String({ description: '\nStreet of bank or depository as reported on their Form 1.\n' }),
      t.Null(),
    ]),
  ),
  bank_depository_street_2: t.Optional(
    t.Union([
      t.String({
        description:
          '\nSecond line of the street of bank or depository as reported on the Form 1\n',
      }),
      t.Null(),
    ]),
  ),
  bank_depository_zip: t.Optional(
    t.Union([
      t.String({ description: '\nZip code of bank or depository as reported on the Form 1\n' }),
      t.Null(),
    ]),
  ),
  beginning_image_number: t.Optional(t.String()),
  candidate_id: t.Optional(
    t.Union([
      t.String({
        description:
          '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
      }),
      t.Null(),
    ]),
  ),
  candidate_name: t.Optional(
    t.Union([t.String({ description: 'Name of candidate running for office' }), t.Null()]),
  ),
  cash_on_hand_beginning_period: t.Optional(
    t.Union([
      t.Number({ description: 'Balance for the committee at the start of the two-year period' }),
      t.Null(),
    ]),
  ),
  cash_on_hand_end_period: t.Optional(
    t.Union([t.Number({ description: 'Ending cash balance on the most recent filing' }), t.Null()]),
  ),
  committee_id: t.Optional(
    t.Union([
      t.String({
        description:
          "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
      }),
      t.Null(),
    ]),
  ),
  committee_name: t.Optional(
    t.Union([
      t.String({
        description:
          'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
      }),
      t.Null(),
    ]),
  ),
  committee_type: t.Optional(
    t.Union([
      t.String({
        description:
          'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
      }),
      t.Null(),
    ]),
  ),
  coverage_end_date: t.Optional(
    t.Union([t.Date({ description: 'Ending date of the reporting period' }), t.Null()]),
  ),
  coverage_start_date: t.Optional(
    t.Union([t.Date({ description: 'Beginning date of the reporting period' }), t.Null()]),
  ),
  csv_url: t.Optional(t.String()),
  cycle: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
      }),
      t.Null(),
    ]),
  ),
  debts_owed_by_committee: t.Optional(
    t.Union([t.Number({ description: 'Debts owed by the committee' }), t.Null()]),
  ),
  debts_owed_to_committee: t.Optional(
    t.Union([t.Number({ description: 'Debts owed to the committee' }), t.Null()]),
  ),
  document_description: t.Optional(t.String()),
  document_type: t.Optional(
    t.Union([
      t.String({
        description:
          '\nThe type of document for documents other than reports:\n    - 2 24 Hour Contribution Notice\n    - 4 48 Hour Contribution Notice\n    - A Debt Settlement Statement\n    - B Acknowledgment of Receipt of Debt Settlement Statement\n    - C RFAI: Debt Settlement First Notice\n    - D Commission Debt Settlement Review\n    - E Commission Response TO Debt Settlement Request\n    - F Administrative Termination\n    - G Debt Settlement Plan Amendment\n    - H Disavowal Notice\n    - I Disavowal Response\n    - J Conduit Report\n    - K Termination Approval\n    - L Repeat Non-Filer Notice\n    - M Filing Frequency Change Notice\n    - N Paper Amendment to Electronic Report\n    - O Acknowledgment of Filing Frequency Change\n    - S RFAI: Debt Settlement Second\n    - T Miscellaneous Report TO FEC\n    - V Repeat Violation Notice (441A OR 441B)\n    - P Notice of Paper Filing\n    - R F3L Filing Frequency Change Notice\n    - Q Acknowledgment of F3L Filing Frequency Change\n    - U Unregistered Committee Notice\n',
      }),
      t.Null(),
    ]),
  ),
  document_type_full: t.Optional(
    t.Union([
      t.String({
        description:
          '\nThe type of document for documents other than reports:\n    - 2 24 Hour Contribution Notice\n    - 4 48 Hour Contribution Notice\n    - A Debt Settlement Statement\n    - B Acknowledgment of Receipt of Debt Settlement Statement\n    - C RFAI: Debt Settlement First Notice\n    - D Commission Debt Settlement Review\n    - E Commission Response TO Debt Settlement Request\n    - F Administrative Termination\n    - G Debt Settlement Plan Amendment\n    - H Disavowal Notice\n    - I Disavowal Response\n    - J Conduit Report\n    - K Termination Approval\n    - L Repeat Non-Filer Notice\n    - M Filing Frequency Change Notice\n    - N Paper Amendment to Electronic Report\n    - O Acknowledgment of Filing Frequency Change\n    - S RFAI: Debt Settlement Second\n    - T Miscellaneous Report TO FEC\n    - V Repeat Violation Notice (441A OR 441B)\n    - P Notice of Paper Filing\n    - R F3L Filing Frequency Change Notice\n    - Q Acknowledgment of F3L Filing Frequency Change\n    - U Unregistered Committee Notice\n',
      }),
      t.Null(),
    ]),
  ),
  election_year: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Year of election',
      }),
      t.Null(),
    ]),
  ),
  ending_image_number: t.Optional(t.String()),
  fec_file_id: t.Optional(t.String()),
  fec_url: t.Optional(t.String()),
  file_number: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Filing ID number',
      }),
      t.Null(),
    ]),
  ),
  form_category: t.Optional(
    t.Union([
      t.String({
        description:
          '\nThe forms filed are categorized based on the nature of the filing:\n    - REPORT F3, F3X, F3P, F3L, F4, F5, F7, F13\n    - NOTICE F5, F24, F6, F9, F10, F11\n    - STATEMENT F1, F2\n    - OTHER F1M, F8, F99, F12, FRQ\n',
      }),
      t.Null(),
    ]),
  ),
  form_type: t.Optional(
    t.Union([
      t.String({
        description:
          'The form where the underlying data comes from, for example, Form 1 would appear as F1:\n    - F1   Statement of Organization\n    - F1M  Notification of Multicandidate Status\n    - F2   Statement of Candidacy\n    - F3   Report of Receipts and Disbursements for an Authorized Committee\n    - F3P  Report of Receipts and Disbursements by an Authorized Committee of a Candidate for     The Office of President or Vice President\n    - F3L  Report of Contributions Bundled by Lobbyists/Registrants and Lobbyist/Registrant PACs\n    - F3X  Report of Receipts and Disbursements for other than an Authorized Committee\n    - F4   Report of Receipts and Disbursements for a Committee or Organization Supporting a Nomination Convention\n    - F5   Report of Independent Expenditures Made and Contributions Received\n    - F6   48 Hour Notice of Contributions/Loans Received\n    - F7   Report of Communication Costs by Corporations and Membership Organizations\n    - F8   Debt Settlement Plan\n    - F9   24 Hour Notice of Disbursements for Electioneering Communications\n    - F13  Report of Donations Accepted for Inaugural Committee\n    - F99  Miscellaneous Text\n    - FRQ  Request for Additional Information\n',
      }),
      t.Null(),
    ]),
  ),
  house_personal_funds: t.Optional(
    t.Union([t.Number({ description: 'House personal funds' }), t.Null()]),
  ),
  html_url: t.Optional(
    t.Union([t.String({ description: '\nHTML link to the filing.\n' }), t.Null()]),
  ),
  is_amended: t.Optional(
    t.Union([
      t.Boolean({
        description:
          '\nFalse indicates that a report is the most recent. True indicates that the report has been superseded by an amendment.\n',
      }),
      t.Null(),
    ]),
  ),
  means_filed: t.Optional(
    t.Union([
      t.String({
        description: 'The method used to file with the FEC, either electronic or on paper.',
      }),
      t.Null(),
    ]),
  ),
  most_recent: t.Optional(
    t.Union([
      t.Boolean({
        description: '\nReport is either new or is the most-recently filed amendment\n',
      }),
      t.Null(),
    ]),
  ),
  most_recent_file_number: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  net_donations: t.Optional(t.Union([t.Number({ description: 'Net donations' }), t.Null()])),
  office: t.Optional(
    t.Union([t.String({ description: 'Federal office candidate runs for: H, S or P' }), t.Null()]),
  ),
  opposition_personal_funds: t.Optional(
    t.Union([t.Number({ description: 'Opposition personal funds' }), t.Null()]),
  ),
  pages: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: '\nNumber of pages in the document\n',
      }),
      t.Null(),
    ]),
  ),
  party: t.Optional(
    t.Union([
      t.String({
        description:
          'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
      }),
      t.Null(),
    ]),
  ),
  pdf_url: t.Optional(t.Union([t.String({ description: '\npdf link to the filing\n' }), t.Null()])),
  previous_file_number: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: '\nPrevious filing ID number\n',
      }),
      t.Null(),
    ]),
  ),
  primary_general_indicator: t.Optional(
    t.Union([t.String({ description: '\nPrimary general indicator\n' }), t.Null()]),
  ),
  receipt_date: t.Optional(
    t.Union([
      t.Date({ description: 'Date the FEC received the electronic or paper record' }),
      t.Null(),
    ]),
  ),
  report_type: t.Optional(
    t.Union([
      t.String({
        description:
          'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
      }),
      t.Null(),
    ]),
  ),
  report_type_full: t.Optional(t.String()),
  report_year: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
      }),
      t.Null(),
    ]),
  ),
  request_type: t.Optional(
    t.Union([
      t.String({
        description:
          'Requests for additional information (RFAIs) sent to filers. The request type is based on the type of document filed:\n    - 1 Statement of Organization\n    - 2 Report of Receipts and Expenditures (Form 3 and 3X)\n    - 3 Second Notice - Reports\n    - 4 Request for Additional Information\n    - 5 Informational - Reports\n    - 6 Second Notice - Statement of Organization\n    - 7 Failure to File\n    - 8 From Public Disclosure\n    - 9 From Multi Candidate Status\n',
      }),
      t.Null(),
    ]),
  ),
  senate_personal_funds: t.Optional(
    t.Union([t.Number({ description: 'Senate personal funds' }), t.Null()]),
  ),
  state: t.Optional(
    t.Union([
      t.String({ description: 'US state or territory where a candidate runs for office' }),
      t.Null(),
    ]),
  ),
  sub_id: t.Optional(t.String()),
  total_communication_cost: t.Optional(
    t.Union([t.Number({ description: 'Total communications cost' }), t.Null()]),
  ),
  total_disbursements: t.Optional(
    t.Union([t.Number({ description: 'Total disbursements' }), t.Null()]),
  ),
  total_independent_expenditures: t.Optional(
    t.Union([t.Number({ description: 'Total independent expenditures' }), t.Null()]),
  ),
  total_individual_contributions: t.Optional(
    t.Union([t.Number({ description: 'Total individual contributions' }), t.Null()]),
  ),
  total_receipts: t.Optional(t.Union([t.Number({ description: 'Total receipts' }), t.Null()])),
  treasurer_name: t.Optional(
    t.Union([
      t.String({
        description:
          "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
      }),
      t.Null(),
    ]),
  ),
  update_date: t.Optional(
    t.Union([t.Date({ description: 'Date the record was updated' }), t.Null()]),
  ),
})

export const FilingsPageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(FilingsSchema)),
})

export const IETotalsByCandidateSchema = t.Object({
  candidate_id: t.Optional(t.String()),
  cycle: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  support_oppose_indicator: t.Optional(t.String()),
  total: t.Optional(t.Number()),
})

export const IETotalsByCandidatePageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(IETotalsByCandidateSchema)),
})

export const OperationsLogSchema = t.Object({
  amendment_indicator: t.Optional(
    t.Union([
      t.String({
        description:
          'Amendent types:\n    -N   new\n    -A   amendment\n    -T   terminated\n    -C   consolidated\n    -M   multi-candidate\n    -S   secondary\n\nNULL might be new or amendment. If amendment indicator is null and the filings is the first or first in a chain treat it as if it was a new. If it is not the first or first in a chain then treat the filing as an amendment.\n',
      }),
      t.Null(),
    ]),
  ),
  beginning_image_number: t.Optional(
    t.Union([
      t.String({
        description:
          '\nUnique identifier for the electronic or paper report. This number is used to construct\nPDF URLs to the original document.\n',
      }),
      t.Null(),
    ]),
  ),
  candidate_committee_id: t.Optional(
    t.Union([
      t.String({ description: '\nA unique identifier of the registered filer.\n' }),
      t.Null(),
    ]),
  ),
  coverage_end_date: t.Optional(
    t.Union([t.Date({ description: 'Ending date of the reporting period' }), t.Null()]),
  ),
  coverage_start_date: t.Optional(
    t.Union([t.Date({ description: 'Beginning date of the reporting period' }), t.Null()]),
  ),
  ending_image_number: t.Optional(
    t.Union([
      t.String({
        description:
          'Image number is an unique identifier for each page the electronic or paper report. The last image number corresponds to the image number for the last page of the document.',
      }),
      t.Null(),
    ]),
  ),
  form_type: t.Optional(
    t.Union([
      t.String({
        description:
          'The form where the underlying data comes from, for example, Form 1 would appear as F1:\n    - F1   Statement of Organization\n    - F1M  Notification of Multicandidate Status\n    - F2   Statement of Candidacy\n    - F3   Report of Receipts and Disbursements for an Authorized Committee\n    - F3P  Report of Receipts and Disbursements by an Authorized Committee of a Candidate for     The Office of President or Vice President\n    - F3L  Report of Contributions Bundled by Lobbyists/Registrants and Lobbyist/Registrant PACs\n    - F3X  Report of Receipts and Disbursements for other than an Authorized Committee\n    - F4   Report of Receipts and Disbursements for a Committee or Organization Supporting a Nomination Convention\n    - F5   Report of Independent Expenditures Made and Contributions Received\n    - F6   48 Hour Notice of Contributions/Loans Received\n    - F7   Report of Communication Costs by Corporations and Membership Organizations\n    - F8   Debt Settlement Plan\n    - F9   24 Hour Notice of Disbursements for Electioneering Communications\n    - F13  Report of Donations Accepted for Inaugural Committee\n    - F99  Miscellaneous Text\n    - FRQ  Request for Additional Information\n',
      }),
      t.Null(),
    ]),
  ),
  receipt_date: t.Optional(
    t.Union([
      t.Date({ description: 'Date the FEC received the electronic or paper record' }),
      t.Null(),
    ]),
  ),
  report_type: t.Optional(
    t.Union([
      t.String({
        description:
          'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
      }),
      t.Null(),
    ]),
  ),
  report_year: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
      }),
      t.Null(),
    ]),
  ),
  status_num: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '\nStatus of the transactional report.\n    -0- Transaction is entered \n          into the system.\n          But not verified.\n    -1- Transaction is verified.\n',
      }),
      t.Null(),
    ]),
  ),
  sub_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '\nA unique identifier of the transactional report.\n',
    }),
  ),
  summary_data_complete_date: t.Optional(
    t.Union([
      t.Date({ description: '\nDate when the report is entered into the database\n' }),
      t.Null(),
    ]),
  ),
  summary_data_verification_date: t.Optional(
    t.Union([
      t.Date({ description: '\nSame day or a day after the report is loaded in the database\n' }),
      t.Null(),
    ]),
  ),
  transaction_data_complete_date: t.Optional(
    t.Union([
      t.Date({ description: '\nDate when the report is processed completely\n' }),
      t.Null(),
    ]),
  ),
})

export const OperationsLogPageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(OperationsLogSchema)),
})

export const PresidentialByCandidateSchema = t.Object({
  candidate_id: t.Optional(
    t.Union([
      t.String({
        description:
          '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n  -P00000001    All candidates\n  -P00000002    Democrasts\n  -P00000003    Republicans\n',
      }),
      t.Null(),
    ]),
  ),
  candidate_last_name: t.Optional(
    t.Union([t.String({ description: '\nCandidate last name\n' }), t.Null()]),
  ),
  candidate_party_affiliation: t.Optional(
    t.Union([
      t.String({
        description:
          'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
      }),
      t.Null(),
    ]),
  ),
  contributor_state: t.Optional(
    t.Union([t.String({ maxLength: 2, description: 'State of contributor' }), t.Null()]),
  ),
  election_year: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Year of election',
      }),
      t.Null(),
    ]),
  ),
  net_receipts: t.Optional(t.Union([t.Number({ description: 'Net contributions' }), t.Null()])),
  rounded_net_receipts: t.Optional(
    t.Union([t.Number({ description: '\nNet receipts, in millions\n' }), t.Null()]),
  ),
})

export const PresidentialByCandidatePageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(PresidentialByCandidateSchema)),
})

export const PresidentialBySizeSchema = t.Object({
  candidate_id: t.Optional(
    t.Union([
      t.String({
        maxLength: 0,
        description:
          '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n  -P00000001    All candidates\n  -P00000002    Democrasts\n  -P00000003    Republicans\n',
      }),
      t.Null(),
    ]),
  ),
  contribution_receipt_amount: t.Optional(
    t.Union([t.Number({ description: '\nContributions received\n' }), t.Null()]),
  ),
  election_year: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Year of election',
      }),
      t.Null(),
    ]),
  ),
  size: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '\nThe total all contributions in the following ranges:\n```\n  -0    $200 and under\n  -200  $200.01 - $499.99\n  -500  $500 - $999.99\n  -1000 $1000 - $1999.99\n  -2000 $2000 +\n```\nUnitemized contributions are included in the `0` category.\n',
      }),
      t.Null(),
    ]),
  ),
  size_range_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: '\nThe total all contributions range id.\n',
      }),
      t.Null(),
    ]),
  ),
})

export const PresidentialBySizePageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(PresidentialBySizeSchema)),
})

export const PresidentialByStateSchema = t.Object({
  candidate_id: t.Optional(
    t.Union([
      t.String({
        maxLength: 0,
        description:
          '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n  -P00000001    All candidates\n  -P00000002    Democrasts\n  -P00000003    Republicans\n',
      }),
      t.Null(),
    ]),
  ),
  contribution_receipt_amount: t.Optional(
    t.Union([t.Number({ description: '\nContributions received\n' }), t.Null()]),
  ),
  contribution_state: t.Optional(
    t.Union([t.String({ maxLength: 2, description: 'State of contributor' }), t.Null()]),
  ),
  election_year: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Year of election',
      }),
      t.Null(),
    ]),
  ),
})

export const PresidentialByStatePageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(PresidentialByStateSchema)),
})

export const PresidentialCoverageSchema = t.Object({
  candidate_id: t.Optional(
    t.Union([
      t.String({
        description:
          '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n  -P00000001    All candidates\n  -P00000002    Democrasts\n  -P00000003    Republicans\n',
      }),
      t.Null(),
    ]),
  ),
  coverage_end_date: t.Optional(
    t.Union([t.Date({ description: 'Ending date of the reporting period' }), t.Null()]),
  ),
  election_year: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Year of election',
      }),
      t.Null(),
    ]),
  ),
})

export const PresidentialCoveragePageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(PresidentialCoverageSchema)),
})

export const PresidentialSummarySchema = t.Object({
  candidate_contributions_less_repayments: t.Optional(
    t.Union([t.Number({ description: '\ncandidate contributions less repayments\n' }), t.Null()]),
  ),
  candidate_id: t.Optional(
    t.Union([
      t.String({
        description:
          '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n  -P00000001    All candidates\n  -P00000002    Democrasts\n  -P00000003    Republicans\n',
      }),
      t.Null(),
    ]),
  ),
  candidate_last_name: t.Optional(
    t.Union([t.String({ description: '\nCandidate last name\n' }), t.Null()]),
  ),
  candidate_name: t.Optional(
    t.Union([t.String({ description: 'Name of candidate running for office' }), t.Null()]),
  ),
  candidate_party_affiliation: t.Optional(
    t.Union([
      t.String({
        description:
          'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
      }),
      t.Null(),
    ]),
  ),
  cash_on_hand_end: t.Optional(
    t.Union([t.Number({ description: 'Ending cash balance on the most recent filing' }), t.Null()]),
  ),
  committee_designation: t.Optional(
    t.Union([
      t.String({
        description:
          'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
      }),
      t.Null(),
    ]),
  ),
  committee_id: t.Optional(
    t.Union([
      t.String({
        description:
          '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
      }),
      t.Null(),
    ]),
  ),
  committee_name: t.Optional(
    t.Union([
      t.String({
        description:
          'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
      }),
      t.Null(),
    ]),
  ),
  committee_type: t.Optional(
    t.Union([
      t.String({
        description:
          'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
      }),
      t.Null(),
    ]),
  ),
  debts_owed_by_committee: t.Optional(
    t.Union([t.Number({ description: 'Debts owed by the committee' }), t.Null()]),
  ),
  disbursements_less_offsets: t.Optional(
    t.Union([t.Number({ description: '\ndisbursements less offsets\n' }), t.Null()]),
  ),
  election_year: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Year of election',
      }),
      t.Null(),
    ]),
  ),
  exempt_legal_accounting_disbursement: t.Optional(
    t.Union([t.Number({ description: '\nexempt legal accounting disbursement\n' }), t.Null()]),
  ),
  federal_funds: t.Optional(
    t.Union([
      t.Number({
        description:
          'Federal funds: Public funding of presidential elections means that qualified presidential candidates                 receive federal government funds to pay for the valid expenses of their political campaigns                 in both the primary and general elections.',
      }),
      t.Null(),
    ]),
  ),
  fundraising_disbursements: t.Optional(
    t.Union([t.Number({ description: '\nfundraising disbursements\n' }), t.Null()]),
  ),
  individual_contributions_less_refunds: t.Optional(
    t.Union([t.Number({ description: '\nindividual contributions less refunds\n' }), t.Null()]),
  ),
  net_receipts: t.Optional(
    t.Union([t.Number({ description: '\nContributions received\n' }), t.Null()]),
  ),
  offsets_to_operating_expenditures: t.Optional(
    t.Union([t.Number({ description: 'Offsets to operating expenditures' }), t.Null()]),
  ),
  operating_expenditures: t.Optional(
    t.Union([t.Number({ description: 'Total operating expenditures' }), t.Null()]),
  ),
  other_disbursements: t.Optional(
    t.Union([t.Number({ description: 'Other disbursements' }), t.Null()]),
  ),
  pac_contributions_less_refunds: t.Optional(
    t.Union([t.Number({ description: '\npac contributions less refunds\n' }), t.Null()]),
  ),
  party_contributions_less_refunds: t.Optional(
    t.Union([t.Number({ description: '\nparty contributions less refunds\n' }), t.Null()]),
  ),
  repayments_loans_made_by_candidate: t.Optional(
    t.Union([t.Number({ description: '\nrepayments loans made by candidate\n' }), t.Null()]),
  ),
  repayments_other_loans: t.Optional(
    t.Union([t.Number({ description: '\nrepayments other loans\n' }), t.Null()]),
  ),
  rounded_net_receipts: t.Optional(
    t.Union([t.Number({ description: '\nNet receipts, in millions\n' }), t.Null()]),
  ),
  total_contribution_refunds: t.Optional(
    t.Union([t.Number({ description: '\ntotal contribution refunds\n' }), t.Null()]),
  ),
  total_loan_repayments_made: t.Optional(
    t.Union([t.Number({ description: '\ntotal loan repayments made\n' }), t.Null()]),
  ),
  transfers_from_affiliated_committees: t.Optional(
    t.Union([t.Number({ description: '\ntransfers from affiliated committees\n' }), t.Null()]),
  ),
  transfers_to_other_authorized_committees: t.Optional(
    t.Union([t.Number({ description: '\ntransfers to other authorized committees\n' }), t.Null()]),
  ),
})

export const PresidentialSummaryPageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(PresidentialSummarySchema)),
})

export const RadAnalystSchema = t.Object({
  analyst_id: t.Optional(t.Union([t.Number({ description: 'ID of RAD analyst.' }), t.Null()])),
  analyst_short_id: t.Optional(
    t.Union([t.Number({ description: 'Short ID of RAD analyst.' }), t.Null()]),
  ),
  assignment_update_date: t.Optional(
    t.Union([
      t.Date({ description: 'Date of most recent RAD analyst assignment change' }),
      t.Null(),
    ]),
  ),
  committee_id: t.String({
    description:
      "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  }),
  committee_name: t.Optional(
    t.Union([
      t.String({
        maxLength: 100,
        description:
          'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
      }),
      t.Null(),
    ]),
  ),
  email: t.Optional(
    t.Union([t.String({ maxLength: 100, description: 'Email of RAD analyst' }), t.Null()]),
  ),
  first_name: t.Optional(
    t.Union([t.String({ maxLength: 255, description: 'Fist name of RAD analyst' }), t.Null()]),
  ),
  last_name: t.Optional(
    t.Union([t.String({ maxLength: 100, description: 'Last name of RAD analyst' }), t.Null()]),
  ),
  rad_branch: t.Optional(
    t.Union([t.String({ maxLength: 100, description: 'Branch of RAD analyst' }), t.Null()]),
  ),
  telephone_ext: t.Optional(
    t.Union([t.Number({ description: 'Telephone extension of RAD analyst' }), t.Null()]),
  ),
  title: t.Optional(
    t.Union([t.String({ maxLength: 100, description: 'Title of RAD analyst' }), t.Null()]),
  ),
})

export const RadAnalystPageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(RadAnalystSchema)),
})

export const ReportDateSchema = t.Object({
  create_date: t.Optional(
    t.Union([t.Date({ description: 'Date the record was created' }), t.Null()]),
  ),
  due_date: t.Optional(t.Union([t.Date({ description: 'Date the report is due' }), t.Null()])),
  report_type: t.Optional(t.String()),
  report_type_full: t.Optional(t.String()),
  report_year: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
      }),
      t.Null(),
    ]),
  ),
  update_date: t.Optional(
    t.Union([t.Date({ description: 'Date the record was updated' }), t.Null()]),
  ),
})

export const ReportDatePageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(ReportDateSchema)),
})

export const ReportTypeSchema = t.Object({
  report_type: t.String({
    description:
      'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
  }),
  report_type_full: t.Optional(
    t.Union([
      t.String({
        description:
          'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
      }),
      t.Null(),
    ]),
  ),
})

export const ScheduleASchema = t.Object({
  amendment_indicator: t.Optional(t.Union([t.String(), t.Null()])),
  amendment_indicator_desc: t.Optional(t.Union([t.String(), t.Null()])),
  back_reference_schedule_name: t.Optional(t.Union([t.String(), t.Null()])),
  back_reference_transaction_id: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_first_name: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_id: t.Optional(
    t.Union([
      t.String({
        description:
          '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
      }),
      t.Null(),
    ]),
  ),
  candidate_last_name: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_middle_name: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_name: t.Optional(
    t.Union([t.String({ description: 'Name of candidate running for office' }), t.Null()]),
  ),
  candidate_office: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_office_district: t.Optional(
    t.Union([
      t.String({
        description:
          'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
      }),
      t.Null(),
    ]),
  ),
  candidate_office_full: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_office_state: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_office_state_full: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_prefix: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_suffix: t.Optional(t.Union([t.String(), t.Null()])),
  committee: t.Optional(CommitteeHistorySchema),
  committee_id: t.Optional(
    t.Union([
      t.String({
        description:
          "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
      }),
      t.Null(),
    ]),
  ),
  committee_name: t.Optional(
    t.Union([
      t.String({
        description:
          'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
      }),
      t.Null(),
    ]),
  ),
  conduit_committee_city: t.Optional(t.Union([t.String(), t.Null()])),
  conduit_committee_id: t.Optional(t.Union([t.String(), t.Null()])),
  conduit_committee_name: t.Optional(t.Union([t.String(), t.Null()])),
  conduit_committee_state: t.Optional(t.Union([t.String(), t.Null()])),
  conduit_committee_street1: t.Optional(t.Union([t.String(), t.Null()])),
  conduit_committee_street2: t.Optional(t.Union([t.String(), t.Null()])),
  conduit_committee_zip: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  contribution_receipt_amount: t.Optional(t.Number()),
  contribution_receipt_date: t.Optional(t.Union([t.Date(), t.Null()])),
  contributor: t.Optional(CommitteeHistorySchema),
  contributor_aggregate_ytd: t.Optional(t.Number()),
  contributor_city: t.Optional(
    t.Union([t.String({ description: 'City of contributor' }), t.Null()]),
  ),
  contributor_employer: t.Optional(
    t.Union([
      t.String({
        description:
          'Employer of contributor, filers need to make an effort to gather this information',
      }),
      t.Null(),
    ]),
  ),
  contributor_first_name: t.Optional(t.Union([t.String(), t.Null()])),
  contributor_id: t.Optional(
    t.Union([
      t.String({
        description:
          'The FEC identifier should be represented here if the contributor is registered with the FEC.',
      }),
      t.Null(),
    ]),
  ),
  contributor_last_name: t.Optional(t.Union([t.String(), t.Null()])),
  contributor_middle_name: t.Optional(t.Union([t.String(), t.Null()])),
  contributor_name: t.Optional(
    t.Union([t.String({ description: 'Name of contributor' }), t.Null()]),
  ),
  contributor_occupation: t.Optional(
    t.Union([
      t.String({
        description:
          'Occupation of contributor, filers need to make an effort to gather this information',
      }),
      t.Null(),
    ]),
  ),
  contributor_prefix: t.Optional(t.Union([t.String(), t.Null()])),
  contributor_state: t.Optional(
    t.Union([t.String({ description: 'State of contributor' }), t.Null()]),
  ),
  contributor_street_1: t.Optional(t.Union([t.String(), t.Null()])),
  contributor_street_2: t.Optional(t.Union([t.String(), t.Null()])),
  contributor_suffix: t.Optional(t.Union([t.String(), t.Null()])),
  contributor_zip: t.Optional(
    t.Union([t.String({ description: 'Zip code of contributor' }), t.Null()]),
  ),
  donor_committee_name: t.Optional(t.Union([t.String(), t.Null()])),
  election_type: t.Optional(t.Union([t.String(), t.Null()])),
  election_type_full: t.Optional(t.Union([t.String(), t.Null()])),
  entity_type: t.Optional(t.Union([t.String(), t.Null()])),
  entity_type_desc: t.Optional(t.Union([t.String(), t.Null()])),
  fec_election_type_desc: t.Optional(t.Union([t.String(), t.Null()])),
  fec_election_year: t.Optional(t.Union([t.String(), t.Null()])),
  file_number: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  filing_form: t.Optional(t.Union([t.String(), t.Null()])),
  image_number: t.Optional(t.String()),
  increased_limit: t.Optional(t.Union([t.String(), t.Null()])),
  is_individual: t.Optional(t.Union([t.Boolean(), t.Null()])),
  line_number: t.Optional(t.Union([t.String(), t.Null()])),
  line_number_label: t.Optional(t.Union([t.String(), t.Null()])),
  link_id: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  load_date: t.Optional(t.Union([t.Date(), t.Null()])),
  memo_code: t.Optional(t.Union([t.String(), t.Null()])),
  memo_code_full: t.Optional(t.Union([t.String(), t.Null()])),
  memo_text: t.Optional(t.Union([t.String(), t.Null()])),
  memoed_subtotal: t.Optional(t.Boolean()),
  national_committee_nonfederal_account: t.Optional(t.Union([t.String(), t.Null()])),
  original_sub_id: t.Optional(t.String()),
  pdf_url: t.Optional(t.Union([t.String(), t.Null()])),
  receipt_type: t.Optional(t.Union([t.String(), t.Null()])),
  receipt_type_desc: t.Optional(t.Union([t.String(), t.Null()])),
  receipt_type_full: t.Optional(t.Union([t.String(), t.Null()])),
  recipient_committee_designation: t.Optional(t.Union([t.String({ maxLength: 1 }), t.Null()])),
  recipient_committee_org_type: t.Optional(t.Union([t.String({ maxLength: 1 }), t.Null()])),
  recipient_committee_type: t.Optional(t.Union([t.String({ maxLength: 1 }), t.Null()])),
  report_type: t.Optional(
    t.Union([
      t.String({
        description:
          'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
      }),
      t.Null(),
    ]),
  ),
  report_year: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
      }),
      t.Null(),
    ]),
  ),
  schedule_type: t.Optional(t.Union([t.String(), t.Null()])),
  schedule_type_full: t.Optional(t.Union([t.String(), t.Null()])),
  sub_id: t.Optional(t.String()),
  transaction_id: t.Optional(t.Union([t.String(), t.Null()])),
  two_year_transaction_period: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '\nThis is a two-year period that is derived from the year a transaction took place in the\nItemized Schedule A and Schedule B tables. In cases where we have the date of the transaction\n(contribution_receipt_date in schedules/schedule_a, disbursement_date in schedules/schedule_b)\nthe two_year_transaction_period is named after the ending, even-numbered year. If we do not\nhave the date  of the transaction, we fall back to using the report year (report_year in both\ntables) instead,  making the same cycle adjustment as necessary. If no transaction year is\nspecified, the results default to the most current cycle.\n',
      }),
      t.Null(),
    ]),
  ),
  unused_contbr_id: t.Optional(t.Union([t.String(), t.Null()])),
})

export const ScheduleAByEmployerSchema = t.Object({
  committee_id: t.String({
    description:
      "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  }),
  count: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: '\nNumber of records making up the total.\n',
      }),
      t.Null(),
    ]),
  ),
  cycle: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description:
      '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
  }),
  employer: t.String({
    description: "Employer of contributor as reported on the committee's filing",
  }),
  total: t.Optional(t.Union([t.Number({ description: 'Sum of transactions' }), t.Null()])),
})

export const ScheduleAByEmployerPageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(ScheduleAByEmployerSchema)),
})

export const ScheduleAByOccupationSchema = t.Object({
  committee_id: t.String({
    description:
      "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  }),
  count: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: '\nNumber of records making up the total.\n',
      }),
      t.Null(),
    ]),
  ),
  cycle: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description:
      '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
  }),
  occupation: t.String({
    description: "Occupation of contributor as reported on the committee's filing",
  }),
  total: t.Optional(t.Union([t.Number({ description: 'Sum of transactions' }), t.Null()])),
})

export const ScheduleAByOccupationPageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(ScheduleAByOccupationSchema)),
})

export const ScheduleABySizeSchema = t.Object({
  committee_id: t.String({
    description:
      "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  }),
  count: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: '\nNumber of records making up the total.\n',
      }),
      t.Null(),
    ]),
  ),
  cycle: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description:
      '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
  }),
  size: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  total: t.Optional(t.Union([t.Number({ description: 'Sum of transactions' }), t.Null()])),
})

export const ScheduleABySizeCandidateSchema = t.Object({
  candidate_id: t.Optional(t.String()),
  count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  cycle: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  total: t.Optional(t.Number()),
})

export const ScheduleABySizeCandidatePageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(ScheduleABySizeCandidateSchema)),
})

export const ScheduleABySizePageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(ScheduleABySizeSchema)),
})

export const ScheduleAByStateSchema = t.Object({
  committee_id: t.String({
    description:
      "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  }),
  count: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: '\nNumber of records making up the total.\n',
      }),
      t.Null(),
    ]),
  ),
  cycle: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description:
      '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
  }),
  state: t.String({ description: 'US state or territory' }),
  state_full: t.String({ description: 'US state or territory' }),
  total: t.Optional(t.Union([t.Number({ description: 'Sum of transactions' }), t.Null()])),
})

export const ScheduleAByStateCandidateSchema = t.Object({
  candidate_id: t.Optional(t.String()),
  count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  cycle: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  state: t.Optional(t.String()),
  state_full: t.Optional(t.String()),
  total: t.Optional(t.Number()),
})

export const ScheduleAByStateCandidatePageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(ScheduleAByStateCandidateSchema)),
})

export const ScheduleAByStatePageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(ScheduleAByStateSchema)),
})

export const ScheduleAByStateRecipientTotalsSchema = t.Object({
  committee_type: t.Optional(
    t.Union([
      t.String({
        description:
          'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
      }),
      t.Null(),
    ]),
  ),
  committee_type_full: t.Optional(
    t.Union([
      t.String({
        description:
          'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
      }),
      t.Null(),
    ]),
  ),
  count: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of records making up the total.',
      }),
      t.Null(),
    ]),
  ),
  cycle: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
      }),
      t.Null(),
    ]),
  ),
  state: t.Optional(t.Union([t.String({ description: 'US state or territory' }), t.Null()])),
  state_full: t.Optional(t.Union([t.String({ description: 'US state or territory' }), t.Null()])),
  total: t.Optional(t.Union([t.Number({ description: 'The calculated total.' }), t.Null()])),
})

export const ScheduleAByStateRecipientTotalsPageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(ScheduleAByStateRecipientTotalsSchema)),
})

export const ScheduleAByZipSchema = t.Object({
  committee_id: t.String({
    description:
      "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  }),
  count: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: '\nNumber of records making up the total.\n',
      }),
      t.Null(),
    ]),
  ),
  cycle: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description:
      '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
  }),
  state: t.Optional(t.Union([t.String({ description: 'US state or territory' }), t.Null()])),
  state_full: t.Optional(t.Union([t.String({ description: 'US state or territory' }), t.Null()])),
  total: t.Optional(t.Union([t.Number({ description: 'Sum of transactions' }), t.Null()])),
  zip: t.String(),
})

export const ScheduleAByZipPageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(ScheduleAByZipSchema)),
})

export const ScheduleAEfileSchema = t.Object({
  amendment_indicator: t.Optional(t.Union([t.String(), t.Null()])),
  back_reference_schedule_name: t.Optional(t.Union([t.String(), t.Null()])),
  back_reference_transaction_id: t.Optional(t.Union([t.String(), t.Null()])),
  beginning_image_number: t.Optional(t.String()),
  committee: t.Optional(CommitteeHistorySchema),
  committee_id: t.Optional(
    t.Union([
      t.String({
        description:
          "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
      }),
      t.Null(),
    ]),
  ),
  conduit_committee_city: t.Optional(t.Union([t.String(), t.Null()])),
  conduit_committee_id: t.Optional(t.Union([t.String(), t.Null()])),
  conduit_committee_name: t.Optional(t.Union([t.String(), t.Null()])),
  conduit_committee_state: t.Optional(t.Union([t.String(), t.Null()])),
  conduit_committee_street1: t.Optional(t.Union([t.String(), t.Null()])),
  conduit_committee_street2: t.Optional(t.Union([t.String(), t.Null()])),
  conduit_committee_zip: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  contribution_receipt_amount: t.Optional(t.Union([t.Number(), t.Null()])),
  contribution_receipt_date: t.Optional(t.Union([t.Date(), t.Null()])),
  contributor_aggregate_ytd: t.Optional(t.Union([t.Number(), t.Null()])),
  contributor_city: t.Optional(
    t.Union([t.String({ description: 'City of contributor' }), t.Null()]),
  ),
  contributor_employer: t.Optional(
    t.Union([
      t.String({
        description:
          'Employer of contributor, filers need to make an effort to gather this information',
      }),
      t.Null(),
    ]),
  ),
  contributor_first_name: t.Optional(t.Union([t.String(), t.Null()])),
  contributor_last_name: t.Optional(t.Union([t.String(), t.Null()])),
  contributor_middle_name: t.Optional(t.Union([t.String(), t.Null()])),
  contributor_name: t.Optional(t.String()),
  contributor_occupation: t.Optional(
    t.Union([
      t.String({
        description:
          'Occupation of contributor, filers need to make an effort to gather this information',
      }),
      t.Null(),
    ]),
  ),
  contributor_prefix: t.Optional(t.Union([t.String(), t.Null()])),
  contributor_state: t.Optional(
    t.Union([t.String({ description: 'State of contributor' }), t.Null()]),
  ),
  contributor_suffix: t.Optional(t.Union([t.String(), t.Null()])),
  contributor_zip: t.Optional(
    t.Union([t.String({ description: 'Zip code of contributor' }), t.Null()]),
  ),
  csv_url: t.Optional(t.String()),
  cycle: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  entity_type: t.Optional(t.Union([t.String(), t.Null()])),
  fec_election_type_desc: t.Optional(t.String()),
  fec_url: t.Optional(t.String()),
  file_number: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  filing: t.Optional(EFilingsSchema),
  image_number: t.Optional(
    t.Union([
      t.String({
        description:
          '\nAn unique identifier for each page where the electronic or paper filing is reported.\n',
      }),
      t.Null(),
    ]),
  ),
  line_number: t.Optional(t.Union([t.String(), t.Null()])),
  load_timestamp: t.Optional(t.Union([t.Date(), t.Null()])),
  memo_code: t.Optional(t.Union([t.String(), t.Null()])),
  memo_text: t.Optional(t.Union([t.String(), t.Null()])),
  pdf_url: t.Optional(t.String()),
  pgo: t.Optional(t.Union([t.String(), t.Null()])),
  related_line_number: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  report_type: t.Optional(t.String()),
  transaction_id: t.Optional(t.Union([t.String(), t.Null()])),
})

export const ScheduleAEfilePageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(ScheduleAEfileSchema)),
})

export const ScheduleAPageSchema = t.Object({
  pagination: t.Optional(SeekInfoSchema),
  results: t.Optional(t.Array(ScheduleASchema)),
})

export const ScheduleBSchema = t.Object({
  amendment_indicator: t.Optional(t.Union([t.String(), t.Null()])),
  amendment_indicator_desc: t.Optional(t.Union([t.String(), t.Null()])),
  back_reference_schedule_id: t.Optional(t.Union([t.String(), t.Null()])),
  back_reference_transaction_id: t.Optional(t.Union([t.String(), t.Null()])),
  beneficiary_committee_name: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_first_name: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_id: t.Optional(
    t.Union([
      t.String({
        description:
          '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
      }),
      t.Null(),
    ]),
  ),
  candidate_last_name: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_middle_name: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_name: t.Optional(
    t.Union([t.String({ description: 'Name of candidate running for office' }), t.Null()]),
  ),
  candidate_office: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_office_description: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_office_district: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_office_state: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_office_state_full: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_prefix: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_suffix: t.Optional(t.Union([t.String(), t.Null()])),
  category_code: t.Optional(t.Union([t.String(), t.Null()])),
  category_code_full: t.Optional(t.Union([t.String(), t.Null()])),
  comm_dt: t.Optional(t.Union([t.Date(), t.Null()])),
  committee: t.Optional(CommitteeHistorySchema),
  committee_id: t.Optional(
    t.Union([
      t.String({
        description:
          "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
      }),
      t.Null(),
    ]),
  ),
  conduit_committee_city: t.Optional(t.Union([t.String(), t.Null()])),
  conduit_committee_name: t.Optional(t.Union([t.String(), t.Null()])),
  conduit_committee_state: t.Optional(t.Union([t.String(), t.Null()])),
  conduit_committee_street1: t.Optional(t.Union([t.String(), t.Null()])),
  conduit_committee_street2: t.Optional(t.Union([t.String(), t.Null()])),
  conduit_committee_zip: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  disbursement_amount: t.Optional(t.Union([t.Number(), t.Null()])),
  disbursement_date: t.Optional(t.Union([t.Date(), t.Null()])),
  disbursement_description: t.Optional(t.Union([t.String(), t.Null()])),
  disbursement_purpose_category: t.Optional(t.Union([t.String(), t.Null()])),
  disbursement_type: t.Optional(t.Union([t.String(), t.Null()])),
  disbursement_type_description: t.Optional(t.Union([t.String(), t.Null()])),
  election_type: t.Optional(t.Union([t.String(), t.Null()])),
  election_type_full: t.Optional(t.Union([t.String(), t.Null()])),
  entity_type: t.Optional(t.Union([t.String(), t.Null()])),
  entity_type_desc: t.Optional(t.Union([t.String(), t.Null()])),
  fec_election_type_desc: t.Optional(t.Union([t.String(), t.Null()])),
  fec_election_year: t.Optional(t.Union([t.String(), t.Null()])),
  file_number: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  filing_form: t.Optional(t.Union([t.String(), t.Null()])),
  image_number: t.Optional(t.String()),
  line_number: t.Optional(t.Union([t.String(), t.Null()])),
  line_number_label: t.Optional(t.Union([t.String(), t.Null()])),
  link_id: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  load_date: t.Optional(t.Union([t.Date(), t.Null()])),
  memo_code: t.Optional(t.Union([t.String(), t.Null()])),
  memo_code_full: t.Optional(t.Union([t.String(), t.Null()])),
  memo_text: t.Optional(t.Union([t.String(), t.Null()])),
  memoed_subtotal: t.Optional(t.Boolean()),
  national_committee_nonfederal_account: t.Optional(t.Union([t.String(), t.Null()])),
  original_sub_id: t.Optional(t.String()),
  payee_employer: t.Optional(t.Union([t.String(), t.Null()])),
  payee_first_name: t.Optional(t.Union([t.String(), t.Null()])),
  payee_last_name: t.Optional(t.Union([t.String(), t.Null()])),
  payee_middle_name: t.Optional(t.Union([t.String(), t.Null()])),
  payee_occupation: t.Optional(t.Union([t.String(), t.Null()])),
  payee_prefix: t.Optional(t.Union([t.String(), t.Null()])),
  payee_suffix: t.Optional(t.Union([t.String(), t.Null()])),
  pdf_url: t.Optional(t.Union([t.String(), t.Null()])),
  recipient_city: t.Optional(t.Union([t.String(), t.Null()])),
  recipient_committee: t.Optional(CommitteeHistorySchema),
  recipient_committee_id: t.Optional(t.Union([t.String(), t.Null()])),
  recipient_name: t.Optional(t.Union([t.String(), t.Null()])),
  recipient_state: t.Optional(t.Union([t.String(), t.Null()])),
  recipient_zip: t.Optional(t.Union([t.String(), t.Null()])),
  ref_disp_excess_flg: t.Optional(t.Union([t.String(), t.Null()])),
  report_type: t.Optional(
    t.Union([
      t.String({
        description:
          'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
      }),
      t.Null(),
    ]),
  ),
  report_year: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
      }),
      t.Null(),
    ]),
  ),
  schedule_type: t.Optional(t.Union([t.String(), t.Null()])),
  schedule_type_full: t.Optional(t.Union([t.String(), t.Null()])),
  semi_annual_bundled_refund: t.Optional(t.Union([t.Number(), t.Null()])),
  spender_committee_designation: t.Optional(t.Union([t.String({ maxLength: 1 }), t.Null()])),
  spender_committee_org_type: t.Optional(t.Union([t.String({ maxLength: 1 }), t.Null()])),
  spender_committee_type: t.Optional(t.Union([t.String({ maxLength: 1 }), t.Null()])),
  sub_id: t.Optional(t.String()),
  transaction_id: t.Optional(t.Union([t.String(), t.Null()])),
  two_year_transaction_period: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '\nThis is a two-year period that is derived from the year a transaction took place in the\nItemized Schedule A and Schedule B tables. In cases where we have the date of the transaction\n(contribution_receipt_date in schedules/schedule_a, disbursement_date in schedules/schedule_b)\nthe two_year_transaction_period is named after the ending, even-numbered year. If we do not\nhave the date  of the transaction, we fall back to using the report year (report_year in both\ntables) instead,  making the same cycle adjustment as necessary. If no transaction year is\nspecified, the results default to the most current cycle.\n',
      }),
      t.Null(),
    ]),
  ),
  unused_recipient_committee_id: t.Optional(t.Union([t.String(), t.Null()])),
})

export const ScheduleBByPurposeSchema = t.Object({
  committee_id: t.String({
    description:
      "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  }),
  count: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: '\nNumber of records making up the total.\n',
      }),
      t.Null(),
    ]),
  ),
  cycle: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description:
      '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
  }),
  memo_count: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: '\nNumber of records making up the total.\n',
      }),
      t.Null(),
    ]),
  ),
  memo_total: t.Optional(
    t.Union([
      t.Number({ description: '\nSchedule B disbursements aggregated by memoed items only\n' }),
      t.Null(),
    ]),
  ),
  purpose: t.String({ description: 'Purpose of the expenditure' }),
  total: t.Optional(
    t.Union([
      t.Number({ description: '\nSchedule B disbursements aggregated by non-memoed items only\n' }),
      t.Null(),
    ]),
  ),
})

export const ScheduleBByPurposePageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(ScheduleBByPurposeSchema)),
})

export const ScheduleBByRecipientSchema = t.Object({
  committee_id: t.String({
    description:
      "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  }),
  committee_total_disbursements: t.Optional(
    t.Union([t.Number({ description: 'Disbursements' }), t.Null()]),
  ),
  count: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: '\nNumber of records making up the total.\n',
      }),
      t.Null(),
    ]),
  ),
  cycle: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description:
      '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
  }),
  memo_count: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: '\nNumber of records making up the total.\n',
      }),
      t.Null(),
    ]),
  ),
  memo_total: t.Optional(
    t.Union([
      t.Number({ description: '\nSchedule B disbursements aggregated by memoed items only\n' }),
      t.Null(),
    ]),
  ),
  recipient_disbursement_percent: t.Optional(t.Number()),
  recipient_name: t.String({ description: 'Name of the entity receiving the disbursement' }),
  total: t.Optional(
    t.Union([
      t.Number({ description: '\nSchedule B disbursements aggregated by non-memoed items only\n' }),
      t.Null(),
    ]),
  ),
})

export const ScheduleBByRecipientIDSchema = t.Object({
  committee_id: t.String({
    description:
      "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  }),
  committee_name: t.Optional(t.String()),
  count: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: '\nNumber of records making up the total.\n',
      }),
      t.Null(),
    ]),
  ),
  cycle: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description:
      '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
  }),
  memo_count: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: '\nNumber of records making up the total.\n',
      }),
      t.Null(),
    ]),
  ),
  memo_total: t.Optional(
    t.Union([
      t.Number({ description: '\nSchedule B disbursements aggregated by memoed items only\n' }),
      t.Null(),
    ]),
  ),
  recipient_id: t.String({
    description:
      'The FEC identifier should be represented here if the entity receiving the disbursement is registered with the FEC.',
  }),
  recipient_name: t.Optional(t.String()),
  total: t.Optional(
    t.Union([
      t.Number({ description: '\nSchedule B disbursements aggregated by non-memoed items only\n' }),
      t.Null(),
    ]),
  ),
})

export const ScheduleBByRecipientIDPageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(ScheduleBByRecipientIDSchema)),
})

export const ScheduleBByRecipientPageSchema = t.Object({
  pagination: t.Optional(SeekInfoSchema),
  results: t.Optional(t.Array(ScheduleBByRecipientSchema)),
})

export const ScheduleBEfileSchema = t.Object({
  amendment_indicator: t.Optional(t.Union([t.String(), t.Null()])),
  back_reference_schedule_name: t.Optional(t.Union([t.String(), t.Null()])),
  back_reference_transaction_id: t.Optional(t.Union([t.String(), t.Null()])),
  beginning_image_number: t.Optional(t.String()),
  beneficiary_committee_name: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_office: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_office_district: t.Optional(t.Union([t.String(), t.Null()])),
  committee: t.Optional(CommitteeHistorySchema),
  committee_id: t.Optional(
    t.Union([
      t.String({
        description:
          "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
      }),
      t.Null(),
    ]),
  ),
  csv_url: t.Optional(t.String()),
  disbursement_amount: t.Optional(t.Union([t.Number(), t.Null()])),
  disbursement_date: t.Optional(t.Union([t.Date(), t.Null()])),
  disbursement_description: t.Optional(t.Union([t.String(), t.Null()])),
  disbursement_type: t.Optional(t.Union([t.String(), t.Null()])),
  entity_type: t.Optional(t.Union([t.String(), t.Null()])),
  fec_url: t.Optional(t.String()),
  file_number: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  filing: t.Optional(EFilingsSchema),
  image_number: t.Optional(
    t.Union([
      t.String({
        description:
          '\nAn unique identifier for each page where the electronic or paper filing is reported.\n',
      }),
      t.Null(),
    ]),
  ),
  is_notice: t.Optional(t.Boolean()),
  line_number: t.Optional(t.Union([t.String(), t.Null()])),
  load_timestamp: t.Optional(t.Union([t.Date(), t.Null()])),
  memo_code: t.Optional(t.Union([t.String(), t.Null()])),
  memo_text: t.Optional(t.Union([t.String(), t.Null()])),
  payee_name: t.Optional(t.String()),
  pdf_url: t.Optional(t.String()),
  recipient_city: t.Optional(t.Union([t.String(), t.Null()])),
  recipient_name: t.Optional(t.Union([t.String(), t.Null()])),
  recipient_prefix: t.Optional(t.Union([t.String(), t.Null()])),
  recipient_state: t.Optional(t.Union([t.String(), t.Null()])),
  recipient_suffix: t.Optional(t.Union([t.String(), t.Null()])),
  recipient_zip: t.Optional(t.Union([t.String(), t.Null()])),
  related_line_number: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  report_type: t.Optional(t.String()),
  semi_annual_bundled_refund: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  transaction_id: t.Optional(t.Union([t.String(), t.Null()])),
})

export const ScheduleBEfilePageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(ScheduleBEfileSchema)),
})

export const ScheduleBPageSchema = t.Object({
  pagination: t.Optional(SeekInfoSchema),
  results: t.Optional(t.Array(ScheduleBSchema)),
})

export const ScheduleESchema = t.Object({
  action_code: t.Optional(t.Union([t.String(), t.Null()])),
  action_code_full: t.Optional(t.Union([t.String(), t.Null()])),
  amendment_indicator: t.Optional(
    t.Union([
      t.String({
        description:
          'Amendent types:\n    -N   new\n    -A   amendment\n    -T   terminated\n    -C   consolidated\n    -M   multi-candidate\n    -S   secondary\n\nNULL might be new or amendment. If amendment indicator is null and the filings is the first or first in a chain treat it as if it was a new. If it is not the first or first in a chain then treat the filing as an amendment.\n',
      }),
      t.Null(),
    ]),
  ),
  amendment_number: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: '\nNumber of times the report has been amended.\n',
      }),
      t.Null(),
    ]),
  ),
  back_reference_schedule_name: t.Optional(t.Union([t.String(), t.Null()])),
  back_reference_transaction_id: t.Optional(t.Union([t.String(), t.Null()])),
  candidate: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_first_name: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_id: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_last_name: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_middle_name: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_name: t.Optional(
    t.Union([t.String({ description: 'Name of candidate running for office' }), t.Null()]),
  ),
  candidate_office: t.Optional(
    t.Union([t.String({ description: 'Federal office candidate runs for: H, S or P' }), t.Null()]),
  ),
  candidate_office_district: t.Optional(
    t.Union([
      t.String({
        description:
          'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
      }),
      t.Null(),
    ]),
  ),
  candidate_office_state: t.Optional(
    t.Union([t.String({ description: 'US state or territory' }), t.Null()]),
  ),
  candidate_party: t.Optional(
    t.Union([
      t.String({
        description:
          'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
      }),
      t.Null(),
    ]),
  ),
  candidate_prefix: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_suffix: t.Optional(t.Union([t.String(), t.Null()])),
  category_code: t.Optional(t.Union([t.String(), t.Null()])),
  category_code_full: t.Optional(t.Union([t.String(), t.Null()])),
  committee: t.Optional(CommitteeHistorySchema),
  committee_id: t.Optional(
    t.Union([
      t.String({
        description:
          "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
      }),
      t.Null(),
    ]),
  ),
  conduit_committee_city: t.Optional(t.Union([t.String(), t.Null()])),
  conduit_committee_id: t.Optional(t.Union([t.String(), t.Null()])),
  conduit_committee_name: t.Optional(t.Union([t.String(), t.Null()])),
  conduit_committee_state: t.Optional(t.Union([t.String(), t.Null()])),
  conduit_committee_street1: t.Optional(t.Union([t.String(), t.Null()])),
  conduit_committee_street2: t.Optional(t.Union([t.String(), t.Null()])),
  conduit_committee_zip: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  dissemination_date: t.Optional(t.Union([t.Date(), t.Null()])),
  election_type: t.Optional(
    t.Union([
      t.String({
        description: 'Election type \nConvention, Primary,\nGeneral, Special,\nRunoff etc.\n',
      }),
      t.Null(),
    ]),
  ),
  election_type_full: t.Optional(
    t.Union([
      t.String({
        description: 'Election type \nConvention, Primary,\nGeneral, Special,\nRunoff etc.\n',
      }),
      t.Null(),
    ]),
  ),
  expenditure_amount: t.Optional(t.Number()),
  expenditure_date: t.Optional(t.Union([t.Date(), t.Null()])),
  expenditure_description: t.Optional(t.Union([t.String(), t.Null()])),
  file_number: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  filer_first_name: t.Optional(t.Union([t.String(), t.Null()])),
  filer_last_name: t.Optional(t.Union([t.String(), t.Null()])),
  filer_middle_name: t.Optional(t.Union([t.String(), t.Null()])),
  filer_prefix: t.Optional(t.Union([t.String(), t.Null()])),
  filer_suffix: t.Optional(t.Union([t.String(), t.Null()])),
  filing_date: t.Optional(t.Union([t.Date(), t.Null()])),
  filing_form: t.Optional(t.Union([t.String(), t.Null()])),
  image_number: t.Optional(t.String()),
  independent_sign_date: t.Optional(t.Union([t.Date(), t.Null()])),
  independent_sign_name: t.Optional(t.Union([t.String(), t.Null()])),
  is_notice: t.Optional(t.Union([t.Boolean(), t.Null()])),
  line_number: t.Optional(t.Union([t.String(), t.Null()])),
  link_id: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  memo_code: t.Optional(t.Union([t.String(), t.Null()])),
  memo_code_full: t.Optional(t.Union([t.String(), t.Null()])),
  memo_text: t.Optional(t.Union([t.String(), t.Null()])),
  memoed_subtotal: t.Optional(t.Boolean()),
  most_recent: t.Optional(
    t.Union([
      t.Boolean({
        description: '\nReport is either new or is the most-recently filed amendment\n',
      }),
      t.Null(),
    ]),
  ),
  notary_commission_expiration_date: t.Optional(t.Union([t.Date(), t.Null()])),
  notary_sign_date: t.Optional(t.Union([t.Date(), t.Null()])),
  notary_sign_name: t.Optional(t.Union([t.String(), t.Null()])),
  office_total_ytd: t.Optional(t.Number()),
  original_sub_id: t.Optional(t.String()),
  payee_city: t.Optional(t.Union([t.String(), t.Null()])),
  payee_first_name: t.Optional(t.Union([t.String(), t.Null()])),
  payee_last_name: t.Optional(t.Union([t.String(), t.Null()])),
  payee_middle_name: t.Optional(t.Union([t.String(), t.Null()])),
  payee_name: t.Optional(t.Union([t.String(), t.Null()])),
  payee_prefix: t.Optional(t.Union([t.String(), t.Null()])),
  payee_state: t.Optional(t.Union([t.String(), t.Null()])),
  payee_street_1: t.Optional(t.Union([t.String(), t.Null()])),
  payee_street_2: t.Optional(t.Union([t.String(), t.Null()])),
  payee_suffix: t.Optional(t.Union([t.String(), t.Null()])),
  payee_zip: t.Optional(t.Union([t.String(), t.Null()])),
  pdf_url: t.Optional(t.Union([t.String(), t.Null()])),
  previous_file_number: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  report_type: t.Optional(
    t.Union([
      t.String({
        description:
          'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
      }),
      t.Null(),
    ]),
  ),
  report_year: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
      }),
      t.Null(),
    ]),
  ),
  schedule_type: t.Optional(t.Union([t.String(), t.Null()])),
  schedule_type_full: t.Optional(t.Union([t.String(), t.Null()])),
  sub_id: t.Optional(t.String()),
  support_oppose_indicator: t.Optional(t.Union([t.String(), t.Null()])),
  transaction_id: t.Optional(t.Union([t.String(), t.Null()])),
})

export const ScheduleEByCandidateSchema = t.Object({
  candidate_id: t.Optional(t.String()),
  candidate_name: t.Optional(t.String()),
  committee_id: t.Optional(t.String()),
  committee_name: t.Optional(t.String()),
  count: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: '\nNumber of records making up the total.\n',
      }),
      t.Null(),
    ]),
  ),
  cycle: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description:
      '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
  }),
  support_oppose_indicator: t.String({
    description:
      'Explains if the money was spent in order to support or oppose a candidate or candidates. (Coded S or O for support or oppose.) This indicator applies to independent expenditures and communication costs.',
  }),
  total: t.Optional(t.Union([t.Number({ description: 'Sum of transactions' }), t.Null()])),
})

export const ScheduleEByCandidatePageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(ScheduleEByCandidateSchema)),
})

export const ScheduleEEfileSchema = t.Object({
  amendment_indicator: t.Optional(t.Union([t.String(), t.Null()])),
  back_reference_schedule_name: t.Optional(t.Union([t.String(), t.Null()])),
  back_reference_transaction_id: t.Optional(t.Union([t.String(), t.Null()])),
  beginning_image_number: t.Optional(t.String()),
  candidate_first_name: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_id: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_middle_name: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_name: t.Optional(
    t.Union([t.String({ description: 'Name of candidate running for office' }), t.Null()]),
  ),
  candidate_office: t.Optional(
    t.Union([t.String({ description: 'Federal office candidate runs for: H, S or P' }), t.Null()]),
  ),
  candidate_office_district: t.Optional(
    t.Union([
      t.String({
        description:
          'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
      }),
      t.Null(),
    ]),
  ),
  candidate_office_state: t.Optional(
    t.Union([t.String({ description: 'US state or territory' }), t.Null()]),
  ),
  candidate_party: t.Optional(
    t.Union([
      t.String({
        description:
          'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
      }),
      t.Null(),
    ]),
  ),
  candidate_prefix: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_suffix: t.Optional(t.Union([t.String(), t.Null()])),
  category_code: t.Optional(t.Union([t.String(), t.Null()])),
  committee: t.Optional(CommitteeHistorySchema),
  committee_id: t.Optional(
    t.Union([
      t.String({
        description:
          "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
      }),
      t.Null(),
    ]),
  ),
  csv_url: t.Optional(t.String()),
  dissemination_date: t.Optional(
    t.Union([
      t.Date({
        description:
          '\nDate when a PAC distrubutes or disseminates an independent expenditure\nand pays for it in the same reporting period\n',
      }),
      t.Null(),
    ]),
  ),
  entity_type: t.Optional(t.Union([t.String(), t.Null()])),
  expenditure_amount: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  expenditure_date: t.Optional(t.Union([t.Date(), t.Null()])),
  expenditure_description: t.Optional(t.Union([t.String(), t.Null()])),
  fec_url: t.Optional(t.String()),
  file_number: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  filer_first_name: t.Optional(t.Union([t.String(), t.Null()])),
  filer_last_name: t.Optional(t.Union([t.String(), t.Null()])),
  filer_middle_name: t.Optional(t.Union([t.String(), t.Null()])),
  filer_prefix: t.Optional(t.Union([t.String(), t.Null()])),
  filer_suffix: t.Optional(t.Union([t.String(), t.Null()])),
  filing: t.Optional(EFilingsSchema),
  filing_form: t.Optional(t.Union([t.String(), t.Null()])),
  image_number: t.Optional(
    t.Union([
      t.String({
        description:
          '\nAn unique identifier for each page where the electronic or paper filing is reported.\n',
      }),
      t.Null(),
    ]),
  ),
  is_notice: t.Optional(t.Boolean()),
  line_number: t.Optional(t.Union([t.String(), t.Null()])),
  load_timestamp: t.Optional(t.Union([t.Date(), t.Null()])),
  memo_code: t.Optional(t.Union([t.String(), t.Null()])),
  memo_text: t.Optional(t.Union([t.String(), t.Null()])),
  most_recent: t.Optional(
    t.Union([
      t.Boolean({
        description: '\nReport is either new or is the most-recently filed amendment\n',
      }),
      t.Null(),
    ]),
  ),
  notary_sign_date: t.Optional(t.Union([t.Date(), t.Null()])),
  office_total_ytd: t.Optional(t.Union([t.Number({ format: 'float' }), t.Null()])),
  payee_city: t.Optional(t.Union([t.String(), t.Null()])),
  payee_first_name: t.Optional(t.Union([t.String(), t.Null()])),
  payee_last_name: t.Optional(t.Union([t.String(), t.Null()])),
  payee_middle_name: t.Optional(t.Union([t.String(), t.Null()])),
  payee_name: t.Optional(t.String()),
  payee_prefix: t.Optional(t.Union([t.String(), t.Null()])),
  payee_state: t.Optional(t.Union([t.String(), t.Null()])),
  payee_street_1: t.Optional(t.Union([t.String(), t.Null()])),
  payee_street_2: t.Optional(t.Union([t.String(), t.Null()])),
  payee_suffix: t.Optional(t.Union([t.String(), t.Null()])),
  payee_zip: t.Optional(t.Union([t.String(), t.Null()])),
  pdf_url: t.Optional(t.String()),
  related_line_number: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  report_type: t.Optional(t.String()),
  support_oppose_indicator: t.Optional(
    t.Union([
      t.String({
        description:
          'Explains if the money was spent in order to support or oppose a candidate or candidates. (Coded S or O for support or oppose.) This indicator applies to independent expenditures and communication costs.',
      }),
      t.Null(),
    ]),
  ),
  transaction_id: t.Optional(t.Union([t.String(), t.Null()])),
})

export const ScheduleEEfilePageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(ScheduleEEfileSchema)),
})

export const ScheduleEPageSchema = t.Object({
  pagination: t.Optional(SeekInfoSchema),
  results: t.Optional(t.Array(ScheduleESchema)),
})

export const ScheduleH4Schema = t.Object({
  additional_description: t.Optional(t.Union([t.String(), t.Null()])),
  administrative_activity_inidcator: t.Optional(t.Union([t.String(), t.Null()])),
  administrative_voter_drive_activity_indicator: t.Optional(t.Union([t.String(), t.Null()])),
  amendment_indicator: t.Optional(t.Union([t.String(), t.Null()])),
  amendment_indicator_desc: t.Optional(t.Union([t.String(), t.Null()])),
  back_reference_schedule_id: t.Optional(t.Union([t.String(), t.Null()])),
  back_reference_transaction_id: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_first_name: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_id: t.Optional(
    t.Union([
      t.String({
        description:
          '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
      }),
      t.Null(),
    ]),
  ),
  candidate_last_name: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_name: t.Optional(
    t.Union([t.String({ description: 'Name of candidate running for office' }), t.Null()]),
  ),
  candidate_office: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_office_description: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_office_district: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_office_state: t.Optional(t.Union([t.String(), t.Null()])),
  candidate_office_state_full: t.Optional(t.Union([t.String(), t.Null()])),
  category_code: t.Optional(t.Union([t.String(), t.Null()])),
  category_code_full: t.Optional(t.Union([t.String(), t.Null()])),
  committee: t.Optional(CommitteeHistorySchema),
  committee_id: t.Optional(t.Union([t.String(), t.Null()])),
  conduit_committee_city: t.Optional(t.Union([t.String(), t.Null()])),
  conduit_committee_id: t.Optional(t.Union([t.String(), t.Null()])),
  conduit_committee_name: t.Optional(t.Union([t.String(), t.Null()])),
  conduit_committee_state: t.Optional(t.Union([t.String(), t.Null()])),
  conduit_committee_street1: t.Optional(t.Union([t.String(), t.Null()])),
  conduit_committee_street2: t.Optional(t.Union([t.String(), t.Null()])),
  conduit_committee_zip: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  cycle: t.Optional(t.Union([t.Number(), t.Null()])),
  direct_candidate_support_activity_indicator: t.Optional(t.Union([t.String(), t.Null()])),
  disbursement_amount: t.Optional(t.Union([t.Number(), t.Null()])),
  disbursement_type: t.Optional(t.Union([t.String(), t.Null()])),
  disbursement_type_full: t.Optional(t.Union([t.String(), t.Null()])),
  entity_type: t.Optional(t.Union([t.String(), t.Null()])),
  entity_type_desc: t.Optional(t.Union([t.String(), t.Null()])),
  event_amount_year_to_date: t.Optional(t.Union([t.Number(), t.Null()])),
  event_purpose_category_type: t.Optional(t.Union([t.String(), t.Null()])),
  event_purpose_category_type_full: t.Optional(t.Union([t.String(), t.Null()])),
  event_purpose_date: t.Optional(t.Union([t.Date(), t.Null()])),
  event_purpose_description: t.Optional(t.Union([t.String(), t.Null()])),
  event_purpose_name: t.Optional(t.Union([t.String(), t.Null()])),
  exempt_activity_indicator: t.Optional(t.Union([t.String(), t.Null()])),
  federal_share: t.Optional(t.Union([t.Number(), t.Null()])),
  file_number: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  filer_committee_name: t.Optional(t.Union([t.String(), t.Null()])),
  filing_form: t.Optional(t.Union([t.String(), t.Null()])),
  fundraising_activity_indicator: t.Optional(t.Union([t.String(), t.Null()])),
  general_voter_drive_activity_indicator: t.Optional(t.Union([t.String(), t.Null()])),
  image_number: t.Optional(t.String()),
  line_number: t.Optional(t.Union([t.String(), t.Null()])),
  link_id: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  load_date: t.Optional(t.Union([t.Date(), t.Null()])),
  memo_code: t.Optional(t.Union([t.String(), t.Null()])),
  memo_code_description: t.Optional(t.Union([t.String(), t.Null()])),
  memo_text: t.Optional(t.Union([t.String(), t.Null()])),
  nonfederal_share: t.Optional(t.Union([t.Number(), t.Null()])),
  original_sub_id: t.Optional(t.String()),
  payee_city: t.Optional(t.Union([t.String(), t.Null()])),
  payee_first_name: t.Optional(t.Union([t.String(), t.Null()])),
  payee_last_name: t.Optional(t.Union([t.String(), t.Null()])),
  payee_middle_name: t.Optional(t.Union([t.String(), t.Null()])),
  payee_name: t.Optional(t.Union([t.String(), t.Null()])),
  payee_prefix: t.Optional(t.Union([t.String(), t.Null()])),
  payee_state: t.Optional(t.Union([t.String(), t.Null()])),
  payee_suffix: t.Optional(t.Union([t.String(), t.Null()])),
  payee_zip: t.Optional(t.Union([t.String(), t.Null()])),
  published_committee_reference_parity_check: t.Optional(t.Union([t.String(), t.Null()])),
  report_type: t.Optional(t.Union([t.String(), t.Null()])),
  report_year: t.Optional(t.Union([t.Number(), t.Null()])),
  schedule_type: t.Optional(t.Union([t.String(), t.Null()])),
  schedule_type_full: t.Optional(t.Union([t.String(), t.Null()])),
  sub_id: t.Optional(t.String()),
  transaction_id: t.Optional(t.Union([t.String(), t.Null()])),
})

export const ScheduleH4PageSchema = t.Object({
  pagination: t.Optional(SeekInfoSchema),
  results: t.Optional(t.Array(ScheduleH4Schema)),
})

export const StateElectionOfficeInfoSchema = t.Object({
  address_line1: t.Optional(t.Union([t.String(), t.Null()])),
  address_line2: t.Optional(t.Union([t.String(), t.Null()])),
  city: t.Optional(t.Union([t.String(), t.Null()])),
  email: t.Optional(t.Union([t.String(), t.Null()])),
  fax_number: t.Optional(t.Union([t.String(), t.Null()])),
  mailing_address1: t.Optional(t.Union([t.String(), t.Null()])),
  mailing_address2: t.Optional(t.Union([t.String(), t.Null()])),
  mailing_city: t.Optional(t.Union([t.String(), t.Null()])),
  mailing_state: t.Optional(t.Union([t.String(), t.Null()])),
  mailing_zipcode: t.Optional(t.Union([t.String(), t.Null()])),
  office_name: t.Optional(t.Union([t.String(), t.Null()])),
  office_type: t.String(),
  primary_phone_number: t.Optional(t.Union([t.String(), t.Null()])),
  secondary_phone_number: t.Optional(t.Union([t.String(), t.Null()])),
  state: t.String(),
  state_full_name: t.Optional(t.Union([t.String(), t.Null()])),
  website_url1: t.Optional(t.Union([t.String(), t.Null()])),
  website_url2: t.Optional(t.Union([t.String(), t.Null()])),
  zip_code: t.Optional(t.Union([t.String(), t.Null()])),
})

export const StateElectionOfficeInfoPageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(StateElectionOfficeInfoSchema)),
})

export const TotalByOfficeSchema = t.Object({
  election_year: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  office: t.Optional(t.String()),
  total_disbursements: t.Optional(t.Number()),
  total_individual_itemized_contributions: t.Optional(t.Number()),
  total_other_political_committee_contributions: t.Optional(t.Number()),
  total_receipts: t.Optional(t.Number()),
  total_transfers_from_other_authorized_committee: t.Optional(t.Number()),
})

export const TotalByOfficeByPartySchema = t.Object({
  election_year: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  office: t.Optional(t.String()),
  party: t.Optional(t.String()),
  total_disbursements: t.Optional(t.Number()),
  total_receipts: t.Optional(t.Number()),
})

export const TotalByOfficeByPartyPageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(TotalByOfficeByPartySchema)),
})

export const TotalByOfficePageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(TotalByOfficeSchema)),
})

export const TotalsCommitteeSchema = t.Object({
  affiliated_committee_name: t.Optional(
    t.Union([
      t.String({
        maxLength: 100,
        description: '\nAffiliated committee or connected organization\n',
      }),
      t.Null(),
    ]),
  ),
  candidate_ids: t.Optional(
    t.Union([
      t.Array(t.String(), {
        description:
          '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
      }),
      t.Null(),
    ]),
  ),
  cash_on_hand_end_period: t.Optional(t.Number()),
  city: t.Optional(
    t.Union([
      t.String({ maxLength: 50, description: '\nCity of committee as reported on the Form 1\n' }),
      t.Null(),
    ]),
  ),
  committee_id: t.String({
    description:
      "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  }),
  committee_type: t.Optional(
    t.Union([
      t.String({
        maxLength: 1,
        description:
          'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
      }),
      t.Null(),
    ]),
  ),
  committee_type_full: t.Optional(
    t.Union([
      t.String({
        maxLength: 50,
        description:
          'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
      }),
      t.Null(),
    ]),
  ),
  cycle: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description:
      '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
  }),
  cycles: t.Optional(
    t.Union([
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
      }),
      t.Null(),
    ]),
  ),
  cycles_has_activity: t.Optional(
    t.Union([
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1), and the committee has filling activity during the cycle\n',
      }),
      t.Null(),
    ]),
  ),
  cycles_has_financial: t.Optional(
    t.Union([
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          "\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s), and the committee files the financial reports\n('F3', 'F3X', 'F3P', 'F3L', 'F4', 'F5', 'F7', 'F13') during this cycle.\n",
      }),
      t.Null(),
    ]),
  ),
  debts_owed_by_committee: t.Optional(t.Number()),
  designation: t.Optional(
    t.Union([
      t.String({
        maxLength: 1,
        description:
          'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
      }),
      t.Null(),
    ]),
  ),
  designation_full: t.Optional(
    t.Union([
      t.String({
        maxLength: 25,
        description:
          'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
      }),
      t.Null(),
    ]),
  ),
  disbursements: t.Optional(t.Number()),
  filing_frequency: t.Optional(
    t.Union([
      t.String({
        maxLength: 1,
        description:
          'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
      }),
      t.Null(),
    ]),
  ),
  first_f1_date: t.Optional(
    t.Union([
      t.Date({ description: "The day the FEC received the committee's first Form 1" }),
      t.Null(),
    ]),
  ),
  first_file_date: t.Optional(
    t.Union([
      t.Date({
        description:
          "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
      }),
      t.Null(),
    ]),
  ),
  independent_expenditures: t.Optional(t.Number()),
  is_active: t.Optional(
    t.Union([
      t.Boolean({ description: '\nTrue indicates that a committee is active.\n' }),
      t.Null(),
    ]),
  ),
  jfc_committee: t.Optional(
    t.Array(
      t.Object({
        joint_committee_id: t.Optional(
          t.Union([
            t.String({
              description:
                "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
            }),
            t.Null(),
          ]),
        ),
        joint_committee_name: t.Optional(
          t.Union([
            t.String({
              maxLength: 100,
              description:
                'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
            }),
            t.Null(),
          ]),
        ),
      }),
    ),
  ),
  last_cycle_has_activity: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: '\nThe latest two year election cycle that the committee has filings\n',
      }),
      t.Null(),
    ]),
  ),
  last_cycle_has_financial: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "\nThe latest two year election cycle that the committee files the financial reports\n('F3', 'F3X', 'F3P', 'F3L', 'F4', 'F5', 'F7', 'F13').\n",
      }),
      t.Null(),
    ]),
  ),
  last_f1_date: t.Optional(
    t.Union([
      t.Date({ description: "The day the FEC received the committee's most recent Form 1" }),
      t.Null(),
    ]),
  ),
  last_file_date: t.Optional(
    t.Union([
      t.Date({ description: "The day the FEC received the committee's most recent filing" }),
      t.Null(),
    ]),
  ),
  name: t.Optional(
    t.Union([
      t.String({
        maxLength: 100,
        description:
          'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
      }),
      t.Null(),
    ]),
  ),
  organization_type: t.Optional(
    t.Union([
      t.String({
        maxLength: 1,
        description:
          'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
      }),
      t.Null(),
    ]),
  ),
  organization_type_full: t.Optional(
    t.Union([
      t.String({
        maxLength: 100,
        description:
          'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
      }),
      t.Null(),
    ]),
  ),
  party: t.Optional(
    t.Union([
      t.String({
        maxLength: 3,
        description:
          'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
      }),
      t.Null(),
    ]),
  ),
  party_full: t.Optional(
    t.Union([
      t.String({
        maxLength: 50,
        description:
          'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
      }),
      t.Null(),
    ]),
  ),
  receipts: t.Optional(t.Number()),
  state: t.Optional(
    t.Union([
      t.String({
        maxLength: 2,
        description: "\nState of the committee's address as filed on the Form 1\n",
      }),
      t.Null(),
    ]),
  ),
  state_full: t.Optional(
    t.Union([
      t.String({ maxLength: 50, description: '\nState of committee as reported on the Form 1\n' }),
      t.Null(),
    ]),
  ),
  street_1: t.Optional(
    t.Union([
      t.String({
        maxLength: 50,
        description: '\nStreet address of committee as reported on the Form 1\n',
      }),
      t.Null(),
    ]),
  ),
  street_2: t.Optional(
    t.Union([
      t.String({
        maxLength: 50,
        description: '\nSecond line of street address of committee as reported on the Form 1\n',
      }),
      t.Null(),
    ]),
  ),
  treasurer_name: t.Optional(
    t.Union([
      t.String({
        maxLength: 100,
        description:
          "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
      }),
      t.Null(),
    ]),
  ),
  zip: t.Optional(
    t.Union([
      t.String({
        maxLength: 9,
        description: '\nZip code of committee as reported on the Form 1\n',
      }),
      t.Null(),
    ]),
  ),
})

export const TotalsCommitteePageSchema = t.Object({
  pagination: t.Optional(OffsetInfoSchema),
  results: t.Optional(t.Array(TotalsCommitteeSchema)),
})
