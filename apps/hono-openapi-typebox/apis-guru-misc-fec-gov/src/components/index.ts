import { Type, type Static } from 'typebox'

export const AuditCandidateSearchSchema = Type.Object(
  { id: Type.Optional(Type.String()), name: Type.Optional(Type.String()) },
  { ref: 'AuditCandidateSearch' },
)

export type AuditCandidateSearch = Static<typeof AuditCandidateSearchSchema>

export const AuditCandidateSearchListSchema = Type.Object(
  { results: Type.Optional(Type.Array(AuditCandidateSearchSchema)) },
  { ref: 'AuditCandidateSearchList' },
)

export type AuditCandidateSearchList = Static<typeof AuditCandidateSearchListSchema>

export const AuditCaseSubCategorySchema = Type.Object(
  {
    sub_category_id: Type.Optional(Type.String()),
    sub_category_name: Type.Optional(Type.String()),
  },
  { ref: 'AuditCaseSubCategory' },
)

export type AuditCaseSubCategory = Static<typeof AuditCaseSubCategorySchema>

export const AuditCaseCategoryRelationSchema = Type.Object(
  {
    primary_category_id: Type.Optional(Type.String()),
    primary_category_name: Type.Optional(Type.String()),
    sub_category_list: Type.Optional(Type.Array(AuditCaseSubCategorySchema)),
  },
  { ref: 'AuditCaseCategoryRelation' },
)

export type AuditCaseCategoryRelation = Static<typeof AuditCaseCategoryRelationSchema>

export const AuditCaseSchema = Type.Object(
  {
    audit_case_id: Type.Optional(Type.String()),
    audit_id: Type.Optional(Type.Integer()),
    candidate_id: Type.Optional(Type.String()),
    candidate_name: Type.Optional(Type.String()),
    committee_description: Type.Optional(Type.String()),
    committee_designation: Type.Optional(Type.String()),
    committee_id: Type.Optional(Type.String()),
    committee_name: Type.Optional(Type.String()),
    committee_type: Type.Optional(Type.String()),
    cycle: Type.Optional(Type.Integer()),
    far_release_date: Type.Optional(Type.String({ format: 'date' })),
    link_to_report: Type.Optional(
      Type.Union([
        Type.String({ description: '\nURL for retrieving the PDF document\n' }),
        Type.Null(),
      ]),
    ),
    primary_category_list: Type.Optional(Type.Array(AuditCaseCategoryRelationSchema)),
  },
  { ref: 'AuditCase' },
)

export type AuditCase = Static<typeof AuditCaseSchema>

export const OffsetInfoSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer()),
    page: Type.Optional(Type.Integer()),
    pages: Type.Optional(Type.Integer()),
    per_page: Type.Optional(Type.Integer()),
  },
  { ref: 'OffsetInfo' },
)

export type OffsetInfo = Static<typeof OffsetInfoSchema>

export const AuditCaseCategoryRelationPageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(AuditCaseCategoryRelationSchema)),
  },
  { ref: 'AuditCaseCategoryRelationPage' },
)

export type AuditCaseCategoryRelationPage = Static<typeof AuditCaseCategoryRelationPageSchema>

export const AuditCasePageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(AuditCaseSchema)),
  },
  { ref: 'AuditCasePage' },
)

export type AuditCasePage = Static<typeof AuditCasePageSchema>

export const AuditCaseSubCategoryPageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(AuditCaseSubCategorySchema)),
  },
  { ref: 'AuditCaseSubCategoryPage' },
)

export type AuditCaseSubCategoryPage = Static<typeof AuditCaseSubCategoryPageSchema>

export const AuditCategoryRelationSchema = Type.Object(
  {
    sub_category_id: Type.Optional(Type.String()),
    sub_category_name: Type.Optional(Type.String()),
  },
  { ref: 'AuditCategoryRelation' },
)

export type AuditCategoryRelation = Static<typeof AuditCategoryRelationSchema>

export const AuditCategorySchema = Type.Object(
  {
    primary_category_id: Type.Optional(Type.String()),
    primary_category_name: Type.Optional(Type.String()),
    sub_category_list: Type.Optional(Type.Array(AuditCategoryRelationSchema)),
  },
  { ref: 'AuditCategory' },
)

export type AuditCategory = Static<typeof AuditCategorySchema>

export const AuditCategoryPageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(AuditCategorySchema)),
  },
  { ref: 'AuditCategoryPage' },
)

export type AuditCategoryPage = Static<typeof AuditCategoryPageSchema>

export const AuditCategoryRelationPageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(AuditCategoryRelationSchema)),
  },
  { ref: 'AuditCategoryRelationPage' },
)

export type AuditCategoryRelationPage = Static<typeof AuditCategoryRelationPageSchema>

export const AuditCommitteeSearchSchema = Type.Object(
  { id: Type.Optional(Type.String()), name: Type.Optional(Type.String()) },
  { ref: 'AuditCommitteeSearch' },
)

export type AuditCommitteeSearch = Static<typeof AuditCommitteeSearchSchema>

export const AuditCommitteeSearchListSchema = Type.Object(
  { results: Type.Optional(Type.Array(AuditCommitteeSearchSchema)) },
  { ref: 'AuditCommitteeSearchList' },
)

export type AuditCommitteeSearchList = Static<typeof AuditCommitteeSearchListSchema>

export const AuditPrimaryCategorySchema = Type.Object(
  {
    primary_category_id: Type.Optional(Type.String()),
    primary_category_name: Type.Optional(Type.String()),
  },
  { ref: 'AuditPrimaryCategory' },
)

export type AuditPrimaryCategory = Static<typeof AuditPrimaryCategorySchema>

export const AuditPrimaryCategoryPageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(AuditPrimaryCategorySchema)),
  },
  { ref: 'AuditPrimaryCategoryPage' },
)

export type AuditPrimaryCategoryPage = Static<typeof AuditPrimaryCategoryPageSchema>

export const BaseF3FilingSchema = Type.Object(
  {
    amended_address: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    amended_by: Type.Optional(Type.Integer()),
    amendment: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    amendment_chain: Type.Optional(Type.Array(Type.Integer())),
    beginning_image_number: Type.Optional(Type.String()),
    candidate_first_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_last_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_middle_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_name: Type.Optional(Type.String()),
    candidate_prefix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_suffix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    cash_on_hand_beginning_period: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    city: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    committee_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
        }),
        Type.Null(),
      ]),
    ),
    committee_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
        }),
        Type.Null(),
      ]),
    ),
    coverage_end_date: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    coverage_start_date: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    csv_url: Type.Optional(Type.String()),
    district: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    document_description: Type.Optional(Type.String()),
    election_date: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    election_state: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    f3z1: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    fec_file_id: Type.Optional(Type.String()),
    fec_url: Type.Optional(Type.String()),
    file_number: Type.Optional(Type.Integer()),
    general_election: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    is_amended: Type.Optional(Type.Boolean()),
    most_recent: Type.Optional(Type.Boolean()),
    most_recent_filing: Type.Optional(Type.Integer()),
    pdf_url: Type.Optional(Type.String()),
    prefix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    primary_election: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    receipt_date: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    report: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    report_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    report_year: Type.Optional(Type.Integer()),
    rpt_pgi: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Election type \nConvention, Primary,\nGeneral, Special,\nRunoff etc.\n',
        }),
        Type.Null(),
      ]),
    ),
    runoff_election: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sign_date: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    special_election: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    state: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    street_1: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    street_2: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    suffix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    summary_lines: Type.Optional(Type.String()),
    treasurer_first_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    treasurer_last_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    treasurer_middle_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    treasurer_name: Type.Optional(Type.String()),
    zip: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'BaseF3Filing' },
)

export type BaseF3Filing = Static<typeof BaseF3FilingSchema>

export const BaseF3FilingPageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(BaseF3FilingSchema)),
  },
  { ref: 'BaseF3FilingPage' },
)

export type BaseF3FilingPage = Static<typeof BaseF3FilingPageSchema>

export const BaseF3PFilingSchema = Type.Object(
  {
    amended_by: Type.Optional(Type.Integer()),
    amendment: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    amendment_chain: Type.Optional(Type.Array(Type.Integer())),
    beginning_image_number: Type.Optional(Type.String()),
    cash_on_hand_beginning_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    cash_on_hand_end_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    city: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    committee_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
        }),
        Type.Null(),
      ]),
    ),
    committee_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
        }),
        Type.Null(),
      ]),
    ),
    coverage_end_date: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    coverage_start_date: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    csv_url: Type.Optional(Type.String()),
    debts_owed_by_committee: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    debts_owed_to_committee: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    document_description: Type.Optional(Type.String()),
    election_date: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    election_state: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    expenditure_subject_to_limits: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    fec_file_id: Type.Optional(Type.String()),
    fec_url: Type.Optional(Type.String()),
    file_number: Type.Optional(Type.Integer()),
    general_election: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    is_amended: Type.Optional(Type.Boolean()),
    most_recent: Type.Optional(Type.Boolean()),
    most_recent_filing: Type.Optional(Type.Integer()),
    net_contributions_cycle_to_date: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    net_operating_expenditures_cycle_to_date: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    pdf_url: Type.Optional(Type.String()),
    prefix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    primary_election: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    receipt_date: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    report: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    report_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    report_year: Type.Optional(Type.Integer()),
    rpt_pgi: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Election type \nConvention, Primary,\nGeneral, Special,\nRunoff etc.\n',
        }),
        Type.Null(),
      ]),
    ),
    sign_date: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    state: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    street_1: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    street_2: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    subtotal_summary_period: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    suffix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    summary_lines: Type.Optional(Type.String()),
    treasurer_first_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    treasurer_last_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    treasurer_middle_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    treasurer_name: Type.Optional(Type.String()),
    zip: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'BaseF3PFiling' },
)

export type BaseF3PFiling = Static<typeof BaseF3PFilingSchema>

export const BaseF3PFilingPageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(BaseF3PFilingSchema)),
  },
  { ref: 'BaseF3PFilingPage' },
)

export type BaseF3PFilingPage = Static<typeof BaseF3PFilingPageSchema>

export const BaseF3XFilingSchema = Type.Object(
  {
    amend_address: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    amended_by: Type.Optional(Type.Integer()),
    amendment: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    amendment_chain: Type.Optional(Type.Array(Type.Integer())),
    beginning_image_number: Type.Optional(Type.String()),
    city: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    committee_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
        }),
        Type.Null(),
      ]),
    ),
    committee_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
        }),
        Type.Null(),
      ]),
    ),
    coverage_end_date: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    coverage_start_date: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    csv_url: Type.Optional(Type.String()),
    document_description: Type.Optional(Type.String()),
    election_date: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    election_state: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    fec_file_id: Type.Optional(Type.String()),
    fec_url: Type.Optional(Type.String()),
    file_number: Type.Optional(Type.Integer()),
    is_amended: Type.Optional(Type.Boolean()),
    most_recent: Type.Optional(Type.Boolean()),
    most_recent_filing: Type.Optional(Type.Integer()),
    pdf_url: Type.Optional(Type.String()),
    qualified_multicandidate_committee: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    receipt_date: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    report: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    report_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    report_year: Type.Optional(Type.Integer()),
    rpt_pgi: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Election type \nConvention, Primary,\nGeneral, Special,\nRunoff etc.\n',
        }),
        Type.Null(),
      ]),
    ),
    sign_date: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    state: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    street_1: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    street_2: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    summary_lines: Type.Optional(Type.String()),
    zip: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'BaseF3XFiling' },
)

export type BaseF3XFiling = Static<typeof BaseF3XFilingSchema>

export const BaseF3XFilingPageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(BaseF3XFilingSchema)),
  },
  { ref: 'BaseF3XFilingPage' },
)

export type BaseF3XFilingPage = Static<typeof BaseF3XFilingPageSchema>

export const CCTotalsByCandidateSchema = Type.Object(
  {
    candidate_id: Type.Optional(Type.String()),
    cycle: Type.Optional(Type.Integer()),
    support_oppose_indicator: Type.Optional(Type.String()),
    total: Type.Optional(Type.Number()),
  },
  { ref: 'CCTotalsByCandidate' },
)

export type CCTotalsByCandidate = Static<typeof CCTotalsByCandidateSchema>

export const CCTotalsByCandidatePageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(CCTotalsByCandidateSchema)),
  },
  { ref: 'CCTotalsByCandidatePage' },
)

export type CCTotalsByCandidatePage = Static<typeof CCTotalsByCandidatePageSchema>

export const CalendarDateSchema = Type.Object(
  {
    all_day: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    calendar_category_id: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            '\nEach type of event has a calendar category with an integer id. Options are: Open Meetings: 32, Executive Sessions: 39, Public Hearings: 40,\nConferences: 33, Roundtables: 34, Election Dates: 36, Federal Holidays: 37, FEA Periods: 38, Commission Meetings: 20,\nReporting Deadlines: 21, Conferences and Outreach: 22, AOs and Rules: 23, Other: 24, Quarterly: 25, Monthly: 26,\nPre and Post-Elections: 27, EC Periods:28, and IE Periods: 29\n',
        }),
        Type.Null(),
      ]),
    ),
    category: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '\nEach type of event has a calendar category with an integer id. Options are: Open Meetings: 32, Executive Sessions: 39, Public Hearings: 40,\nConferences: 33, Roundtables: 34, Election Dates: 36, Federal Holidays: 37, FEA Periods: 38, Commission Meetings: 20,\nReporting Deadlines: 21, Conferences and Outreach: 22, AOs and Rules: 23, Other: 24, Quarterly: 25, Monthly: 26,\nPre and Post-Elections: 27, EC Periods:28, and IE Periods: 29\n',
        }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(Type.String()),
    end_date: Type.Optional(Type.String()),
    event_id: Type.Optional(
      Type.Integer({
        description:
          'An unique ID for an event. Useful for downloading a single event to your calendar. This ID is not a permanent, persistent ID.',
      }),
    ),
    location: Type.Optional(
      Type.Union([Type.String({ description: '\nCan be state address or room.\n' }), Type.Null()]),
    ),
    start_date: Type.Optional(Type.String()),
    state: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            'The state field only applies to election dates and reporting deadlines, reporting periods and all other dates do not have the array of states to filter on',
        }),
        Type.Null(),
      ]),
    ),
    summary: Type.Optional(Type.String()),
    url: Type.Optional(
      Type.Union([Type.String({ description: '\nA url for that event\n' }), Type.Null()]),
    ),
  },
  { ref: 'CalendarDate' },
)

export type CalendarDate = Static<typeof CalendarDateSchema>

export const CalendarDatePageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(CalendarDateSchema)),
  },
  { ref: 'CalendarDatePage' },
)

export type CalendarDatePage = Static<typeof CalendarDatePageSchema>

export const CandidateSchema = Type.Object(
  {
    active_through: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Last year a candidate was active. This field is specific to the candidate_id so if the same person runs for another office, there may be a different record for them.',
        }),
        Type.Null(),
      ]),
    ),
    candidate_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
        }),
        Type.Null(),
      ]),
    ),
    candidate_inactive: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            ' Candidates who are actively seeking office. If no value is specified, all candidates\nare returned. When True is specified, only active candidates are returned. When False is\nspecified, only inactive candidates are returned.\n',
        }),
        Type.Null(),
      ]),
    ),
    candidate_status: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1,
          description:
            'One-letter code explaining if the candidate is:\n        - C present candidate\n        - F future candidate\n        - N not yet a candidate\n        - P prior candidate\n',
        }),
        Type.Null(),
      ]),
    ),
    cycles: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer(), {
          description:
            '\nTwo-year election cycle in which a candidate runs for office.\nCalculated from Form 2. The cycle begins with\nan odd year and is named for its ending, even year. This cycle follows\nthe traditional house election cycle and subdivides the presidential\nand Senate elections into comparable two-year blocks. To retrieve data for\nthe entire four years of a presidential term or six years of a senatorial term,\nyou will need the `election_full` flag.\n',
        }),
        Type.Null(),
      ]),
    ),
    district: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 2,
          description:
            'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
        }),
        Type.Null(),
      ]),
    ),
    district_number: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'One-letter code explaining if the candidate is:\n        - C present candidate\n        - F future candidate\n        - N not yet a candidate\n        - P prior candidate\n',
        }),
        Type.Null(),
      ]),
    ),
    election_districts: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
        }),
        Type.Null(),
      ]),
    ),
    election_years: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer(), { description: 'Years in which a candidate ran for office.' }),
        Type.Null(),
      ]),
    ),
    federal_funds_flag: Type.Optional(Type.Boolean()),
    first_file_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            "The day the FEC received the candidate's first filing. This is a F2 candidate registration.",
        }),
        Type.Null(),
      ]),
    ),
    has_raised_funds: Type.Optional(Type.Boolean()),
    inactive_election_years: Type.Optional(
      Type.Union([Type.Array(Type.Integer(), { description: 'inactive years' }), Type.Null()]),
    ),
    incumbent_challenge: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1,
          description:
            "One-letter code ('I', 'C', 'O') explaining if the candidate is an incumbent, a challenger, or if the seat is open.",
        }),
        Type.Null(),
      ]),
    ),
    incumbent_challenge_full: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 10,
          description:
            'Explains if the candidate is an incumbent, a challenger, or if the seat is open.',
        }),
        Type.Null(),
      ]),
    ),
    last_f2_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: "The day the FEC received the candidate's most recent Form 2",
        }),
        Type.Null(),
      ]),
    ),
    last_file_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: "The day the FEC received the candidate's most recent filing",
        }),
        Type.Null(),
      ]),
    ),
    load_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Date the information was loaded into the FEC systems. This can be affected by reseting systems and other factors, refer to receipt_date for the day that the FEC received the paper or electronic document. Keep in mind that paper filings take more time to process and there can be a lag between load_date and receipt_date. This field can be helpful to identify paper records that have been processed recently.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 100, description: 'Name of candidate running for office' }),
        Type.Null(),
      ]),
    ),
    office: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 1, description: 'Federal office candidate runs for: H, S or P' }),
        Type.Null(),
      ]),
    ),
    office_full: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 9,
          description: 'Federal office candidate runs for: House, Senate or presidential',
        }),
        Type.Null(),
      ]),
    ),
    party: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 3,
          description:
            'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
        }),
        Type.Null(),
      ]),
    ),
    party_full: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'Party affiliated with a candidate or committee',
        }),
        Type.Null(),
      ]),
    ),
    principal_committees: Type.Optional(
      Type.Array(
        Type.Object({
          affiliated_committee_name: Type.Optional(
            Type.Union([
              Type.String({
                maxLength: 100,
                description: '\nAffiliated committee or connected organization\n',
              }),
              Type.Null(),
            ]),
          ),
          candidate_ids: Type.Optional(
            Type.Union([
              Type.Array(Type.String(), {
                description:
                  '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
              }),
              Type.Null(),
            ]),
          ),
          committee_id: Type.String({
            description:
              "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
          }),
          committee_type: Type.Optional(
            Type.Union([
              Type.String({
                maxLength: 1,
                description:
                  'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
              }),
              Type.Null(),
            ]),
          ),
          committee_type_full: Type.Optional(
            Type.Union([
              Type.String({
                maxLength: 50,
                description:
                  'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
              }),
              Type.Null(),
            ]),
          ),
          cycles: Type.Optional(
            Type.Union([
              Type.Array(Type.Integer(), {
                description:
                  '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
              }),
              Type.Null(),
            ]),
          ),
          designation: Type.Optional(
            Type.Union([
              Type.String({
                maxLength: 1,
                description:
                  'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
              }),
              Type.Null(),
            ]),
          ),
          designation_full: Type.Optional(
            Type.Union([
              Type.String({
                maxLength: 25,
                description:
                  'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
              }),
              Type.Null(),
            ]),
          ),
          filing_frequency: Type.Optional(
            Type.Union([
              Type.String({
                maxLength: 1,
                description:
                  'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
              }),
              Type.Null(),
            ]),
          ),
          first_f1_date: Type.Optional(
            Type.Union([
              Type.String({
                format: 'date',
                description: "The day the FEC received the committee's first Form 1",
              }),
              Type.Null(),
            ]),
          ),
          first_file_date: Type.Optional(
            Type.Union([
              Type.String({
                format: 'date',
                description:
                  "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
              }),
              Type.Null(),
            ]),
          ),
          last_f1_date: Type.Optional(
            Type.Union([
              Type.String({
                format: 'date',
                description: "The day the FEC received the committee's most recent Form 1",
              }),
              Type.Null(),
            ]),
          ),
          last_file_date: Type.Optional(
            Type.Union([
              Type.String({
                format: 'date',
                description: "The day the FEC received the committee's most recent filing",
              }),
              Type.Null(),
            ]),
          ),
          name: Type.Optional(
            Type.Union([
              Type.String({
                maxLength: 100,
                description:
                  'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
              }),
              Type.Null(),
            ]),
          ),
          organization_type: Type.Optional(
            Type.Union([
              Type.String({
                maxLength: 1,
                description:
                  'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
              }),
              Type.Null(),
            ]),
          ),
          organization_type_full: Type.Optional(
            Type.Union([
              Type.String({
                maxLength: 100,
                description:
                  'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
              }),
              Type.Null(),
            ]),
          ),
          party: Type.Optional(
            Type.Union([
              Type.String({
                maxLength: 3,
                description:
                  'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
              }),
              Type.Null(),
            ]),
          ),
          party_full: Type.Optional(
            Type.Union([
              Type.String({
                maxLength: 50,
                description:
                  'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
              }),
              Type.Null(),
            ]),
          ),
          state: Type.Optional(
            Type.Union([
              Type.String({
                maxLength: 2,
                description: "\nState of the committee's address as filed on the Form 1\n",
              }),
              Type.Null(),
            ]),
          ),
          treasurer_name: Type.Optional(
            Type.Union([
              Type.String({
                maxLength: 100,
                description:
                  "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
              }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    state: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 2,
          description: 'US state or territory where a candidate runs for office',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Candidate' },
)

export type Candidate = Static<typeof CandidateSchema>

export const CandidateCommitteeTotalsHouseSenateSchema = Type.Object(
  {
    all_other_loans: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    candidate_contribution: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    candidate_election_year: Type.Integer({
      description:
        '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
    }),
    candidate_id: Type.String({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
    }),
    contribution_refunds: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    contributions: Type.Optional(
      Type.Union([Type.Number({ description: 'Contribution' }), Type.Null()]),
    ),
    coverage_end_date: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    coverage_start_date: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    cycle: Type.Integer({
      description:
        '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
    }),
    disbursements: Type.Optional(
      Type.Union([Type.Number({ description: 'Disbursements' }), Type.Null()]),
    ),
    election_full: Type.Boolean(),
    exempt_legal_accounting_disbursement: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    federal_funds: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    fundraising_disbursements: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    individual_contributions: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    individual_itemized_contributions: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less.',
        }),
        Type.Null(),
      ]),
    ),
    individual_unitemized_contributions: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total.',
        }),
        Type.Null(),
      ]),
    ),
    last_beginning_image_number: Type.Optional(Type.String()),
    last_cash_on_hand_end_period: Type.Optional(Type.Number()),
    last_debts_owed_by_committee: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    last_debts_owed_to_committee: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    last_net_contributions: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    last_net_operating_expenditures: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    last_report_type_full: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    last_report_year: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    loan_repayments: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    loan_repayments_candidate_loans: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    loan_repayments_other_loans: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    loans: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    loans_made_by_candidate: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    net_contributions: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    net_operating_expenditures: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    offsets_to_fundraising_expenditures: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    offsets_to_legal_accounting: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    offsets_to_operating_expenditures: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    operating_expenditures: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    other_disbursements: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    other_political_committee_contributions: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    other_receipts: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    political_party_committee_contributions: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    receipts: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    refunded_individual_contributions: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    refunded_other_political_committee_contributions: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    refunded_political_party_committee_contributions: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    total_offsets_to_operating_expenditures: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    transaction_coverage_date: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    transfers_from_other_authorized_committee: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    transfers_to_other_authorized_committee: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
  },
  { ref: 'CandidateCommitteeTotalsHouseSenate' },
)

export type CandidateCommitteeTotalsHouseSenate = Static<
  typeof CandidateCommitteeTotalsHouseSenateSchema
>

export const CandidateCommitteeTotalsHouseSenatePageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(CandidateCommitteeTotalsHouseSenateSchema)),
  },
  { ref: 'CandidateCommitteeTotalsHouseSenatePage' },
)

export type CandidateCommitteeTotalsHouseSenatePage = Static<
  typeof CandidateCommitteeTotalsHouseSenatePageSchema
>

export const CandidateCommitteeTotalsPresidentialSchema = Type.Object(
  {
    candidate_contribution: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    candidate_election_year: Type.Integer({
      description:
        '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
    }),
    candidate_id: Type.String({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
    }),
    contribution_refunds: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    contributions: Type.Optional(
      Type.Union([Type.Number({ description: 'Contribution' }), Type.Null()]),
    ),
    coverage_end_date: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    coverage_start_date: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    cycle: Type.Integer({
      description:
        '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
    }),
    disbursements: Type.Optional(
      Type.Union([Type.Number({ description: 'Disbursements' }), Type.Null()]),
    ),
    election_full: Type.Boolean(),
    exempt_legal_accounting_disbursement: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    federal_funds: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    fundraising_disbursements: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    individual_contributions: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    individual_itemized_contributions: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less.',
        }),
        Type.Null(),
      ]),
    ),
    individual_unitemized_contributions: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total.',
        }),
        Type.Null(),
      ]),
    ),
    last_beginning_image_number: Type.Optional(Type.String()),
    last_cash_on_hand_end_period: Type.Optional(Type.Number()),
    last_debts_owed_by_committee: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    last_debts_owed_to_committee: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    last_report_type_full: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    last_report_year: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    loan_repayments_made: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    loans_received: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    loans_received_from_candidate: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    net_contributions: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    net_operating_expenditures: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    offsets_to_fundraising_expenditures: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    offsets_to_legal_accounting: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    offsets_to_operating_expenditures: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    operating_expenditures: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    other_disbursements: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    other_loans_received: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    other_political_committee_contributions: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    other_receipts: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    political_party_committee_contributions: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    receipts: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    refunded_individual_contributions: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    refunded_other_political_committee_contributions: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    refunded_political_party_committee_contributions: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    repayments_loans_made_by_candidate: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    repayments_other_loans: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    total_offsets_to_operating_expenditures: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    transaction_coverage_date: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    transfers_from_affiliated_committee: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    transfers_to_other_authorized_committee: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
  },
  { ref: 'CandidateCommitteeTotalsPresidential' },
)

export type CandidateCommitteeTotalsPresidential = Static<
  typeof CandidateCommitteeTotalsPresidentialSchema
>

export const CandidateCommitteeTotalsPresidentialPageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(CandidateCommitteeTotalsPresidentialSchema)),
  },
  { ref: 'CandidateCommitteeTotalsPresidentialPage' },
)

export type CandidateCommitteeTotalsPresidentialPage = Static<
  typeof CandidateCommitteeTotalsPresidentialPageSchema
>

export const CandidateDetailSchema = Type.Object(
  {
    active_through: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Last year a candidate was active. This field is specific to the candidate_id so if the same person runs for another office, there may be a different record for them.',
        }),
        Type.Null(),
      ]),
    ),
    address_city: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description: "City of candidate's address, as reported on their Form 2.",
        }),
        Type.Null(),
      ]),
    ),
    address_state: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 2,
          description: "State of candidate's address, as reported on their Form 2.",
        }),
        Type.Null(),
      ]),
    ),
    address_street_1: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 200,
          description: "Street of candidate's address, as reported on their Form 2.",
        }),
        Type.Null(),
      ]),
    ),
    address_street_2: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 200,
          description:
            "Additional street information of candidate's address, as reported on their Form 2.",
        }),
        Type.Null(),
      ]),
    ),
    address_zip: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 10,
          description: "Zip code of candidate's address, as reported on their Form 2.",
        }),
        Type.Null(),
      ]),
    ),
    candidate_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
        }),
        Type.Null(),
      ]),
    ),
    candidate_inactive: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'True indicates that a candidate is inactive.' }),
        Type.Null(),
      ]),
    ),
    candidate_status: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1,
          description:
            'One-letter code explaining if the candidate is:\n        - C present candidate\n        - F future candidate\n        - N not yet a candidate\n        - P prior candidate\n',
        }),
        Type.Null(),
      ]),
    ),
    cycles: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer(), {
          description:
            '\nTwo-year election cycle in which a candidate runs for office.\nCalculated from Form 2. The cycle begins with\nan odd year and is named for its ending, even year. This cycle follows\nthe traditional house election cycle and subdivides the presidential\nand Senate elections into comparable two-year blocks. To retrieve data for\nthe entire four years of a presidential term or six years of a senatorial term,\nyou will need the `election_full` flag.\n',
        }),
        Type.Null(),
      ]),
    ),
    district: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 2,
          description:
            'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
        }),
        Type.Null(),
      ]),
    ),
    district_number: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'One-letter code explaining if the candidate is:\n        - C present candidate\n        - F future candidate\n        - N not yet a candidate\n        - P prior candidate\n',
        }),
        Type.Null(),
      ]),
    ),
    election_districts: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
        }),
        Type.Null(),
      ]),
    ),
    election_years: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer(), { description: 'Years in which a candidate ran for office.' }),
        Type.Null(),
      ]),
    ),
    federal_funds_flag: Type.Optional(Type.Boolean()),
    first_file_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            "The day the FEC received the candidate's first filing. This is a F2 candidate registration.",
        }),
        Type.Null(),
      ]),
    ),
    flags: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    has_raised_funds: Type.Optional(Type.Boolean()),
    incumbent_challenge: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1,
          description:
            "One-letter code ('I', 'C', 'O') explaining if the candidate is an incumbent, a challenger, or if the seat is open.",
        }),
        Type.Null(),
      ]),
    ),
    incumbent_challenge_full: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 10,
          description:
            'Explains if the candidate is an incumbent, a challenger, or if the seat is open.',
        }),
        Type.Null(),
      ]),
    ),
    last_f2_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: "The day the FEC received the candidate's most recent Form 2",
        }),
        Type.Null(),
      ]),
    ),
    last_file_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: "The day the FEC received the candidate's most recent filing",
        }),
        Type.Null(),
      ]),
    ),
    load_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Date the information was loaded into the FEC systems. This can be affected by reseting systems and other factors, refer to receipt_date for the day that the FEC received the paper or electronic document. Keep in mind that paper filings take more time to process and there can be a lag between load_date and receipt_date. This field can be helpful to identify paper records that have been processed recently.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 100, description: 'Name of candidate running for office' }),
        Type.Null(),
      ]),
    ),
    office: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 1, description: 'Federal office candidate runs for: H, S or P' }),
        Type.Null(),
      ]),
    ),
    office_full: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 9,
          description: 'Federal office candidate runs for: House, Senate or presidential',
        }),
        Type.Null(),
      ]),
    ),
    party: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 3,
          description:
            'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
        }),
        Type.Null(),
      ]),
    ),
    party_full: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'Party affiliated with a candidate or committee',
        }),
        Type.Null(),
      ]),
    ),
    state: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 2,
          description: 'US state or territory where a candidate runs for office',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'CandidateDetail' },
)

export type CandidateDetail = Static<typeof CandidateDetailSchema>

export const CandidateDetailPageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(CandidateDetailSchema)),
  },
  { ref: 'CandidateDetailPage' },
)

export type CandidateDetailPage = Static<typeof CandidateDetailPageSchema>

export const CandidateFlagsSchema = Type.Object(
  {
    candidate_id: Type.String({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
    }),
    federal_funds_flag: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'A boolean the describes if a presidential candidate has accepted federal funds. The flag will be false for House and Senate candidates.',
        }),
        Type.Null(),
      ]),
    ),
    has_raised_funds: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            "A boolean that describes if a candidate's committee has ever received any receipts for their campaign for this particular office. (Candidates have separate candidate IDs for each office.)",
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'CandidateFlags' },
)

export type CandidateFlags = Static<typeof CandidateFlagsSchema>

export const CandidateFlagsPageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(CandidateFlagsSchema)),
  },
  { ref: 'CandidateFlagsPage' },
)

export type CandidateFlagsPage = Static<typeof CandidateFlagsPageSchema>

export const CandidateHistorySchema = Type.Object(
  {
    active_through: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Last year a candidate was active. This field is specific to the candidate_id so if the same person runs for another office, there may be a different record for them.',
        }),
        Type.Null(),
      ]),
    ),
    address_city: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description: "City of candidate's address, as reported on their Form 2.",
        }),
        Type.Null(),
      ]),
    ),
    address_state: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 2,
          description: "State of candidate's address, as reported on their Form 2.",
        }),
        Type.Null(),
      ]),
    ),
    address_street_1: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 200,
          description: "Street of candidate's address, as reported on their Form 2.",
        }),
        Type.Null(),
      ]),
    ),
    address_street_2: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 200,
          description:
            "Additional street information of candidate's address, as reported on their Form 2.",
        }),
        Type.Null(),
      ]),
    ),
    address_zip: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 10,
          description: "Zip code of candidate's address, as reported on their Form 2.",
        }),
        Type.Null(),
      ]),
    ),
    candidate_election_year: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'The last year of the cycle for this election.' }),
        Type.Null(),
      ]),
    ),
    candidate_id: Type.String({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
    }),
    candidate_inactive: Type.Optional(
      Type.Union([
        Type.Boolean({ description: '\nTrue indicates that a candidate is inactive.\n' }),
        Type.Null(),
      ]),
    ),
    candidate_status: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1,
          description:
            'One-letter code explaining if the candidate is:\n        - C present candidate\n        - F future candidate\n        - N not yet a candidate\n        - P prior candidate\n',
        }),
        Type.Null(),
      ]),
    ),
    cycles: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer(), {
          description:
            '\nTwo-year election cycle in which a candidate runs for office.\nCalculated from Form 2. The cycle begins with\nan odd year and is named for its ending, even year. This cycle follows\nthe traditional house election cycle and subdivides the presidential\nand Senate elections into comparable two-year blocks. To retrieve data for\nthe entire four years of a presidential term or six years of a senatorial term,\nyou will need the `election_full` flag.\n',
        }),
        Type.Null(),
      ]),
    ),
    district: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 2,
          description:
            'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
        }),
        Type.Null(),
      ]),
    ),
    district_number: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'One-letter code explaining if the candidate is:\n        - C present candidate\n        - F future candidate\n        - N not yet a candidate\n        - P prior candidate\n',
        }),
        Type.Null(),
      ]),
    ),
    election_districts: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
        }),
        Type.Null(),
      ]),
    ),
    election_years: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer(), { description: 'Years in which a candidate ran for office.' }),
        Type.Null(),
      ]),
    ),
    fec_cycles_in_election: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer(), {
          description: 'FEC cycles are included in candidate election years.',
        }),
        Type.Null(),
      ]),
    ),
    first_file_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            "The day the FEC received the candidate's first filing. This is a F2 candidate registration.",
        }),
        Type.Null(),
      ]),
    ),
    flags: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    incumbent_challenge: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1,
          description:
            "One-letter code ('I', 'C', 'O') explaining if the candidate is an incumbent, a challenger, or if the seat is open.",
        }),
        Type.Null(),
      ]),
    ),
    incumbent_challenge_full: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 10,
          description:
            'Explains if the candidate is an incumbent, a challenger, or if the seat is open.',
        }),
        Type.Null(),
      ]),
    ),
    last_f2_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: "The day the FEC received the candidate's most recent Form 2",
        }),
        Type.Null(),
      ]),
    ),
    last_file_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: "The day the FEC received the candidate's most recent filing",
        }),
        Type.Null(),
      ]),
    ),
    load_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Date the information was loaded into the FEC systems. This can be affected by reseting systems and other factors, refer to receipt_date for the day that the FEC received the paper or electronic document. Keep in mind that paper filings take more time to process and there can be a lag between load_date and receipt_date. This field can be helpful to identify paper records that have been processed recently.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 100, description: 'Name of candidate running for office' }),
        Type.Null(),
      ]),
    ),
    office: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 1, description: 'Federal office candidate runs for: H, S or P' }),
        Type.Null(),
      ]),
    ),
    office_full: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 9,
          description: 'Federal office candidate runs for: House, Senate or presidential',
        }),
        Type.Null(),
      ]),
    ),
    party: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 3,
          description:
            'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
        }),
        Type.Null(),
      ]),
    ),
    party_full: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'Party affiliated with a candidate or committee',
        }),
        Type.Null(),
      ]),
    ),
    rounded_election_years: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer(), {
          description: 'Rounded election years in which a candidate ran for office',
        }),
        Type.Null(),
      ]),
    ),
    state: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 2,
          description: 'US state or territory where a candidate runs for office',
        }),
        Type.Null(),
      ]),
    ),
    two_year_period: Type.Integer({
      description:
        '\nTwo-year election cycle in which a candidate runs for office.\nCalculated from Form 2. The cycle begins with\nan odd year and is named for its ending, even year. This cycle follows\nthe traditional house election cycle and subdivides the presidential\nand Senate elections into comparable two-year blocks. To retrieve data for\nthe entire four years of a presidential term or six years of a senatorial term,\nyou will need the `election_full` flag.\n',
    }),
  },
  { ref: 'CandidateHistory' },
)

export type CandidateHistory = Static<typeof CandidateHistorySchema>

export const CandidateHistoryPageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(CandidateHistorySchema)),
  },
  { ref: 'CandidateHistoryPage' },
)

export type CandidateHistoryPage = Static<typeof CandidateHistoryPageSchema>

export const CandidateHistoryTotalSchema = Type.Object(
  {
    active_through: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Last year a candidate was active. This field is specific to the candidate_id so if the same person runs for another office, there may be a different record for them.',
        }),
        Type.Null(),
      ]),
    ),
    address_city: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description: "City of candidate's address, as reported on their Form 2.",
        }),
        Type.Null(),
      ]),
    ),
    address_state: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 2,
          description: "State of candidate's address, as reported on their Form 2.",
        }),
        Type.Null(),
      ]),
    ),
    address_street_1: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 200,
          description: "Street of candidate's address, as reported on their Form 2.",
        }),
        Type.Null(),
      ]),
    ),
    address_street_2: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 200,
          description:
            "Additional street information of candidate's address, as reported on their Form 2.",
        }),
        Type.Null(),
      ]),
    ),
    address_zip: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 10,
          description: "Zip code of candidate's address, as reported on their Form 2.",
        }),
        Type.Null(),
      ]),
    ),
    candidate_election_year: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'The last year of the cycle for this election.' }),
        Type.Null(),
      ]),
    ),
    candidate_id: Type.String({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
    }),
    candidate_inactive: Type.Optional(
      Type.Union([
        Type.Boolean({ description: '\nTrue indicates that a candidate is inactive.\n' }),
        Type.Null(),
      ]),
    ),
    candidate_status: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1,
          description:
            'One-letter code explaining if the candidate is:\n        - C present candidate\n        - F future candidate\n        - N not yet a candidate\n        - P prior candidate\n',
        }),
        Type.Null(),
      ]),
    ),
    cash_on_hand_end_period: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Ending cash balance on the most recent filing' }),
        Type.Null(),
      ]),
    ),
    coverage_end_date: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: 'Ending date of the reporting period' }),
        Type.Null(),
      ]),
    ),
    coverage_start_date: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: 'Beginning date of the reporting period' }),
        Type.Null(),
      ]),
    ),
    cycle: Type.Integer({
      description:
        '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
    }),
    cycles: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer(), {
          description:
            '\nTwo-year election cycle in which a candidate runs for office.\nCalculated from Form 2. The cycle begins with\nan odd year and is named for its ending, even year. This cycle follows\nthe traditional house election cycle and subdivides the presidential\nand Senate elections into comparable two-year blocks. To retrieve data for\nthe entire four years of a presidential term or six years of a senatorial term,\nyou will need the `election_full` flag.\n',
        }),
        Type.Null(),
      ]),
    ),
    debts_owed_by_committee: Type.Optional(
      Type.Union([Type.Number({ description: 'Debts owed by the committee' }), Type.Null()]),
    ),
    disbursements: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    district: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 2,
          description:
            'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
        }),
        Type.Null(),
      ]),
    ),
    district_number: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'One-letter code explaining if the candidate is:\n        - C present candidate\n        - F future candidate\n        - N not yet a candidate\n        - P prior candidate\n',
        }),
        Type.Null(),
      ]),
    ),
    election_districts: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
        }),
        Type.Null(),
      ]),
    ),
    election_year: Type.Optional(Type.Integer({ description: 'Year of election' })),
    election_years: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer(), { description: 'Years in which a candidate ran for office.' }),
        Type.Null(),
      ]),
    ),
    fec_cycles_in_election: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer(), {
          description: 'FEC cycles are included in candidate election years.',
        }),
        Type.Null(),
      ]),
    ),
    federal_funds_flag: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'A boolean the describes if a presidential candidate has accepted federal funds. The flag will be false for House and Senate candidates.',
        }),
        Type.Null(),
      ]),
    ),
    first_file_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            "The day the FEC received the candidate's first filing. This is a F2 candidate registration.",
        }),
        Type.Null(),
      ]),
    ),
    flags: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    has_raised_funds: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            "A boolean that describes if a candidate's committee has ever received any receipts for their campaign for this particular office. (Candidates have separate candidate IDs for each office.)",
        }),
        Type.Null(),
      ]),
    ),
    incumbent_challenge: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1,
          description:
            "One-letter code ('I', 'C', 'O') explaining if the candidate is an incumbent, a challenger, or if the seat is open.",
        }),
        Type.Null(),
      ]),
    ),
    incumbent_challenge_full: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 10,
          description:
            'Explains if the candidate is an incumbent, a challenger, or if the seat is open.',
        }),
        Type.Null(),
      ]),
    ),
    individual_itemized_contributions: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less.',
        }),
        Type.Null(),
      ]),
    ),
    is_election: Type.Boolean(),
    last_f2_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: "The day the FEC received the candidate's most recent Form 2",
        }),
        Type.Null(),
      ]),
    ),
    last_file_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: "The day the FEC received the candidate's most recent filing",
        }),
        Type.Null(),
      ]),
    ),
    load_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Date the information was loaded into the FEC systems. This can be affected by reseting systems and other factors, refer to receipt_date for the day that the FEC received the paper or electronic document. Keep in mind that paper filings take more time to process and there can be a lag between load_date and receipt_date. This field can be helpful to identify paper records that have been processed recently.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 100, description: 'Name of candidate running for office' }),
        Type.Null(),
      ]),
    ),
    office: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 1, description: 'Federal office candidate runs for: H, S or P' }),
        Type.Null(),
      ]),
    ),
    office_full: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 9,
          description: 'Federal office candidate runs for: House, Senate or presidential',
        }),
        Type.Null(),
      ]),
    ),
    other_political_committee_contributions: Type.Optional(
      Type.Union([Type.Number({ description: 'Other committees contributions' }), Type.Null()]),
    ),
    party: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 3,
          description:
            'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
        }),
        Type.Null(),
      ]),
    ),
    party_full: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'Party affiliated with a candidate or committee',
        }),
        Type.Null(),
      ]),
    ),
    receipts: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    rounded_election_years: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer(), {
          description: 'Rounded election years in which a candidate ran for office',
        }),
        Type.Null(),
      ]),
    ),
    state: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 2,
          description: 'US state or territory where a candidate runs for office',
        }),
        Type.Null(),
      ]),
    ),
    transfers_from_other_authorized_committee: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Transfers from authorized committees' }),
        Type.Null(),
      ]),
    ),
    two_year_period: Type.Integer({
      description:
        '\nTwo-year election cycle in which a candidate runs for office.\nCalculated from Form 2. The cycle begins with\nan odd year and is named for its ending, even year. This cycle follows\nthe traditional house election cycle and subdivides the presidential\nand Senate elections into comparable two-year blocks. To retrieve data for\nthe entire four years of a presidential term or six years of a senatorial term,\nyou will need the `election_full` flag.\n',
    }),
  },
  { ref: 'CandidateHistoryTotal' },
)

export type CandidateHistoryTotal = Static<typeof CandidateHistoryTotalSchema>

export const CandidateHistoryTotalPageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(CandidateHistoryTotalSchema)),
  },
  { ref: 'CandidateHistoryTotalPage' },
)

export type CandidateHistoryTotalPage = Static<typeof CandidateHistoryTotalPageSchema>

export const CandidatePageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(CandidateSchema)),
  },
  { ref: 'CandidatePage' },
)

export type CandidatePage = Static<typeof CandidatePageSchema>

export const CandidateSearchSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    office_sought: Type.Optional(Type.String()),
  },
  { ref: 'CandidateSearch' },
)

export type CandidateSearch = Static<typeof CandidateSearchSchema>

export const CandidateSearchListSchema = Type.Object(
  { results: Type.Optional(Type.Array(CandidateSearchSchema)) },
  { ref: 'CandidateSearchList' },
)

export type CandidateSearchList = Static<typeof CandidateSearchListSchema>

export const CandidateTotalSchema = Type.Object(
  {
    candidate_id: Type.String({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
    }),
    candidate_inactive: Type.Optional(
      Type.Union([
        Type.Boolean({ description: '\nTrue indicates that a candidate is inactive.\n' }),
        Type.Null(),
      ]),
    ),
    cash_on_hand_end_period: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Ending cash balance on the most recent filing' }),
        Type.Null(),
      ]),
    ),
    coverage_end_date: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: 'Ending date of the reporting period' }),
        Type.Null(),
      ]),
    ),
    coverage_start_date: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: 'Beginning date of the reporting period' }),
        Type.Null(),
      ]),
    ),
    cycle: Type.Integer({
      description:
        '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
    }),
    debts_owed_by_committee: Type.Optional(
      Type.Union([Type.Number({ description: 'Debts owed by the committee' }), Type.Null()]),
    ),
    disbursements: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    district: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 2,
          description:
            'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
        }),
        Type.Null(),
      ]),
    ),
    district_number: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
        }),
        Type.Null(),
      ]),
    ),
    election_year: Type.Optional(Type.Integer({ description: 'Year of election' })),
    federal_funds_flag: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'A boolean the describes if a presidential candidate has accepted federal funds. The flag will be false for House and Senate candidates.',
        }),
        Type.Null(),
      ]),
    ),
    has_raised_funds: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            "A boolean that describes if a candidate's committee has ever received any receipts for their campaign for this particular office. (Candidates have separate candidate IDs for each office.)",
        }),
        Type.Null(),
      ]),
    ),
    individual_itemized_contributions: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less.',
        }),
        Type.Null(),
      ]),
    ),
    is_election: Type.Boolean(),
    office: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 1, description: 'Federal office candidate runs for: H, S or P' }),
        Type.Null(),
      ]),
    ),
    other_political_committee_contributions: Type.Optional(
      Type.Union([Type.Number({ description: 'Other committees contributions' }), Type.Null()]),
    ),
    party: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 3,
          description:
            'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
        }),
        Type.Null(),
      ]),
    ),
    receipts: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    state: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 2,
          description: 'US state or territory where a candidate runs for office',
        }),
        Type.Null(),
      ]),
    ),
    transfers_from_other_authorized_committee: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Transfers from authorized committees' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'CandidateTotal' },
)

export type CandidateTotal = Static<typeof CandidateTotalSchema>

export const CandidateTotalAggregateSchema = Type.Object(
  {
    district: Type.Optional(Type.String()),
    district_number: Type.Optional(Type.Integer()),
    election_year: Type.Optional(Type.Integer()),
    office: Type.Optional(Type.String()),
    party: Type.Optional(Type.String()),
    state: Type.Optional(Type.String()),
    total_cash_on_hand_end_period: Type.Optional(Type.Number()),
    total_debts_owed_by_committee: Type.Optional(Type.Number()),
    total_disbursements: Type.Optional(Type.Number()),
    total_individual_itemized_contributions: Type.Optional(Type.Number()),
    total_other_political_committee_contributions: Type.Optional(Type.Number()),
    total_receipts: Type.Optional(Type.Number()),
    total_transfers_from_other_authorized_committee: Type.Optional(Type.Number()),
  },
  { ref: 'CandidateTotalAggregate' },
)

export type CandidateTotalAggregate = Static<typeof CandidateTotalAggregateSchema>

export const CandidateTotalAggregatePageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(CandidateTotalAggregateSchema)),
  },
  { ref: 'CandidateTotalAggregatePage' },
)

export type CandidateTotalAggregatePage = Static<typeof CandidateTotalAggregatePageSchema>

export const CandidateTotalPageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(CandidateTotalSchema)),
  },
  { ref: 'CandidateTotalPage' },
)

export type CandidateTotalPage = Static<typeof CandidateTotalPageSchema>

export const CommitteeSchema = Type.Object(
  {
    affiliated_committee_name: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description: '\nAffiliated committee or connected organization\n',
        }),
        Type.Null(),
      ]),
    ),
    candidate_ids: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
        }),
        Type.Null(),
      ]),
    ),
    committee_id: Type.String({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    }),
    committee_type: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1,
          description:
            'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
        }),
        Type.Null(),
      ]),
    ),
    committee_type_full: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
        }),
        Type.Null(),
      ]),
    ),
    cycles: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer(), {
          description:
            '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
        }),
        Type.Null(),
      ]),
    ),
    designation: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1,
          description:
            'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
        }),
        Type.Null(),
      ]),
    ),
    designation_full: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 25,
          description:
            'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
        }),
        Type.Null(),
      ]),
    ),
    filing_frequency: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1,
          description:
            'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
        }),
        Type.Null(),
      ]),
    ),
    first_f1_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: "The day the FEC received the committee's first Form 1",
        }),
        Type.Null(),
      ]),
    ),
    first_file_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
        }),
        Type.Null(),
      ]),
    ),
    last_f1_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: "The day the FEC received the committee's most recent Form 1",
        }),
        Type.Null(),
      ]),
    ),
    last_file_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: "The day the FEC received the committee's most recent filing",
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description:
            'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
        }),
        Type.Null(),
      ]),
    ),
    organization_type: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1,
          description:
            'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
        }),
        Type.Null(),
      ]),
    ),
    organization_type_full: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description:
            'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
        }),
        Type.Null(),
      ]),
    ),
    party: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 3,
          description:
            'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
        }),
        Type.Null(),
      ]),
    ),
    party_full: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
        }),
        Type.Null(),
      ]),
    ),
    sponsor_candidate_ids: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office. This is a filter for Leadership PAC sponsor.\n',
        }),
        Type.Null(),
      ]),
    ),
    sponsor_candidate_list: Type.Optional(
      Type.Array(
        Type.Object({
          sponsor_candidate_id: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
              }),
              Type.Null(),
            ]),
          ),
          sponsor_candidate_name: Type.Optional(
            Type.Union([
              Type.String({ maxLength: 100, description: 'Name of candidate running for office' }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    state: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 2,
          description: "\nState of the committee's address as filed on the Form 1\n",
        }),
        Type.Null(),
      ]),
    ),
    treasurer_name: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description:
            "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Committee' },
)

export type Committee = Static<typeof CommitteeSchema>

export const CommitteeDetailSchema = Type.Object(
  {
    affiliated_committee_name: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description: '\nAffiliated committee or connected organization\n',
        }),
        Type.Null(),
      ]),
    ),
    candidate_ids: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
        }),
        Type.Null(),
      ]),
    ),
    city: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description: '\nCity of committee as reported on the Form 1\n',
        }),
        Type.Null(),
      ]),
    ),
    committee_id: Type.String({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    }),
    committee_type: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1,
          description:
            'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
        }),
        Type.Null(),
      ]),
    ),
    committee_type_full: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
        }),
        Type.Null(),
      ]),
    ),
    custodian_city: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description: '\nCity of committee custodian as reported on the Form 1\n',
        }),
        Type.Null(),
      ]),
    ),
    custodian_name_1: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description: '\nName 1 of committee custodian as reported on the Form 1\n',
        }),
        Type.Null(),
      ]),
    ),
    custodian_name_2: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description: '\nName 2 of committee custodian as reported on the Form 1\n',
        }),
        Type.Null(),
      ]),
    ),
    custodian_name_full: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description: '\nFull name of committee custodian as reported on the Form 1\n',
        }),
        Type.Null(),
      ]),
    ),
    custodian_name_middle: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description: '\nMiddle name of committee custodian as reported on the Form 1\n',
        }),
        Type.Null(),
      ]),
    ),
    custodian_name_prefix: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description: '\nName prefix of committee custodian as reported on the Form 1\n',
        }),
        Type.Null(),
      ]),
    ),
    custodian_name_suffix: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description: '\nSuffix name of the committee custodian as reported on the Form 1\n',
        }),
        Type.Null(),
      ]),
    ),
    custodian_name_title: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description: '\nName title of the committee custodian as reported on the Form 1\n',
        }),
        Type.Null(),
      ]),
    ),
    custodian_phone: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 15,
          description: '\nPhone number of committee custodian as reported on the Form 1\n',
        }),
        Type.Null(),
      ]),
    ),
    custodian_state: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 2,
          description: '\nState of committee custodian as reported on the Form 1\n',
        }),
        Type.Null(),
      ]),
    ),
    custodian_street_1: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description: '\nStreet address of the committee custodian as reported on the Form 1\n',
        }),
        Type.Null(),
      ]),
    ),
    custodian_street_2: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            '\nSecond line of the street address of the committee custodian as reported on the Form 1\n',
        }),
        Type.Null(),
      ]),
    ),
    custodian_zip: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 9,
          description: '\nZip code of the committee custodian as reported on the Form 1\n',
        }),
        Type.Null(),
      ]),
    ),
    cycles: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer(), {
          description:
            '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
        }),
        Type.Null(),
      ]),
    ),
    designation: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1,
          description:
            'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
        }),
        Type.Null(),
      ]),
    ),
    designation_full: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 25,
          description:
            'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
        }),
        Type.Null(),
      ]),
    ),
    email: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 50, description: '\nEmail as reported on the Form 1\n' }),
        Type.Null(),
      ]),
    ),
    fax: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 10, description: '\nFax as reported on the Form 1\n' }),
        Type.Null(),
      ]),
    ),
    filing_frequency: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1,
          description:
            'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
        }),
        Type.Null(),
      ]),
    ),
    first_f1_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: "The day the FEC received the committee's first Form 1",
        }),
        Type.Null(),
      ]),
    ),
    first_file_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
        }),
        Type.Null(),
      ]),
    ),
    form_type: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 3,
          description:
            'The form where the underlying data comes from, for example, Form 1 would appear as F1:\n    - F1   Statement of Organization\n    - F1M  Notification of Multicandidate Status\n    - F2   Statement of Candidacy\n    - F3   Report of Receipts and Disbursements for an Authorized Committee\n    - F3P  Report of Receipts and Disbursements by an Authorized Committee of a Candidate for     The Office of President or Vice President\n    - F3L  Report of Contributions Bundled by Lobbyists/Registrants and Lobbyist/Registrant PACs\n    - F3X  Report of Receipts and Disbursements for other than an Authorized Committee\n    - F4   Report of Receipts and Disbursements for a Committee or Organization Supporting a Nomination Convention\n    - F5   Report of Independent Expenditures Made and Contributions Received\n    - F6   48 Hour Notice of Contributions/Loans Received\n    - F7   Report of Communication Costs by Corporations and Membership Organizations\n    - F8   Debt Settlement Plan\n    - F9   24 Hour Notice of Disbursements for Electioneering Communications\n    - F13  Report of Donations Accepted for Inaugural Committee\n    - F99  Miscellaneous Text\n    - FRQ  Request for Additional Information\n',
        }),
        Type.Null(),
      ]),
    ),
    jfc_committee: Type.Optional(
      Type.Array(
        Type.Object({
          joint_committee_id: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
              }),
              Type.Null(),
            ]),
          ),
          joint_committee_name: Type.Optional(
            Type.Union([
              Type.String({
                maxLength: 100,
                description:
                  'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
              }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    last_f1_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: "The day the FEC received the committee's most recent Form 1",
        }),
        Type.Null(),
      ]),
    ),
    last_file_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: "The day the FEC received the committee's most recent filing",
        }),
        Type.Null(),
      ]),
    ),
    leadership_pac: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description: '\nIndicates if the committee is a leadership PAC\n',
        }),
        Type.Null(),
      ]),
    ),
    lobbyist_registrant_pac: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1,
          description: '\nIndicates if the committee is a lobbyist registrant PAC\n',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description:
            'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
        }),
        Type.Null(),
      ]),
    ),
    organization_type: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1,
          description:
            'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
        }),
        Type.Null(),
      ]),
    ),
    organization_type_full: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description:
            'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
        }),
        Type.Null(),
      ]),
    ),
    party: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 3,
          description:
            'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
        }),
        Type.Null(),
      ]),
    ),
    party_full: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
        }),
        Type.Null(),
      ]),
    ),
    party_type: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 3,
          description: '\nCode for the type of party the committee is, only if applicable\n',
        }),
        Type.Null(),
      ]),
    ),
    party_type_full: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 15,
          description: '\nDescription of the type of party the committee is, only if applicable\n',
        }),
        Type.Null(),
      ]),
    ),
    sponsor_candidate_ids: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office. This is a filter for Leadership PAC sponsor.\n',
        }),
        Type.Null(),
      ]),
    ),
    state: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 2,
          description: "\nState of the committee's address as filed on the Form 1\n",
        }),
        Type.Null(),
      ]),
    ),
    state_full: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description: '\nState of committee as reported on the Form 1\n',
        }),
        Type.Null(),
      ]),
    ),
    street_1: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description: '\nStreet address of committee as reported on the Form 1\n',
        }),
        Type.Null(),
      ]),
    ),
    street_2: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description: '\nSecond line of street address of committee as reported on the Form 1\n',
        }),
        Type.Null(),
      ]),
    ),
    treasurer_city: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description: '\nCity of committee treasurer as reported on the Form 1\n',
        }),
        Type.Null(),
      ]),
    ),
    treasurer_name: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description:
            "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
        }),
        Type.Null(),
      ]),
    ),
    treasurer_name_1: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description: '\nName 1 of committee treasurer as reported on the Form 1\n',
        }),
        Type.Null(),
      ]),
    ),
    treasurer_name_2: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description: '\nName 2 of committee treasurer as reported on the Form 1\n',
        }),
        Type.Null(),
      ]),
    ),
    treasurer_name_middle: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description: '\nMiddle name of committee treasurer as reported on the Form 1\n',
        }),
        Type.Null(),
      ]),
    ),
    treasurer_name_prefix: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description: '\nName Prefix of committee treasurer as reported on the Form 1\n',
        }),
        Type.Null(),
      ]),
    ),
    treasurer_name_suffix: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description: '\nName suffix of committee treasurer as reported on the Form 1\n',
        }),
        Type.Null(),
      ]),
    ),
    treasurer_name_title: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description: '\nName title of committee treasurer as reported on the Form 1\n',
        }),
        Type.Null(),
      ]),
    ),
    treasurer_phone: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 15,
          description: '\nPhone of committee treasurer as reported on the Form 1\n',
        }),
        Type.Null(),
      ]),
    ),
    treasurer_state: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description: '\nState of committee treasurer as reported on the Form 1\n',
        }),
        Type.Null(),
      ]),
    ),
    treasurer_street_1: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description: '\nStreet of committee treasurer as reported on the Form 1\n',
        }),
        Type.Null(),
      ]),
    ),
    treasurer_street_2: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            '\nSecond line of the street of committee treasurer as reported on the Form 1\n',
        }),
        Type.Null(),
      ]),
    ),
    treasurer_zip: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 9,
          description: '\nZip code of committee treasurer as reported on the Form 1\n',
        }),
        Type.Null(),
      ]),
    ),
    website: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 50, description: '\nWebsite url as reported on the Form 1\n' }),
        Type.Null(),
      ]),
    ),
    zip: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 9,
          description: '\nZip code of committee as reported on the Form 1\n',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'CommitteeDetail' },
)

export type CommitteeDetail = Static<typeof CommitteeDetailSchema>

export const CommitteeDetailPageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(CommitteeDetailSchema)),
  },
  { ref: 'CommitteeDetailPage' },
)

export type CommitteeDetailPage = Static<typeof CommitteeDetailPageSchema>

export const CommitteeHistorySchema = Type.Object(
  {
    affiliated_committee_name: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description: '\nAffiliated committee or connected organization\n',
        }),
        Type.Null(),
      ]),
    ),
    candidate_ids: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
        }),
        Type.Null(),
      ]),
    ),
    city: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description: '\nCity of committee as reported on the Form 1\n',
        }),
        Type.Null(),
      ]),
    ),
    committee_id: Type.String({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    }),
    committee_type: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1,
          description:
            'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
        }),
        Type.Null(),
      ]),
    ),
    committee_type_full: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
        }),
        Type.Null(),
      ]),
    ),
    cycle: Type.Integer({
      description:
        '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
    }),
    cycles: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer(), {
          description:
            '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
        }),
        Type.Null(),
      ]),
    ),
    cycles_has_activity: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer(), {
          description:
            '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1), and the committee has filling activity during the cycle\n',
        }),
        Type.Null(),
      ]),
    ),
    cycles_has_financial: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer(), {
          description:
            "\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s), and the committee files the financial reports\n('F3', 'F3X', 'F3P', 'F3L', 'F4', 'F5', 'F7', 'F13') during this cycle.\n",
        }),
        Type.Null(),
      ]),
    ),
    designation: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1,
          description:
            'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
        }),
        Type.Null(),
      ]),
    ),
    designation_full: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 25,
          description:
            'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
        }),
        Type.Null(),
      ]),
    ),
    filing_frequency: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1,
          description:
            'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
        }),
        Type.Null(),
      ]),
    ),
    first_f1_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: "The day the FEC received the committee's first Form 1",
        }),
        Type.Null(),
      ]),
    ),
    first_file_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
        }),
        Type.Null(),
      ]),
    ),
    is_active: Type.Optional(
      Type.Union([
        Type.Boolean({ description: '\nTrue indicates that a committee is active.\n' }),
        Type.Null(),
      ]),
    ),
    jfc_committee: Type.Optional(
      Type.Array(
        Type.Object({
          joint_committee_id: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
              }),
              Type.Null(),
            ]),
          ),
          joint_committee_name: Type.Optional(
            Type.Union([
              Type.String({
                maxLength: 100,
                description:
                  'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
              }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    last_cycle_has_activity: Type.Optional(
      Type.Union([
        Type.Integer({
          description: '\nThe latest two year election cycle that the committee has filings\n',
        }),
        Type.Null(),
      ]),
    ),
    last_cycle_has_financial: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            "\nThe latest two year election cycle that the committee files the financial reports\n('F3', 'F3X', 'F3P', 'F3L', 'F4', 'F5', 'F7', 'F13').\n",
        }),
        Type.Null(),
      ]),
    ),
    last_f1_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: "The day the FEC received the committee's most recent Form 1",
        }),
        Type.Null(),
      ]),
    ),
    last_file_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: "The day the FEC received the committee's most recent filing",
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description:
            'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
        }),
        Type.Null(),
      ]),
    ),
    organization_type: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1,
          description:
            'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
        }),
        Type.Null(),
      ]),
    ),
    organization_type_full: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description:
            'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
        }),
        Type.Null(),
      ]),
    ),
    party: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 3,
          description:
            'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
        }),
        Type.Null(),
      ]),
    ),
    party_full: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
        }),
        Type.Null(),
      ]),
    ),
    state: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 2,
          description: "\nState of the committee's address as filed on the Form 1\n",
        }),
        Type.Null(),
      ]),
    ),
    state_full: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description: '\nState of committee as reported on the Form 1\n',
        }),
        Type.Null(),
      ]),
    ),
    street_1: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description: '\nStreet address of committee as reported on the Form 1\n',
        }),
        Type.Null(),
      ]),
    ),
    street_2: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description: '\nSecond line of street address of committee as reported on the Form 1\n',
        }),
        Type.Null(),
      ]),
    ),
    treasurer_name: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description:
            "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
        }),
        Type.Null(),
      ]),
    ),
    zip: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 9,
          description: '\nZip code of committee as reported on the Form 1\n',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'CommitteeHistory' },
)

export type CommitteeHistory = Static<typeof CommitteeHistorySchema>

export const CommitteeHistoryPageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(CommitteeHistorySchema)),
  },
  { ref: 'CommitteeHistoryPage' },
)

export type CommitteeHistoryPage = Static<typeof CommitteeHistoryPageSchema>

export const CommitteeHistoryProfileSchema = Type.Object(
  {
    affiliated_committee_name: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description: '\nAffiliated committee or connected organization\n',
        }),
        Type.Null(),
      ]),
    ),
    candidate_ids: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
        }),
        Type.Null(),
      ]),
    ),
    city: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description: '\nCity of committee as reported on the Form 1\n',
        }),
        Type.Null(),
      ]),
    ),
    committee_id: Type.String({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    }),
    committee_label: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '\nDisplay the label of committee based on committee type, designation and organization type\n',
        }),
        Type.Null(),
      ]),
    ),
    committee_type: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1,
          description:
            'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
        }),
        Type.Null(),
      ]),
    ),
    committee_type_full: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
        }),
        Type.Null(),
      ]),
    ),
    convert_to_pac_flag: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'True indicates that a candidate committee had been converted to a PAC',
        }),
        Type.Null(),
      ]),
    ),
    cycle: Type.Integer({
      description:
        '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
    }),
    cycles: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer(), {
          description:
            '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
        }),
        Type.Null(),
      ]),
    ),
    cycles_has_activity: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer(), {
          description:
            '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1), and the committee has filling activity during the cycle\n',
        }),
        Type.Null(),
      ]),
    ),
    cycles_has_financial: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer(), {
          description:
            "\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s), and the committee files the financial reports\n('F3', 'F3X', 'F3P', 'F3L', 'F4', 'F5', 'F7', 'F13') during this cycle.\n",
        }),
        Type.Null(),
      ]),
    ),
    designation: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1,
          description:
            'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
        }),
        Type.Null(),
      ]),
    ),
    designation_full: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 25,
          description:
            'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
        }),
        Type.Null(),
      ]),
    ),
    filing_frequency: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1,
          description:
            'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
        }),
        Type.Null(),
      ]),
    ),
    first_f1_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: "The day the FEC received the committee's first Form 1",
        }),
        Type.Null(),
      ]),
    ),
    first_file_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
        }),
        Type.Null(),
      ]),
    ),
    former_candidate_election_year: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Year a candidate runs for federal office.' }),
        Type.Null(),
      ]),
    ),
    former_candidate_id: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 9,
          description:
            '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
        }),
        Type.Null(),
      ]),
    ),
    former_candidate_name: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 90, description: 'Name of candidate running for office' }),
        Type.Null(),
      ]),
    ),
    former_committee_name: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 200,
          description:
            'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
        }),
        Type.Null(),
      ]),
    ),
    is_active: Type.Optional(
      Type.Union([
        Type.Boolean({ description: '\nTrue indicates that a committee is active.\n' }),
        Type.Null(),
      ]),
    ),
    jfc_committee: Type.Optional(
      Type.Array(
        Type.Object({
          joint_committee_id: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
              }),
              Type.Null(),
            ]),
          ),
          joint_committee_name: Type.Optional(
            Type.Union([
              Type.String({
                maxLength: 100,
                description:
                  'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
              }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    last_cycle_has_activity: Type.Optional(
      Type.Union([
        Type.Integer({
          description: '\nThe latest two year election cycle that the committee has filings\n',
        }),
        Type.Null(),
      ]),
    ),
    last_cycle_has_financial: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            "\nThe latest two year election cycle that the committee files the financial reports\n('F3', 'F3X', 'F3P', 'F3L', 'F4', 'F5', 'F7', 'F13').\n",
        }),
        Type.Null(),
      ]),
    ),
    last_f1_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: "The day the FEC received the committee's most recent Form 1",
        }),
        Type.Null(),
      ]),
    ),
    last_file_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: "The day the FEC received the committee's most recent filing",
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description:
            'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
        }),
        Type.Null(),
      ]),
    ),
    organization_type: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1,
          description:
            'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
        }),
        Type.Null(),
      ]),
    ),
    organization_type_full: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description:
            'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
        }),
        Type.Null(),
      ]),
    ),
    party: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 3,
          description:
            'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
        }),
        Type.Null(),
      ]),
    ),
    party_full: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
        }),
        Type.Null(),
      ]),
    ),
    sponsor_candidate_ids: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office. This is a filter for Leadership PAC sponsor.\n',
        }),
        Type.Null(),
      ]),
    ),
    state: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 2,
          description: "\nState of the committee's address as filed on the Form 1\n",
        }),
        Type.Null(),
      ]),
    ),
    state_full: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description: '\nState of committee as reported on the Form 1\n',
        }),
        Type.Null(),
      ]),
    ),
    street_1: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description: '\nStreet address of committee as reported on the Form 1\n',
        }),
        Type.Null(),
      ]),
    ),
    street_2: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description: '\nSecond line of street address of committee as reported on the Form 1\n',
        }),
        Type.Null(),
      ]),
    ),
    treasurer_name: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description:
            "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
        }),
        Type.Null(),
      ]),
    ),
    zip: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 9,
          description: '\nZip code of committee as reported on the Form 1\n',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'CommitteeHistoryProfile' },
)

export type CommitteeHistoryProfile = Static<typeof CommitteeHistoryProfileSchema>

export const CommitteeHistoryProfilePageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(CommitteeHistoryProfileSchema)),
  },
  { ref: 'CommitteeHistoryProfilePage' },
)

export type CommitteeHistoryProfilePage = Static<typeof CommitteeHistoryProfilePageSchema>

export const CommitteePageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(CommitteeSchema)),
  },
  { ref: 'CommitteePage' },
)

export type CommitteePage = Static<typeof CommitteePageSchema>

export const CommitteeReportsSchema = Type.Object(
  {
    aggregate_amount_personal_contributions_general: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    aggregate_contributions_personal_funds_primary: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    all_loans_received_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    all_loans_received_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    all_other_loans_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    all_other_loans_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    allocated_federal_election_levin_share_period: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    amendment_chain: Type.Optional(
      Type.Union([
        Type.Array(Type.Number(), {
          description:
            '\nThe first value in the chain is the original filing.  The ordering in the chain reflects the order the\namendments were filed up to the amendment being inspected.\n',
        }),
        Type.Null(),
      ]),
    ),
    amendment_indicator: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    amendment_indicator_full: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    beginning_image_number: Type.Optional(Type.String()),
    calendar_ytd: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    candidate_contribution_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    candidate_contribution_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    cash_on_hand_beginning_calendar_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    cash_on_hand_beginning_period: Type.Optional(
      Type.Union([
        Type.Number({
          description: 'Balance for the committee at the start of the two-year period',
        }),
        Type.Null(),
      ]),
    ),
    cash_on_hand_close_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    cash_on_hand_end_period: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Ending cash balance on the most recent filing' }),
        Type.Null(),
      ]),
    ),
    committee_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
        }),
        Type.Null(),
      ]),
    ),
    committee_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
        }),
        Type.Null(),
      ]),
    ),
    committee_type: Type.Optional(Type.String()),
    coordinated_expenditures_by_party_committee_period: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    coordinated_expenditures_by_party_committee_ytd: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    coverage_end_date: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'Ending date of the reporting period' }),
        Type.Null(),
      ]),
    ),
    coverage_start_date: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'Beginning date of the reporting period' }),
        Type.Null(),
      ]),
    ),
    csv_url: Type.Optional(Type.String()),
    cycle: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
        }),
        Type.Null(),
      ]),
    ),
    debts_owed_by_committee: Type.Optional(
      Type.Union([Type.Number({ description: 'Debts owed by the committee' }), Type.Null()]),
    ),
    debts_owed_to_committee: Type.Optional(
      Type.Union([Type.Number({ description: 'Debts owed to the committee' }), Type.Null()]),
    ),
    document_description: Type.Optional(Type.String()),
    end_image_number: Type.Optional(Type.String()),
    exempt_legal_accounting_disbursement_period: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    exempt_legal_accounting_disbursement_ytd: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    expenditure_subject_to_limits: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    fec_file_id: Type.Optional(Type.String()),
    fec_url: Type.Optional(Type.String()),
    fed_candidate_committee_contribution_refunds_ytd: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    fed_candidate_committee_contributions_period: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    fed_candidate_committee_contributions_ytd: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    fed_candidate_contribution_refunds_period: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    federal_funds_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    federal_funds_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    file_number: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    fundraising_disbursements_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    fundraising_disbursements_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    gross_receipt_authorized_committee_general: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    gross_receipt_authorized_committee_primary: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    gross_receipt_minus_personal_contribution_general: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    gross_receipt_minus_personal_contributions_primary: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    html_url: Type.Optional(
      Type.Union([Type.String({ description: '\nHTML link to the filing.\n' }), Type.Null()]),
    ),
    independent_contributions_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    independent_expenditures_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    independent_expenditures_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    individual_itemized_contributions_period: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less. total for the reporting period',
        }),
        Type.Null(),
      ]),
    ),
    individual_itemized_contributions_ytd: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less. total for the year to date',
        }),
        Type.Null(),
      ]),
    ),
    individual_unitemized_contributions_period: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total. total for the reporting period',
        }),
        Type.Null(),
      ]),
    ),
    individual_unitemized_contributions_ytd: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total. total for the year to date',
        }),
        Type.Null(),
      ]),
    ),
    is_amended: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            '\nFalse indicates that a report is the most recent. True indicates that the report has been superseded by an amendment.\n',
        }),
        Type.Null(),
      ]),
    ),
    items_on_hand_liquidated: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    loan_repayments_candidate_loans_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    loan_repayments_candidate_loans_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    loan_repayments_made_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    loan_repayments_made_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    loan_repayments_other_loans_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    loan_repayments_other_loans_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    loan_repayments_received_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    loan_repayments_received_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    loans_made_by_candidate_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    loans_made_by_candidate_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    loans_made_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    loans_made_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    loans_received_from_candidate_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    loans_received_from_candidate_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    means_filed: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The method used to file with the FEC, either electronic or on paper.',
        }),
        Type.Null(),
      ]),
    ),
    most_recent: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: '\nReport is either new or is the most-recently filed amendment\n',
        }),
        Type.Null(),
      ]),
    ),
    most_recent_file_number: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    net_contributions_cycle_to_date: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    net_contributions_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    net_contributions_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    net_operating_expenditures_cycle_to_date: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    net_operating_expenditures_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    net_operating_expenditures_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    non_allocated_fed_election_activity_period: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    non_allocated_fed_election_activity_ytd: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    nonfed_share_allocated_disbursements_period: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    offsets_to_fundraising_expenditures_period: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    offsets_to_fundraising_expenditures_ytd: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    offsets_to_legal_accounting_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    offsets_to_legal_accounting_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    offsets_to_operating_expenditures_period: Type.Optional(
      Type.Union([
        Type.Number({
          description: 'Offsets to operating expenditures total for the reporting period',
        }),
        Type.Null(),
      ]),
    ),
    offsets_to_operating_expenditures_ytd: Type.Optional(
      Type.Union([
        Type.Number({
          description: 'Offsets to operating expenditures total for the year to date',
        }),
        Type.Null(),
      ]),
    ),
    operating_expenditures_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    operating_expenditures_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    other_disbursements_period: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Other disbursements total for the reporting period' }),
        Type.Null(),
      ]),
    ),
    other_disbursements_ytd: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Other disbursements total for the year to date' }),
        Type.Null(),
      ]),
    ),
    other_fed_operating_expenditures_period: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    other_fed_operating_expenditures_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    other_fed_receipts_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    other_fed_receipts_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    other_loans_received_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    other_loans_received_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    other_political_committee_contributions_period: Type.Optional(
      Type.Union([
        Type.Number({
          description: 'Other committees contributions total for the reporting period',
        }),
        Type.Null(),
      ]),
    ),
    other_political_committee_contributions_ytd: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Other committees contributions total for the year to date' }),
        Type.Null(),
      ]),
    ),
    other_receipts_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    other_receipts_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    pdf_url: Type.Optional(Type.String()),
    political_party_committee_contributions_period: Type.Optional(
      Type.Union([
        Type.Number({
          description: 'Party committees contributions total for the reporting period',
        }),
        Type.Null(),
      ]),
    ),
    political_party_committee_contributions_ytd: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Party committees contributions total for the year to date' }),
        Type.Null(),
      ]),
    ),
    previous_file_number: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    receipt_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: 'Date the FEC received the electronic or paper record',
        }),
        Type.Null(),
      ]),
    ),
    refunded_individual_contributions_period: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Individual refunds total for the reporting period' }),
        Type.Null(),
      ]),
    ),
    refunded_individual_contributions_ytd: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Individual refunds total for the year to date' }),
        Type.Null(),
      ]),
    ),
    refunded_other_political_committee_contributions_period: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Other committee refunds total for the reporting period' }),
        Type.Null(),
      ]),
    ),
    refunded_other_political_committee_contributions_ytd: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Other committee refunds total for the year to date' }),
        Type.Null(),
      ]),
    ),
    refunded_political_party_committee_contributions_period: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Political party refunds total for the reporting period' }),
        Type.Null(),
      ]),
    ),
    refunded_political_party_committee_contributions_ytd: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Political party refunds total for the year to date' }),
        Type.Null(),
      ]),
    ),
    refunds_total_contributions_col_total_ytd: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    repayments_loans_made_by_candidate_period: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    repayments_loans_made_candidate_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    repayments_other_loans_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    repayments_other_loans_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    report_form: Type.Optional(Type.String()),
    report_type: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
        }),
        Type.Null(),
      ]),
    ),
    report_type_full: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
        }),
        Type.Null(),
      ]),
    ),
    report_year: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
        }),
        Type.Null(),
      ]),
    ),
    shared_fed_activity_nonfed_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    shared_fed_activity_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    shared_fed_activity_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    shared_fed_operating_expenditures_period: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    shared_fed_operating_expenditures_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    shared_nonfed_operating_expenditures_period: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    shared_nonfed_operating_expenditures_ytd: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    subtotal_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    subtotal_summary_page_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    subtotal_summary_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    subtotal_summary_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    total_contribution_refunds_col_total_period: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    total_contribution_refunds_period: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Total contribution refunds total for the reporting period' }),
        Type.Null(),
      ]),
    ),
    total_contribution_refunds_ytd: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Total contribution refunds total for the year to date' }),
        Type.Null(),
      ]),
    ),
    total_contributions_column_total_period: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    total_contributions_period: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Contribution total for the reporting period' }),
        Type.Null(),
      ]),
    ),
    total_contributions_ytd: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Contribution total for the year to date' }),
        Type.Null(),
      ]),
    ),
    total_disbursements_period: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Disbursements total for the reporting period' }),
        Type.Null(),
      ]),
    ),
    total_disbursements_ytd: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Disbursements total for the year to date' }),
        Type.Null(),
      ]),
    ),
    total_fed_disbursements_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    total_fed_disbursements_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    total_fed_election_activity_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    total_fed_election_activity_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    total_fed_operating_expenditures_period: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    total_fed_operating_expenditures_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    total_fed_receipts_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    total_fed_receipts_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    total_individual_contributions_period: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Individual contributions total for the reporting period' }),
        Type.Null(),
      ]),
    ),
    total_individual_contributions_ytd: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Individual contributions total for the year to date' }),
        Type.Null(),
      ]),
    ),
    total_loan_repayments_made_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    total_loan_repayments_made_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    total_loans_received_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    total_loans_received_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    total_nonfed_transfers_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    total_nonfed_transfers_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    total_offsets_to_operating_expenditures_period: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    total_offsets_to_operating_expenditures_ytd: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    total_operating_expenditures_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    total_operating_expenditures_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    total_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    total_receipts_period: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Anything of value (money, goods, services or property) received by a political committee total for the reporting period',
        }),
        Type.Null(),
      ]),
    ),
    total_receipts_ytd: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Anything of value (money, goods, services or property) received by a political committee total for the year to date',
        }),
        Type.Null(),
      ]),
    ),
    total_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    transfers_from_affiliated_committee_period: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    transfers_from_affiliated_committee_ytd: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    transfers_from_affiliated_party_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    transfers_from_affiliated_party_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    transfers_from_nonfed_account_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    transfers_from_nonfed_account_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    transfers_from_nonfed_levin_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    transfers_from_nonfed_levin_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    transfers_from_other_authorized_committee_period: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    transfers_from_other_authorized_committee_ytd: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    transfers_to_affiliated_committee_period: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    transfers_to_affilitated_committees_ytd: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    transfers_to_other_authorized_committee_period: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    transfers_to_other_authorized_committee_ytd: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
  },
  { ref: 'CommitteeReports' },
)

export type CommitteeReports = Static<typeof CommitteeReportsSchema>

export const CommitteeReportsHouseSenateSchema = Type.Object(
  {
    aggregate_amount_personal_contributions_general: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    aggregate_contributions_personal_funds_primary: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    all_other_loans_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    all_other_loans_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    amendment_chain: Type.Optional(
      Type.Union([
        Type.Array(Type.Number(), {
          description:
            '\nThe first value in the chain is the original filing.  The ordering in the chain reflects the order the\namendments were filed up to the amendment being inspected.\n',
        }),
        Type.Null(),
      ]),
    ),
    amendment_indicator: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    amendment_indicator_full: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    beginning_image_number: Type.Optional(Type.String()),
    candidate_contribution_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    candidate_contribution_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    cash_on_hand_beginning_period: Type.Optional(
      Type.Union([
        Type.Number({
          description: 'Balance for the committee at the start of the two-year period',
        }),
        Type.Null(),
      ]),
    ),
    cash_on_hand_end_period: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Ending cash balance on the most recent filing' }),
        Type.Null(),
      ]),
    ),
    committee_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
        }),
        Type.Null(),
      ]),
    ),
    committee_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
        }),
        Type.Null(),
      ]),
    ),
    committee_type: Type.Optional(Type.String()),
    coverage_end_date: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'Ending date of the reporting period' }),
        Type.Null(),
      ]),
    ),
    coverage_start_date: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'Beginning date of the reporting period' }),
        Type.Null(),
      ]),
    ),
    csv_url: Type.Optional(Type.String()),
    cycle: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
        }),
        Type.Null(),
      ]),
    ),
    debts_owed_by_committee: Type.Optional(
      Type.Union([Type.Number({ description: 'Debts owed by the committee' }), Type.Null()]),
    ),
    debts_owed_to_committee: Type.Optional(
      Type.Union([Type.Number({ description: 'Debts owed to the committee' }), Type.Null()]),
    ),
    document_description: Type.Optional(Type.String()),
    end_image_number: Type.Optional(Type.String()),
    fec_file_id: Type.Optional(Type.String()),
    fec_url: Type.Optional(Type.String()),
    file_number: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    gross_receipt_authorized_committee_general: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    gross_receipt_authorized_committee_primary: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    gross_receipt_minus_personal_contribution_general: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    gross_receipt_minus_personal_contributions_primary: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    html_url: Type.Optional(
      Type.Union([Type.String({ description: '\nHTML link to the filing.\n' }), Type.Null()]),
    ),
    individual_itemized_contributions_period: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less. total for the reporting period',
        }),
        Type.Null(),
      ]),
    ),
    individual_itemized_contributions_ytd: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less. total for the year to date',
        }),
        Type.Null(),
      ]),
    ),
    individual_unitemized_contributions_period: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total. total for the reporting period',
        }),
        Type.Null(),
      ]),
    ),
    individual_unitemized_contributions_ytd: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total. total for the year to date',
        }),
        Type.Null(),
      ]),
    ),
    is_amended: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            '\nFalse indicates that a report is the most recent. True indicates that the report has been superseded by an amendment.\n',
        }),
        Type.Null(),
      ]),
    ),
    loan_repayments_candidate_loans_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    loan_repayments_candidate_loans_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    loan_repayments_other_loans_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    loan_repayments_other_loans_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    loans_made_by_candidate_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    loans_made_by_candidate_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    means_filed: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The method used to file with the FEC, either electronic or on paper.',
        }),
        Type.Null(),
      ]),
    ),
    most_recent: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: '\nReport is either new or is the most-recently filed amendment\n',
        }),
        Type.Null(),
      ]),
    ),
    most_recent_file_number: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    net_contributions_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    net_contributions_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    net_operating_expenditures_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    net_operating_expenditures_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    offsets_to_operating_expenditures_period: Type.Optional(
      Type.Union([
        Type.Number({
          description: 'Offsets to operating expenditures total for the reporting period',
        }),
        Type.Null(),
      ]),
    ),
    offsets_to_operating_expenditures_ytd: Type.Optional(
      Type.Union([
        Type.Number({
          description: 'Offsets to operating expenditures total for the year to date',
        }),
        Type.Null(),
      ]),
    ),
    operating_expenditures_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    operating_expenditures_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    other_disbursements_period: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Other disbursements total for the reporting period' }),
        Type.Null(),
      ]),
    ),
    other_disbursements_ytd: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Other disbursements total for the year to date' }),
        Type.Null(),
      ]),
    ),
    other_political_committee_contributions_period: Type.Optional(
      Type.Union([
        Type.Number({
          description: 'Other committees contributions total for the reporting period',
        }),
        Type.Null(),
      ]),
    ),
    other_political_committee_contributions_ytd: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Other committees contributions total for the year to date' }),
        Type.Null(),
      ]),
    ),
    other_receipts_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    other_receipts_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    pdf_url: Type.Optional(Type.String()),
    political_party_committee_contributions_period: Type.Optional(
      Type.Union([
        Type.Number({
          description: 'Party committees contributions total for the reporting period',
        }),
        Type.Null(),
      ]),
    ),
    political_party_committee_contributions_ytd: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Party committees contributions total for the year to date' }),
        Type.Null(),
      ]),
    ),
    previous_file_number: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    receipt_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: 'Date the FEC received the electronic or paper record',
        }),
        Type.Null(),
      ]),
    ),
    refunded_individual_contributions_period: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Individual refunds total for the reporting period' }),
        Type.Null(),
      ]),
    ),
    refunded_individual_contributions_ytd: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Individual refunds total for the year to date' }),
        Type.Null(),
      ]),
    ),
    refunded_other_political_committee_contributions_period: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Other committee refunds total for the reporting period' }),
        Type.Null(),
      ]),
    ),
    refunded_other_political_committee_contributions_ytd: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Other committee refunds total for the year to date' }),
        Type.Null(),
      ]),
    ),
    refunded_political_party_committee_contributions_period: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Political party refunds total for the reporting period' }),
        Type.Null(),
      ]),
    ),
    refunded_political_party_committee_contributions_ytd: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Political party refunds total for the year to date' }),
        Type.Null(),
      ]),
    ),
    refunds_total_contributions_col_total_ytd: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    report_form: Type.Optional(Type.String()),
    report_type: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
        }),
        Type.Null(),
      ]),
    ),
    report_type_full: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
        }),
        Type.Null(),
      ]),
    ),
    report_year: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
        }),
        Type.Null(),
      ]),
    ),
    subtotal_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    total_contribution_refunds_col_total_period: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    total_contribution_refunds_period: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Total contribution refunds total for the reporting period' }),
        Type.Null(),
      ]),
    ),
    total_contribution_refunds_ytd: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Total contribution refunds total for the year to date' }),
        Type.Null(),
      ]),
    ),
    total_contributions_column_total_period: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    total_contributions_period: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Contribution total for the reporting period' }),
        Type.Null(),
      ]),
    ),
    total_contributions_ytd: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Contribution total for the year to date' }),
        Type.Null(),
      ]),
    ),
    total_disbursements_period: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Disbursements total for the reporting period' }),
        Type.Null(),
      ]),
    ),
    total_disbursements_ytd: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Disbursements total for the year to date' }),
        Type.Null(),
      ]),
    ),
    total_individual_contributions_period: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Individual contributions total for the reporting period' }),
        Type.Null(),
      ]),
    ),
    total_individual_contributions_ytd: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Individual contributions total for the year to date' }),
        Type.Null(),
      ]),
    ),
    total_loan_repayments_made_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    total_loan_repayments_made_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    total_loans_received_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    total_loans_received_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    total_offsets_to_operating_expenditures_period: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    total_offsets_to_operating_expenditures_ytd: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    total_operating_expenditures_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    total_operating_expenditures_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    total_receipts_period: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Anything of value (money, goods, services or property) received by a political committee total for the reporting period',
        }),
        Type.Null(),
      ]),
    ),
    total_receipts_ytd: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Anything of value (money, goods, services or property) received by a political committee total for the year to date',
        }),
        Type.Null(),
      ]),
    ),
    transfers_from_other_authorized_committee_period: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    transfers_from_other_authorized_committee_ytd: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    transfers_to_other_authorized_committee_period: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    transfers_to_other_authorized_committee_ytd: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
  },
  { ref: 'CommitteeReportsHouseSenate' },
)

export type CommitteeReportsHouseSenate = Static<typeof CommitteeReportsHouseSenateSchema>

export const CommitteeReportsHouseSenatePageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(CommitteeReportsHouseSenateSchema)),
  },
  { ref: 'CommitteeReportsHouseSenatePage' },
)

export type CommitteeReportsHouseSenatePage = Static<typeof CommitteeReportsHouseSenatePageSchema>

export const CommitteeReportsIEOnlySchema = Type.Object(
  {
    beginning_image_number: Type.Optional(Type.String()),
    committee_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    committee_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    committee_type: Type.Optional(Type.String()),
    coverage_end_date: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    coverage_start_date: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    csv_url: Type.Optional(Type.String()),
    cycle: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    document_description: Type.Optional(Type.String()),
    end_image_number: Type.Optional(Type.String()),
    fec_file_id: Type.Optional(Type.String()),
    fec_url: Type.Optional(Type.String()),
    independent_contributions_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    independent_expenditures_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    is_amended: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            '\nFalse indicates that a report is the most recent. True indicates that the report has been superseded by an amendment.\n',
        }),
        Type.Null(),
      ]),
    ),
    means_filed: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The method used to file with the FEC, either electronic or on paper.',
        }),
        Type.Null(),
      ]),
    ),
    pdf_url: Type.Optional(Type.String()),
    receipt_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: 'Date the FEC received the electronic or paper record',
        }),
        Type.Null(),
      ]),
    ),
    report_form: Type.Optional(Type.String()),
    report_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    report_type_full: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    report_year: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'CommitteeReportsIEOnly' },
)

export type CommitteeReportsIEOnly = Static<typeof CommitteeReportsIEOnlySchema>

export const CommitteeReportsIEOnlyPageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(CommitteeReportsIEOnlySchema)),
  },
  { ref: 'CommitteeReportsIEOnlyPage' },
)

export type CommitteeReportsIEOnlyPage = Static<typeof CommitteeReportsIEOnlyPageSchema>

export const CommitteeReportsPacPartySchema = Type.Object(
  {
    all_loans_received_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    all_loans_received_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    allocated_federal_election_levin_share_period: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    amendment_chain: Type.Optional(
      Type.Union([
        Type.Array(Type.Number(), {
          description:
            '\nThe first value in the chain is the original filing.  The ordering in the chain reflects the order the\namendments were filed up to the amendment being inspected.\n',
        }),
        Type.Null(),
      ]),
    ),
    amendment_indicator: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    amendment_indicator_full: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    beginning_image_number: Type.Optional(Type.String()),
    calendar_ytd: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    cash_on_hand_beginning_calendar_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    cash_on_hand_beginning_period: Type.Optional(
      Type.Union([
        Type.Number({
          description: 'Balance for the committee at the start of the two-year period',
        }),
        Type.Null(),
      ]),
    ),
    cash_on_hand_close_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    cash_on_hand_end_period: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Ending cash balance on the most recent filing' }),
        Type.Null(),
      ]),
    ),
    committee_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
        }),
        Type.Null(),
      ]),
    ),
    committee_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
        }),
        Type.Null(),
      ]),
    ),
    committee_type: Type.Optional(Type.String()),
    coordinated_expenditures_by_party_committee_period: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    coordinated_expenditures_by_party_committee_ytd: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    coverage_end_date: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'Ending date of the reporting period' }),
        Type.Null(),
      ]),
    ),
    coverage_start_date: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'Beginning date of the reporting period' }),
        Type.Null(),
      ]),
    ),
    csv_url: Type.Optional(Type.String()),
    cycle: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
        }),
        Type.Null(),
      ]),
    ),
    debts_owed_by_committee: Type.Optional(
      Type.Union([Type.Number({ description: 'Debts owed by the committee' }), Type.Null()]),
    ),
    debts_owed_to_committee: Type.Optional(
      Type.Union([Type.Number({ description: 'Debts owed to the committee' }), Type.Null()]),
    ),
    document_description: Type.Optional(Type.String()),
    end_image_number: Type.Optional(Type.String()),
    fec_file_id: Type.Optional(Type.String()),
    fec_url: Type.Optional(Type.String()),
    fed_candidate_committee_contribution_refunds_ytd: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    fed_candidate_committee_contributions_period: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    fed_candidate_committee_contributions_ytd: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    fed_candidate_contribution_refunds_period: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    file_number: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    html_url: Type.Optional(
      Type.Union([Type.String({ description: '\nHTML link to the filing.\n' }), Type.Null()]),
    ),
    independent_expenditures_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    independent_expenditures_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    individual_itemized_contributions_period: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less. total for the reporting period',
        }),
        Type.Null(),
      ]),
    ),
    individual_itemized_contributions_ytd: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less. total for the year to date',
        }),
        Type.Null(),
      ]),
    ),
    individual_unitemized_contributions_period: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total. total for the reporting period',
        }),
        Type.Null(),
      ]),
    ),
    individual_unitemized_contributions_ytd: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total. total for the year to date',
        }),
        Type.Null(),
      ]),
    ),
    is_amended: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            '\nFalse indicates that a report is the most recent. True indicates that the report has been superseded by an amendment.\n',
        }),
        Type.Null(),
      ]),
    ),
    loan_repayments_made_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    loan_repayments_made_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    loan_repayments_received_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    loan_repayments_received_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    loans_made_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    loans_made_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    means_filed: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The method used to file with the FEC, either electronic or on paper.',
        }),
        Type.Null(),
      ]),
    ),
    most_recent: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: '\nReport is either new or is the most-recently filed amendment\n',
        }),
        Type.Null(),
      ]),
    ),
    most_recent_file_number: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    net_contributions_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    net_contributions_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    net_operating_expenditures_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    net_operating_expenditures_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    non_allocated_fed_election_activity_period: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    non_allocated_fed_election_activity_ytd: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    nonfed_share_allocated_disbursements_period: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    offsets_to_operating_expenditures_period: Type.Optional(
      Type.Union([
        Type.Number({
          description: 'Offsets to operating expenditures total for the reporting period',
        }),
        Type.Null(),
      ]),
    ),
    offsets_to_operating_expenditures_ytd: Type.Optional(
      Type.Union([
        Type.Number({
          description: 'Offsets to operating expenditures total for the year to date',
        }),
        Type.Null(),
      ]),
    ),
    other_disbursements_period: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Other disbursements total for the reporting period' }),
        Type.Null(),
      ]),
    ),
    other_disbursements_ytd: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Other disbursements total for the year to date' }),
        Type.Null(),
      ]),
    ),
    other_fed_operating_expenditures_period: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    other_fed_operating_expenditures_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    other_fed_receipts_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    other_fed_receipts_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    other_political_committee_contributions_period: Type.Optional(
      Type.Union([
        Type.Number({
          description: 'Other committees contributions total for the reporting period',
        }),
        Type.Null(),
      ]),
    ),
    other_political_committee_contributions_ytd: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Other committees contributions total for the year to date' }),
        Type.Null(),
      ]),
    ),
    pdf_url: Type.Optional(Type.String()),
    political_party_committee_contributions_period: Type.Optional(
      Type.Union([
        Type.Number({
          description: 'Party committees contributions total for the reporting period',
        }),
        Type.Null(),
      ]),
    ),
    political_party_committee_contributions_ytd: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Party committees contributions total for the year to date' }),
        Type.Null(),
      ]),
    ),
    previous_file_number: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    receipt_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: 'Date the FEC received the electronic or paper record',
        }),
        Type.Null(),
      ]),
    ),
    refunded_individual_contributions_period: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Individual refunds total for the reporting period' }),
        Type.Null(),
      ]),
    ),
    refunded_individual_contributions_ytd: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Individual refunds total for the year to date' }),
        Type.Null(),
      ]),
    ),
    refunded_other_political_committee_contributions_period: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Other committee refunds total for the reporting period' }),
        Type.Null(),
      ]),
    ),
    refunded_other_political_committee_contributions_ytd: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Other committee refunds total for the year to date' }),
        Type.Null(),
      ]),
    ),
    refunded_political_party_committee_contributions_period: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Political party refunds total for the reporting period' }),
        Type.Null(),
      ]),
    ),
    refunded_political_party_committee_contributions_ytd: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Political party refunds total for the year to date' }),
        Type.Null(),
      ]),
    ),
    report_form: Type.Optional(Type.String()),
    report_type: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
        }),
        Type.Null(),
      ]),
    ),
    report_type_full: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
        }),
        Type.Null(),
      ]),
    ),
    report_year: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
        }),
        Type.Null(),
      ]),
    ),
    shared_fed_activity_nonfed_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    shared_fed_activity_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    shared_fed_activity_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    shared_fed_operating_expenditures_period: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    shared_fed_operating_expenditures_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    shared_nonfed_operating_expenditures_period: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    shared_nonfed_operating_expenditures_ytd: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    subtotal_summary_page_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    subtotal_summary_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    total_contribution_refunds_period: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Total contribution refunds total for the reporting period' }),
        Type.Null(),
      ]),
    ),
    total_contribution_refunds_ytd: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Total contribution refunds total for the year to date' }),
        Type.Null(),
      ]),
    ),
    total_contributions_period: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Contribution total for the reporting period' }),
        Type.Null(),
      ]),
    ),
    total_contributions_ytd: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Contribution total for the year to date' }),
        Type.Null(),
      ]),
    ),
    total_disbursements_period: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Disbursements total for the reporting period' }),
        Type.Null(),
      ]),
    ),
    total_disbursements_ytd: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Disbursements total for the year to date' }),
        Type.Null(),
      ]),
    ),
    total_fed_disbursements_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    total_fed_disbursements_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    total_fed_election_activity_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    total_fed_election_activity_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    total_fed_operating_expenditures_period: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    total_fed_operating_expenditures_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    total_fed_receipts_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    total_fed_receipts_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    total_individual_contributions_period: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Individual contributions total for the reporting period' }),
        Type.Null(),
      ]),
    ),
    total_individual_contributions_ytd: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Individual contributions total for the year to date' }),
        Type.Null(),
      ]),
    ),
    total_nonfed_transfers_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    total_nonfed_transfers_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    total_operating_expenditures_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    total_operating_expenditures_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    total_receipts_period: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Anything of value (money, goods, services or property) received by a political committee total for the reporting period',
        }),
        Type.Null(),
      ]),
    ),
    total_receipts_ytd: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Anything of value (money, goods, services or property) received by a political committee total for the year to date',
        }),
        Type.Null(),
      ]),
    ),
    transfers_from_affiliated_party_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    transfers_from_affiliated_party_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    transfers_from_nonfed_account_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    transfers_from_nonfed_account_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    transfers_from_nonfed_levin_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    transfers_from_nonfed_levin_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    transfers_to_affiliated_committee_period: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    transfers_to_affilitated_committees_ytd: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
  },
  { ref: 'CommitteeReportsPacParty' },
)

export type CommitteeReportsPacParty = Static<typeof CommitteeReportsPacPartySchema>

export const CommitteeReportsPacPartyPageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(CommitteeReportsPacPartySchema)),
  },
  { ref: 'CommitteeReportsPacPartyPage' },
)

export type CommitteeReportsPacPartyPage = Static<typeof CommitteeReportsPacPartyPageSchema>

export const CommitteeReportsPageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(CommitteeReportsSchema)),
  },
  { ref: 'CommitteeReportsPage' },
)

export type CommitteeReportsPage = Static<typeof CommitteeReportsPageSchema>

export const CommitteeReportsPresidentialSchema = Type.Object(
  {
    amendment_chain: Type.Optional(
      Type.Union([
        Type.Array(Type.Number(), {
          description:
            '\nThe first value in the chain is the original filing.  The ordering in the chain reflects the order the\namendments were filed up to the amendment being inspected.\n',
        }),
        Type.Null(),
      ]),
    ),
    amendment_indicator: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    amendment_indicator_full: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    beginning_image_number: Type.Optional(Type.String()),
    candidate_contribution_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    candidate_contribution_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    cash_on_hand_beginning_period: Type.Optional(
      Type.Union([
        Type.Number({
          description: 'Balance for the committee at the start of the two-year period',
        }),
        Type.Null(),
      ]),
    ),
    cash_on_hand_end_period: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Ending cash balance on the most recent filing' }),
        Type.Null(),
      ]),
    ),
    committee_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
        }),
        Type.Null(),
      ]),
    ),
    committee_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
        }),
        Type.Null(),
      ]),
    ),
    committee_type: Type.Optional(Type.String()),
    coverage_end_date: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'Ending date of the reporting period' }),
        Type.Null(),
      ]),
    ),
    coverage_start_date: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'Beginning date of the reporting period' }),
        Type.Null(),
      ]),
    ),
    csv_url: Type.Optional(Type.String()),
    cycle: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
        }),
        Type.Null(),
      ]),
    ),
    debts_owed_by_committee: Type.Optional(
      Type.Union([Type.Number({ description: 'Debts owed by the committee' }), Type.Null()]),
    ),
    debts_owed_to_committee: Type.Optional(
      Type.Union([Type.Number({ description: 'Debts owed to the committee' }), Type.Null()]),
    ),
    document_description: Type.Optional(Type.String()),
    end_image_number: Type.Optional(Type.String()),
    exempt_legal_accounting_disbursement_period: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    exempt_legal_accounting_disbursement_ytd: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    expenditure_subject_to_limits: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    fec_file_id: Type.Optional(Type.String()),
    fec_url: Type.Optional(Type.String()),
    federal_funds_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    federal_funds_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    file_number: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    fundraising_disbursements_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    fundraising_disbursements_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    html_url: Type.Optional(
      Type.Union([Type.String({ description: '\nHTML link to the filing.\n' }), Type.Null()]),
    ),
    individual_itemized_contributions_period: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less. total for the reporting period',
        }),
        Type.Null(),
      ]),
    ),
    individual_itemized_contributions_ytd: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less. total for the year to date',
        }),
        Type.Null(),
      ]),
    ),
    individual_unitemized_contributions_period: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total. total for the reporting period',
        }),
        Type.Null(),
      ]),
    ),
    individual_unitemized_contributions_ytd: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total. total for the year to date',
        }),
        Type.Null(),
      ]),
    ),
    is_amended: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            '\nFalse indicates that a report is the most recent. True indicates that the report has been superseded by an amendment.\n',
        }),
        Type.Null(),
      ]),
    ),
    items_on_hand_liquidated: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    loans_received_from_candidate_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    loans_received_from_candidate_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    means_filed: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The method used to file with the FEC, either electronic or on paper.',
        }),
        Type.Null(),
      ]),
    ),
    most_recent: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: '\nReport is either new or is the most-recently filed amendment\n',
        }),
        Type.Null(),
      ]),
    ),
    most_recent_file_number: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    net_contributions_cycle_to_date: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    net_operating_expenditures_cycle_to_date: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    offsets_to_fundraising_expenditures_period: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    offsets_to_fundraising_expenditures_ytd: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    offsets_to_legal_accounting_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    offsets_to_legal_accounting_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    offsets_to_operating_expenditures_period: Type.Optional(
      Type.Union([
        Type.Number({
          description: 'Offsets to operating expenditures total for the reporting period',
        }),
        Type.Null(),
      ]),
    ),
    offsets_to_operating_expenditures_ytd: Type.Optional(
      Type.Union([
        Type.Number({
          description: 'Offsets to operating expenditures total for the year to date',
        }),
        Type.Null(),
      ]),
    ),
    operating_expenditures_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    operating_expenditures_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    other_disbursements_period: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Other disbursements total for the reporting period' }),
        Type.Null(),
      ]),
    ),
    other_disbursements_ytd: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Other disbursements total for the year to date' }),
        Type.Null(),
      ]),
    ),
    other_loans_received_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    other_loans_received_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    other_political_committee_contributions_period: Type.Optional(
      Type.Union([
        Type.Number({
          description: 'Other committees contributions total for the reporting period',
        }),
        Type.Null(),
      ]),
    ),
    other_political_committee_contributions_ytd: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Other committees contributions total for the year to date' }),
        Type.Null(),
      ]),
    ),
    other_receipts_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    other_receipts_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    pdf_url: Type.Optional(Type.String()),
    political_party_committee_contributions_period: Type.Optional(
      Type.Union([
        Type.Number({
          description: 'Party committees contributions total for the reporting period',
        }),
        Type.Null(),
      ]),
    ),
    political_party_committee_contributions_ytd: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Party committees contributions total for the year to date' }),
        Type.Null(),
      ]),
    ),
    previous_file_number: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    receipt_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: 'Date the FEC received the electronic or paper record',
        }),
        Type.Null(),
      ]),
    ),
    refunded_individual_contributions_period: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Individual refunds total for the reporting period' }),
        Type.Null(),
      ]),
    ),
    refunded_individual_contributions_ytd: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Individual refunds total for the year to date' }),
        Type.Null(),
      ]),
    ),
    refunded_other_political_committee_contributions_period: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Other committee refunds total for the reporting period' }),
        Type.Null(),
      ]),
    ),
    refunded_other_political_committee_contributions_ytd: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Other committee refunds total for the year to date' }),
        Type.Null(),
      ]),
    ),
    refunded_political_party_committee_contributions_period: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Political party refunds total for the reporting period' }),
        Type.Null(),
      ]),
    ),
    refunded_political_party_committee_contributions_ytd: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Political party refunds total for the year to date' }),
        Type.Null(),
      ]),
    ),
    repayments_loans_made_by_candidate_period: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    repayments_loans_made_candidate_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    repayments_other_loans_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    repayments_other_loans_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    report_form: Type.Optional(Type.String()),
    report_type: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
        }),
        Type.Null(),
      ]),
    ),
    report_type_full: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
        }),
        Type.Null(),
      ]),
    ),
    report_year: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
        }),
        Type.Null(),
      ]),
    ),
    subtotal_summary_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    total_contribution_refunds_period: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Total contribution refunds total for the reporting period' }),
        Type.Null(),
      ]),
    ),
    total_contribution_refunds_ytd: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Total contribution refunds total for the year to date' }),
        Type.Null(),
      ]),
    ),
    total_contributions_period: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Contribution total for the reporting period' }),
        Type.Null(),
      ]),
    ),
    total_contributions_ytd: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Contribution total for the year to date' }),
        Type.Null(),
      ]),
    ),
    total_disbursements_period: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Disbursements total for the reporting period' }),
        Type.Null(),
      ]),
    ),
    total_disbursements_ytd: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Disbursements total for the year to date' }),
        Type.Null(),
      ]),
    ),
    total_individual_contributions_period: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Individual contributions total for the reporting period' }),
        Type.Null(),
      ]),
    ),
    total_individual_contributions_ytd: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Individual contributions total for the year to date' }),
        Type.Null(),
      ]),
    ),
    total_loan_repayments_made_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    total_loan_repayments_made_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    total_loans_received_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    total_loans_received_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    total_offsets_to_operating_expenditures_period: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    total_offsets_to_operating_expenditures_ytd: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    total_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    total_receipts_period: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Anything of value (money, goods, services or property) received by a political committee total for the reporting period',
        }),
        Type.Null(),
      ]),
    ),
    total_receipts_ytd: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Anything of value (money, goods, services or property) received by a political committee total for the year to date',
        }),
        Type.Null(),
      ]),
    ),
    total_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    transfers_from_affiliated_committee_period: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    transfers_from_affiliated_committee_ytd: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    transfers_to_other_authorized_committee_period: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    transfers_to_other_authorized_committee_ytd: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
  },
  { ref: 'CommitteeReportsPresidential' },
)

export type CommitteeReportsPresidential = Static<typeof CommitteeReportsPresidentialSchema>

export const CommitteeReportsPresidentialPageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(CommitteeReportsPresidentialSchema)),
  },
  { ref: 'CommitteeReportsPresidentialPage' },
)

export type CommitteeReportsPresidentialPage = Static<typeof CommitteeReportsPresidentialPageSchema>

export const CommitteeSearchSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    is_active: Type.Optional(Type.Boolean()),
    name: Type.Optional(Type.String()),
  },
  { ref: 'CommitteeSearch' },
)

export type CommitteeSearch = Static<typeof CommitteeSearchSchema>

export const CommitteeSearchListSchema = Type.Object(
  { results: Type.Optional(Type.Array(CommitteeSearchSchema)) },
  { ref: 'CommitteeSearchList' },
)

export type CommitteeSearchList = Static<typeof CommitteeSearchListSchema>

export const CommitteeTotalsSchema = Type.Object(
  {
    all_loans_received: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    all_other_loans: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    allocated_federal_election_levin_share: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    candidate_contribution: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    cash_on_hand_beginning_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    committee_designation: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
        }),
        Type.Null(),
      ]),
    ),
    committee_designation_full: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
        }),
        Type.Null(),
      ]),
    ),
    committee_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
        }),
        Type.Null(),
      ]),
    ),
    committee_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
        }),
        Type.Null(),
      ]),
    ),
    committee_state: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 2,
          description: "\nState of the committee's address as filed on the Form 1\n",
        }),
        Type.Null(),
      ]),
    ),
    committee_type: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
        }),
        Type.Null(),
      ]),
    ),
    committee_type_full: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
        }),
        Type.Null(),
      ]),
    ),
    contribution_refunds: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    contributions: Type.Optional(
      Type.Union([Type.Number({ description: 'Contribution' }), Type.Null()]),
    ),
    contributions_ie_and_party_expenditures_made_percent: Type.Optional(Type.Number()),
    convention_exp: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    coordinated_expenditures_by_party_committee: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    coverage_end_date: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    coverage_start_date: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    cycle: Type.Integer({
      description:
        '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
    }),
    disbursements: Type.Optional(
      Type.Union([Type.Number({ description: 'Disbursements' }), Type.Null()]),
    ),
    exempt_legal_accounting_disbursement: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    exp_prior_years_subject_limits: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    exp_subject_limits: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    fed_candidate_committee_contributions: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    fed_candidate_contribution_refunds: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    fed_disbursements: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    fed_election_activity: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    fed_operating_expenditures: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    fed_receipts: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    federal_funds: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    filing_frequency: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1,
          description:
            'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
        }),
        Type.Null(),
      ]),
    ),
    filing_frequency_full: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
        }),
        Type.Null(),
      ]),
    ),
    first_f1_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: "The day the FEC received the committee's first Form 1",
        }),
        Type.Null(),
      ]),
    ),
    first_file_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
        }),
        Type.Null(),
      ]),
    ),
    fundraising_disbursements: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    independent_expenditures: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    individual_contributions: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    individual_contributions_percent: Type.Optional(Type.Number()),
    individual_itemized_contributions: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less.',
        }),
        Type.Null(),
      ]),
    ),
    individual_unitemized_contributions: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total.',
        }),
        Type.Null(),
      ]),
    ),
    itemized_convention_exp: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    itemized_other_disb: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    itemized_other_income: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    itemized_other_refunds: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    itemized_refunds_relating_convention_exp: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    last_beginning_image_number: Type.Optional(Type.String()),
    last_cash_on_hand_end_period: Type.Optional(Type.Number()),
    last_debts_owed_by_committee: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    last_debts_owed_to_committee: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    last_report_type_full: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    last_report_year: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    loan_repayments: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    loan_repayments_candidate_loans: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    loan_repayments_made: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    loan_repayments_other_loans: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    loan_repayments_received: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    loans: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    loans_and_loan_repayments_made: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    loans_and_loan_repayments_received: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    loans_made: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    loans_made_by_candidate: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    loans_received: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    loans_received_from_candidate: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    net_contributions: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    net_operating_expenditures: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    non_allocated_fed_election_activity: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    offsets_to_fundraising_expenditures: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    offsets_to_legal_accounting: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    offsets_to_operating_expenditures: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    operating_expenditures: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    operating_expenditures_percent: Type.Optional(Type.Number()),
    organization_type: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1,
          description:
            'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
        }),
        Type.Null(),
      ]),
    ),
    organization_type_full: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description:
            'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
        }),
        Type.Null(),
      ]),
    ),
    other_disbursements: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    other_fed_operating_expenditures: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    other_fed_receipts: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    other_loans_received: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    other_political_committee_contributions: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    other_receipts: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    other_refunds: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    party_and_other_committee_contributions_percent: Type.Optional(Type.Number()),
    party_full: Type.Optional(
      Type.Union([
        Type.String({ description: 'Party affiliated with a candidate or committee' }),
        Type.Null(),
      ]),
    ),
    pdf_url: Type.Optional(Type.String()),
    political_party_committee_contributions: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    receipts: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    refunded_individual_contributions: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    refunded_other_political_committee_contributions: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    refunded_political_party_committee_contributions: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    refunds_relating_convention_exp: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    repayments_loans_made_by_candidate: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    repayments_other_loans: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    report_form: Type.Optional(Type.String()),
    shared_fed_activity: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    shared_fed_activity_nonfed: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    shared_fed_operating_expenditures: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    shared_nonfed_operating_expenditures: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    total_exp_subject_limits: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    total_independent_contributions: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    total_independent_expenditures: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    total_offsets_to_operating_expenditures: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    total_transfers: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    transaction_coverage_date: Type.Optional(Type.String({ format: 'date' })),
    transfers_from_affiliated_committee: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    transfers_from_affiliated_party: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    transfers_from_nonfed_account: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    transfers_from_nonfed_levin: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    transfers_from_other_authorized_committee: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    transfers_to_affiliated_committee: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    transfers_to_other_authorized_committee: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    treasurer_name: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description:
            "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
        }),
        Type.Null(),
      ]),
    ),
    unitemized_convention_exp: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    unitemized_other_disb: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    unitemized_other_income: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    unitemized_other_refunds: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    unitemized_refunds_relating_convention_exp: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
  },
  { ref: 'CommitteeTotals' },
)

export type CommitteeTotals = Static<typeof CommitteeTotalsSchema>

export const CommitteeTotalsHouseSenateSchema = Type.Object(
  {
    all_other_loans: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    candidate_contribution: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    cash_on_hand_beginning_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    committee_designation: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
        }),
        Type.Null(),
      ]),
    ),
    committee_designation_full: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
        }),
        Type.Null(),
      ]),
    ),
    committee_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
        }),
        Type.Null(),
      ]),
    ),
    committee_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
        }),
        Type.Null(),
      ]),
    ),
    committee_state: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 2,
          description: "\nState of the committee's address as filed on the Form 1\n",
        }),
        Type.Null(),
      ]),
    ),
    committee_type: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
        }),
        Type.Null(),
      ]),
    ),
    committee_type_full: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
        }),
        Type.Null(),
      ]),
    ),
    contribution_refunds: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    contributions: Type.Optional(
      Type.Union([Type.Number({ description: 'Contribution' }), Type.Null()]),
    ),
    contributions_ie_and_party_expenditures_made_percent: Type.Optional(Type.Number()),
    coverage_end_date: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    coverage_start_date: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    cycle: Type.Integer({
      description:
        '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
    }),
    disbursements: Type.Optional(
      Type.Union([Type.Number({ description: 'Disbursements' }), Type.Null()]),
    ),
    filing_frequency: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1,
          description:
            'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
        }),
        Type.Null(),
      ]),
    ),
    filing_frequency_full: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
        }),
        Type.Null(),
      ]),
    ),
    first_f1_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: "The day the FEC received the committee's first Form 1",
        }),
        Type.Null(),
      ]),
    ),
    first_file_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
        }),
        Type.Null(),
      ]),
    ),
    individual_contributions: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    individual_contributions_percent: Type.Optional(Type.Number()),
    individual_itemized_contributions: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less.',
        }),
        Type.Null(),
      ]),
    ),
    individual_unitemized_contributions: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total.',
        }),
        Type.Null(),
      ]),
    ),
    last_beginning_image_number: Type.Optional(Type.String()),
    last_cash_on_hand_end_period: Type.Optional(Type.Number()),
    last_debts_owed_by_committee: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    last_debts_owed_to_committee: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    last_report_type_full: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    last_report_year: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    loan_repayments: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    loan_repayments_candidate_loans: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    loan_repayments_other_loans: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    loans: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    loans_made_by_candidate: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    net_contributions: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    net_operating_expenditures: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    offsets_to_operating_expenditures: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    operating_expenditures: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    operating_expenditures_percent: Type.Optional(Type.Number()),
    organization_type: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1,
          description:
            'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
        }),
        Type.Null(),
      ]),
    ),
    organization_type_full: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description:
            'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
        }),
        Type.Null(),
      ]),
    ),
    other_disbursements: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    other_political_committee_contributions: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    other_receipts: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    party_and_other_committee_contributions_percent: Type.Optional(Type.Number()),
    party_full: Type.Optional(
      Type.Union([
        Type.String({ description: 'Party affiliated with a candidate or committee' }),
        Type.Null(),
      ]),
    ),
    pdf_url: Type.Optional(Type.String()),
    political_party_committee_contributions: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    receipts: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    refunded_individual_contributions: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    refunded_other_political_committee_contributions: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    refunded_political_party_committee_contributions: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    report_form: Type.Optional(Type.String()),
    transaction_coverage_date: Type.Optional(Type.String({ format: 'date' })),
    transfers_from_other_authorized_committee: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    transfers_to_other_authorized_committee: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    treasurer_name: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description:
            "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'CommitteeTotalsHouseSenate' },
)

export type CommitteeTotalsHouseSenate = Static<typeof CommitteeTotalsHouseSenateSchema>

export const CommitteeTotalsHouseSenatePageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(CommitteeTotalsHouseSenateSchema)),
  },
  { ref: 'CommitteeTotalsHouseSenatePage' },
)

export type CommitteeTotalsHouseSenatePage = Static<typeof CommitteeTotalsHouseSenatePageSchema>

export const CommitteeTotalsIEOnlySchema = Type.Object(
  {
    committee_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
        }),
        Type.Null(),
      ]),
    ),
    committee_state: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 2,
          description: "\nState of the committee's address as filed on the Form 1\n",
        }),
        Type.Null(),
      ]),
    ),
    contributions_ie_and_party_expenditures_made_percent: Type.Optional(Type.Number()),
    coverage_end_date: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'Ending date of the reporting period' }),
        Type.Null(),
      ]),
    ),
    coverage_start_date: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'Beginning date of the reporting period' }),
        Type.Null(),
      ]),
    ),
    cycle: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
        }),
        Type.Null(),
      ]),
    ),
    filing_frequency: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1,
          description:
            'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
        }),
        Type.Null(),
      ]),
    ),
    filing_frequency_full: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
        }),
        Type.Null(),
      ]),
    ),
    first_file_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
        }),
        Type.Null(),
      ]),
    ),
    individual_contributions_percent: Type.Optional(Type.Number()),
    last_beginning_image_number: Type.Optional(Type.String()),
    last_cash_on_hand_end_period: Type.Optional(Type.Number()),
    operating_expenditures_percent: Type.Optional(Type.Number()),
    party_and_other_committee_contributions_percent: Type.Optional(Type.Number()),
    pdf_url: Type.Optional(Type.String()),
    report_form: Type.Optional(Type.String()),
    total_independent_contributions: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    total_independent_expenditures: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    transaction_coverage_date: Type.Optional(Type.String({ format: 'date' })),
  },
  { ref: 'CommitteeTotalsIEOnly' },
)

export type CommitteeTotalsIEOnly = Static<typeof CommitteeTotalsIEOnlySchema>

export const CommitteeTotalsIEOnlyPageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(CommitteeTotalsIEOnlySchema)),
  },
  { ref: 'CommitteeTotalsIEOnlyPage' },
)

export type CommitteeTotalsIEOnlyPage = Static<typeof CommitteeTotalsIEOnlyPageSchema>

export const CommitteeTotalsPacPartySchema = Type.Object(
  {
    all_loans_received: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    allocated_federal_election_levin_share: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    cash_on_hand_beginning_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    committee_designation: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
        }),
        Type.Null(),
      ]),
    ),
    committee_designation_full: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
        }),
        Type.Null(),
      ]),
    ),
    committee_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
        }),
        Type.Null(),
      ]),
    ),
    committee_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
        }),
        Type.Null(),
      ]),
    ),
    committee_state: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 2,
          description: "\nState of the committee's address as filed on the Form 1\n",
        }),
        Type.Null(),
      ]),
    ),
    committee_type: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
        }),
        Type.Null(),
      ]),
    ),
    committee_type_full: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
        }),
        Type.Null(),
      ]),
    ),
    contribution_refunds: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    contributions: Type.Optional(
      Type.Union([Type.Number({ description: 'Contribution' }), Type.Null()]),
    ),
    contributions_ie_and_party_expenditures_made_percent: Type.Optional(Type.Number()),
    convention_exp: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    coordinated_expenditures_by_party_committee: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    coverage_end_date: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    coverage_start_date: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    cycle: Type.Integer({
      description:
        '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
    }),
    disbursements: Type.Optional(
      Type.Union([Type.Number({ description: 'Disbursements' }), Type.Null()]),
    ),
    exp_prior_years_subject_limits: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    exp_subject_limits: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    fed_candidate_committee_contributions: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    fed_candidate_contribution_refunds: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    fed_disbursements: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    fed_election_activity: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    fed_operating_expenditures: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    fed_receipts: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    federal_funds: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    filing_frequency: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1,
          description:
            'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
        }),
        Type.Null(),
      ]),
    ),
    filing_frequency_full: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
        }),
        Type.Null(),
      ]),
    ),
    first_f1_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: "The day the FEC received the committee's first Form 1",
        }),
        Type.Null(),
      ]),
    ),
    first_file_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
        }),
        Type.Null(),
      ]),
    ),
    independent_expenditures: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    individual_contributions: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    individual_contributions_percent: Type.Optional(Type.Number()),
    individual_itemized_contributions: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less.',
        }),
        Type.Null(),
      ]),
    ),
    individual_unitemized_contributions: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total.',
        }),
        Type.Null(),
      ]),
    ),
    itemized_convention_exp: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    itemized_other_disb: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    itemized_other_income: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    itemized_other_refunds: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    itemized_refunds_relating_convention_exp: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    last_beginning_image_number: Type.Optional(Type.String()),
    last_cash_on_hand_end_period: Type.Optional(Type.Number()),
    last_debts_owed_by_committee: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    last_debts_owed_to_committee: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    last_report_type_full: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    last_report_year: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    loan_repayments_made: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    loan_repayments_received: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    loans_and_loan_repayments_made: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    loans_and_loan_repayments_received: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    loans_made: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    net_contributions: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    net_operating_expenditures: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    non_allocated_fed_election_activity: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    offsets_to_operating_expenditures: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    operating_expenditures: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    operating_expenditures_percent: Type.Optional(Type.Number()),
    organization_type: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1,
          description:
            'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
        }),
        Type.Null(),
      ]),
    ),
    organization_type_full: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description:
            'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
        }),
        Type.Null(),
      ]),
    ),
    other_disbursements: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    other_fed_operating_expenditures: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    other_fed_receipts: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    other_political_committee_contributions: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    other_refunds: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    party_and_other_committee_contributions_percent: Type.Optional(Type.Number()),
    party_full: Type.Optional(
      Type.Union([
        Type.String({ description: 'Party affiliated with a candidate or committee' }),
        Type.Null(),
      ]),
    ),
    pdf_url: Type.Optional(Type.String()),
    political_party_committee_contributions: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    receipts: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    refunded_individual_contributions: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    refunded_other_political_committee_contributions: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    refunded_political_party_committee_contributions: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    refunds_relating_convention_exp: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    report_form: Type.Optional(Type.String()),
    shared_fed_activity: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    shared_fed_activity_nonfed: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    shared_fed_operating_expenditures: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    shared_nonfed_operating_expenditures: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    sponsor_candidate_ids: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office. This is a filter for Leadership PAC sponsor.\n',
        }),
        Type.Null(),
      ]),
    ),
    sponsor_candidate_list: Type.Optional(
      Type.Array(
        Type.Object({
          sponsor_candidate_id: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
              }),
              Type.Null(),
            ]),
          ),
          sponsor_candidate_name: Type.Optional(
            Type.Union([
              Type.String({ maxLength: 100, description: 'Name of candidate running for office' }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    total_exp_subject_limits: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    total_transfers: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    transaction_coverage_date: Type.Optional(Type.String({ format: 'date' })),
    transfers_from_affiliated_party: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    transfers_from_nonfed_account: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    transfers_from_nonfed_levin: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    transfers_to_affiliated_committee: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    treasurer_name: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description:
            "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
        }),
        Type.Null(),
      ]),
    ),
    unitemized_convention_exp: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    unitemized_other_disb: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    unitemized_other_income: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    unitemized_other_refunds: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    unitemized_refunds_relating_convention_exp: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
  },
  { ref: 'CommitteeTotalsPacParty' },
)

export type CommitteeTotalsPacParty = Static<typeof CommitteeTotalsPacPartySchema>

export const CommitteeTotalsPacPartyPageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(CommitteeTotalsPacPartySchema)),
  },
  { ref: 'CommitteeTotalsPacPartyPage' },
)

export type CommitteeTotalsPacPartyPage = Static<typeof CommitteeTotalsPacPartyPageSchema>

export const CommitteeTotalsPageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(CommitteeTotalsSchema)),
  },
  { ref: 'CommitteeTotalsPage' },
)

export type CommitteeTotalsPage = Static<typeof CommitteeTotalsPageSchema>

export const CommitteeTotalsPerCycleSchema = Type.Object(
  {
    candidate_contribution: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    cash_on_hand_beginning_period: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    committee_designation: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
        }),
        Type.Null(),
      ]),
    ),
    committee_designation_full: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
        }),
        Type.Null(),
      ]),
    ),
    committee_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
        }),
        Type.Null(),
      ]),
    ),
    committee_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
        }),
        Type.Null(),
      ]),
    ),
    committee_state: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 2,
          description: "\nState of the committee's address as filed on the Form 1\n",
        }),
        Type.Null(),
      ]),
    ),
    committee_type: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
        }),
        Type.Null(),
      ]),
    ),
    committee_type_full: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
        }),
        Type.Null(),
      ]),
    ),
    contribution_refunds: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    contributions: Type.Optional(
      Type.Union([Type.Number({ description: 'Contribution' }), Type.Null()]),
    ),
    contributions_ie_and_party_expenditures_made_percent: Type.Optional(Type.Number()),
    coverage_end_date: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    coverage_start_date: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    cycle: Type.Integer({
      description:
        '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
    }),
    disbursements: Type.Optional(
      Type.Union([Type.Number({ description: 'Disbursements' }), Type.Null()]),
    ),
    exempt_legal_accounting_disbursement: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    federal_funds: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    filing_frequency: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1,
          description:
            'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
        }),
        Type.Null(),
      ]),
    ),
    filing_frequency_full: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
        }),
        Type.Null(),
      ]),
    ),
    first_f1_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: "The day the FEC received the committee's first Form 1",
        }),
        Type.Null(),
      ]),
    ),
    first_file_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
        }),
        Type.Null(),
      ]),
    ),
    fundraising_disbursements: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    individual_contributions: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    individual_contributions_percent: Type.Optional(Type.Number()),
    individual_itemized_contributions: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less.',
        }),
        Type.Null(),
      ]),
    ),
    individual_unitemized_contributions: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total.',
        }),
        Type.Null(),
      ]),
    ),
    last_beginning_image_number: Type.Optional(Type.String()),
    last_cash_on_hand_end_period: Type.Optional(Type.Number()),
    last_debts_owed_by_committee: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    last_debts_owed_to_committee: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    last_report_type_full: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    last_report_year: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    loan_repayments_made: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    loans_received: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    loans_received_from_candidate: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    net_contributions: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    net_operating_expenditures: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    offsets_to_fundraising_expenditures: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    offsets_to_legal_accounting: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    offsets_to_operating_expenditures: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    operating_expenditures: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    operating_expenditures_percent: Type.Optional(Type.Number()),
    organization_type: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1,
          description:
            'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
        }),
        Type.Null(),
      ]),
    ),
    organization_type_full: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description:
            'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
        }),
        Type.Null(),
      ]),
    ),
    other_disbursements: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    other_loans_received: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    other_political_committee_contributions: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    other_receipts: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    party_and_other_committee_contributions_percent: Type.Optional(Type.Number()),
    party_full: Type.Optional(
      Type.Union([
        Type.String({ description: 'Party affiliated with a candidate or committee' }),
        Type.Null(),
      ]),
    ),
    pdf_url: Type.Optional(Type.String()),
    political_party_committee_contributions: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    receipts: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    refunded_individual_contributions: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    refunded_other_political_committee_contributions: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    refunded_political_party_committee_contributions: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    repayments_loans_made_by_candidate: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    repayments_other_loans: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    report_form: Type.Optional(Type.String()),
    total_offsets_to_operating_expenditures: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    transaction_coverage_date: Type.Optional(Type.String({ format: 'date' })),
    transfers_from_affiliated_committee: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    transfers_to_other_authorized_committee: Type.Optional(
      Type.Union([Type.Number(), Type.Null()]),
    ),
    treasurer_name: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description:
            "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'CommitteeTotalsPerCycle' },
)

export type CommitteeTotalsPerCycle = Static<typeof CommitteeTotalsPerCycleSchema>

export const CommitteeTotalsPerCyclePageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(CommitteeTotalsPerCycleSchema)),
  },
  { ref: 'CommitteeTotalsPerCyclePage' },
)

export type CommitteeTotalsPerCyclePage = Static<typeof CommitteeTotalsPerCyclePageSchema>

export const CommunicationCostSchema = Type.Object(
  {
    action_code: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    action_code_full: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_first_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_last_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_middle_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_office: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_office_district: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_office_full: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_office_state: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    committee_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    committee_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    communication_class: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    communication_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    communication_type_full: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    cycle: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    file_number: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    form_type_code: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    image_number: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    original_sub_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    pdf_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    primary_general_indicator: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    primary_general_indicator_description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    purpose: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    report_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    report_year: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    schedule_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    schedule_type_full: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    state_full: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sub_id: Type.Optional(Type.Integer()),
    support_oppose_indicator: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tran_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transaction_amount: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    transaction_date: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    transaction_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'CommunicationCost' },
)

export type CommunicationCost = Static<typeof CommunicationCostSchema>

export const CommunicationCostByCandidateSchema = Type.Object(
  {
    candidate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_id: Type.Optional(Type.String()),
    candidate_name: Type.Optional(Type.String()),
    committee: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    committee_id: Type.Optional(Type.String()),
    committee_name: Type.Optional(Type.String()),
    count: Type.Optional(Type.Integer()),
    cycle: Type.Optional(Type.Integer()),
    support_oppose_indicator: Type.String({
      description:
        'Explains if the money was spent in order to support or oppose a candidate or candidates. (Coded S or O for support or oppose.) This indicator applies to independent expenditures and communication costs.',
    }),
    total: Type.Optional(Type.Number()),
  },
  { ref: 'CommunicationCostByCandidate' },
)

export type CommunicationCostByCandidate = Static<typeof CommunicationCostByCandidateSchema>

export const CommunicationCostByCandidatePageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(CommunicationCostByCandidateSchema)),
  },
  { ref: 'CommunicationCostByCandidatePage' },
)

export type CommunicationCostByCandidatePage = Static<typeof CommunicationCostByCandidatePageSchema>

export const CommunicationCostPageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(CommunicationCostSchema)),
  },
  { ref: 'CommunicationCostPage' },
)

export type CommunicationCostPage = Static<typeof CommunicationCostPageSchema>

export const ECTotalsByCandidateSchema = Type.Object(
  {
    candidate_id: Type.Optional(Type.String()),
    cycle: Type.Optional(Type.Integer()),
    total: Type.Optional(Type.Number()),
  },
  { ref: 'ECTotalsByCandidate' },
)

export type ECTotalsByCandidate = Static<typeof ECTotalsByCandidateSchema>

export const ECTotalsByCandidatePageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(ECTotalsByCandidateSchema)),
  },
  { ref: 'ECTotalsByCandidatePage' },
)

export type ECTotalsByCandidatePage = Static<typeof ECTotalsByCandidatePageSchema>

export const EFilingsSchema = Type.Object(
  {
    amended_by: Type.Optional(Type.Integer()),
    amendment_chain: Type.Optional(Type.Array(Type.Integer())),
    amendment_number: Type.Optional(
      Type.Union([
        Type.Integer({ description: '\nNumber of times the report has been amended.\n' }),
        Type.Null(),
      ]),
    ),
    amends_file: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            '\nFor amendments, this file_number is the file_number of the previous report that is being amended. Refer to the amended_by for the most recent version of the report.\n',
        }),
        Type.Null(),
      ]),
    ),
    beginning_image_number: Type.Optional(Type.String()),
    committee_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
        }),
        Type.Null(),
      ]),
    ),
    committee_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
        }),
        Type.Null(),
      ]),
    ),
    coverage_end_date: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: 'Ending date of the reporting period' }),
        Type.Null(),
      ]),
    ),
    coverage_start_date: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: 'Beginning date of the reporting period' }),
        Type.Null(),
      ]),
    ),
    csv_url: Type.Optional(Type.String()),
    document_description: Type.Optional(Type.String()),
    ending_image_number: Type.Optional(Type.String()),
    fec_file_id: Type.Optional(Type.String()),
    fec_url: Type.Optional(Type.String()),
    file_number: Type.Optional(Type.Integer({ description: 'Filing ID number' })),
    filed_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: 'Timestamp of electronic or paper record that FEC received',
        }),
        Type.Null(),
      ]),
    ),
    form_type: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The form where the underlying data comes from, for example, Form 1 would appear as F1:\n    - F1   Statement of Organization\n    - F1M  Notification of Multicandidate Status\n    - F2   Statement of Candidacy\n    - F3   Report of Receipts and Disbursements for an Authorized Committee\n    - F3P  Report of Receipts and Disbursements by an Authorized Committee of a Candidate for     The Office of President or Vice President\n    - F3L  Report of Contributions Bundled by Lobbyists/Registrants and Lobbyist/Registrant PACs\n    - F3X  Report of Receipts and Disbursements for other than an Authorized Committee\n    - F4   Report of Receipts and Disbursements for a Committee or Organization Supporting a Nomination Convention\n    - F5   Report of Independent Expenditures Made and Contributions Received\n    - F6   48 Hour Notice of Contributions/Loans Received\n    - F7   Report of Communication Costs by Corporations and Membership Organizations\n    - F8   Debt Settlement Plan\n    - F9   24 Hour Notice of Disbursements for Electioneering Communications\n    - F13  Report of Donations Accepted for Inaugural Committee\n    - F99  Miscellaneous Text\n    - FRQ  Request for Additional Information\n',
        }),
        Type.Null(),
      ]),
    ),
    html_url: Type.Optional(Type.String()),
    is_amended: Type.Optional(Type.Boolean()),
    load_timestamp: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Date the information was loaded into the FEC systems. This can be affected by reseting systems and other factors, refer to receipt_date for the day that the FEC received the paper or electronic document. Keep in mind that paper filings take more time to process and there can be a lag between load_date and receipt_date. This field can be helpful to identify paper records that have been processed recently.',
        }),
        Type.Null(),
      ]),
    ),
    most_recent: Type.Optional(Type.Boolean()),
    most_recent_filing: Type.Optional(Type.Integer()),
    pdf_url: Type.Optional(Type.String()),
    receipt_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Date the FEC received the electronic or paper record',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'EFilings' },
)

export type EFilings = Static<typeof EFilingsSchema>

export const EFilingsPageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(EFilingsSchema)),
  },
  { ref: 'EFilingsPage' },
)

export type EFilingsPage = Static<typeof EFilingsPageSchema>

export const EfilingsAmendmentsSchema = Type.Object(
  {
    amendment_chain: Type.Optional(
      Type.Union([
        Type.Array(Type.Number(), {
          description:
            '\nThe first value in the chain is the original filing.  The ordering in the chain reflects the order the\namendments were filed up to the amendment being inspected.\n',
        }),
        Type.Null(),
      ]),
    ),
    depth: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    file_number: Type.Optional(Type.Integer({ description: 'Filing ID number' })),
    last: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    longest_chain: Type.Optional(Type.Union([Type.Array(Type.Number()), Type.Null()])),
    most_recent_filing: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    previous_file_number: Type.Optional(
      Type.Union([Type.Number({ description: '\nPrevious filing ID number\n' }), Type.Null()]),
    ),
  },
  { ref: 'EfilingsAmendments' },
)

export type EfilingsAmendments = Static<typeof EfilingsAmendmentsSchema>

export const EfilingsAmendmentsPageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(EfilingsAmendmentsSchema)),
  },
  { ref: 'EfilingsAmendmentsPage' },
)

export type EfilingsAmendmentsPage = Static<typeof EfilingsAmendmentsPageSchema>

export const ElectionSchema = Type.Object(
  {
    candidate_election_year: Type.Optional(Type.Integer()),
    candidate_id: Type.Optional(Type.String()),
    candidate_name: Type.Optional(Type.String()),
    candidate_pcc_id: Type.Optional(Type.String()),
    candidate_pcc_name: Type.Optional(Type.String()),
    cash_on_hand_end_period: Type.Optional(Type.Number()),
    committee_ids: Type.Optional(Type.Array(Type.String())),
    coverage_end_date: Type.Optional(Type.String({ format: 'date' })),
    incumbent_challenge_full: Type.Optional(Type.String()),
    party_full: Type.Optional(Type.String()),
    total_disbursements: Type.Optional(Type.Number()),
    total_receipts: Type.Optional(Type.Number()),
  },
  { ref: 'Election' },
)

export type Election = Static<typeof ElectionSchema>

export const ElectionDateSchema = Type.Object(
  {
    active_election: Type.Optional(Type.Boolean()),
    create_date: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'Date the record was created' }),
        Type.Null(),
      ]),
    ),
    election_date: Type.Optional(
      Type.Union([Type.String({ format: 'date', description: 'Date of election' }), Type.Null()]),
    ),
    election_district: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
        }),
        Type.Null(),
      ]),
    ),
    election_notes: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    election_party: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
        }),
        Type.Null(),
      ]),
    ),
    election_state: Type.Optional(
      Type.Union([
        Type.String({ description: 'US state or territory where a candidate runs for office' }),
        Type.Null(),
      ]),
    ),
    election_type_full: Type.Optional(Type.String()),
    election_type_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Election type \nConvention, Primary,\nGeneral, Special,\nRunoff etc.\n',
        }),
        Type.Null(),
      ]),
    ),
    election_year: Type.Optional(
      Type.Union([Type.Integer({ description: 'Year of election' }), Type.Null()]),
    ),
    office_sought: Type.Optional(
      Type.Union([
        Type.String({ description: 'Federal office candidate runs for: H, S or P' }),
        Type.Null(),
      ]),
    ),
    primary_general_date: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    update_date: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'Date the record was updated' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ElectionDate' },
)

export type ElectionDate = Static<typeof ElectionDateSchema>

export const ElectionDatePageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(ElectionDateSchema)),
  },
  { ref: 'ElectionDatePage' },
)

export type ElectionDatePage = Static<typeof ElectionDatePageSchema>

export const ElectionPageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(ElectionSchema)),
  },
  { ref: 'ElectionPage' },
)

export type ElectionPage = Static<typeof ElectionPageSchema>

export const ElectionSearchSchema = Type.Object(
  {
    candidate_status: Type.Optional(Type.String()),
    cycle: Type.Optional(Type.Integer()),
    district: Type.Optional(Type.String()),
    incumbent_id: Type.Optional(Type.String()),
    incumbent_name: Type.Optional(Type.String()),
    office: Type.Optional(Type.String()),
    state: Type.Optional(Type.String()),
  },
  { ref: 'ElectionSearch' },
)

export type ElectionSearch = Static<typeof ElectionSearchSchema>

export const ElectionSearchPageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(ElectionSearchSchema)),
  },
  { ref: 'ElectionSearchPage' },
)

export type ElectionSearchPage = Static<typeof ElectionSearchPageSchema>

export const ElectionSummarySchema = Type.Object(
  {
    count: Type.Optional(Type.Integer()),
    disbursements: Type.Optional(Type.Number()),
    independent_expenditures: Type.Optional(Type.Number()),
    receipts: Type.Optional(Type.Number()),
  },
  { ref: 'ElectionSummary' },
)

export type ElectionSummary = Static<typeof ElectionSummarySchema>

export const ElectioneeringSchema = Type.Object(
  {
    amendment_indicator: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    beginning_image_number: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    calculated_candidate_share: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            '\n"If an electioneering cost targets several candidates, the total cost is\ndivided by the number of candidates. If it only mentions one candidate\nthe full cost of the communication is listed."\n',
        }),
        Type.Null(),
      ]),
    ),
    candidate_district: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_office: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_state: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    committee_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    committee_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    communication_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            '\nIt is the airing, broadcast, cablecast or other dissemination of the communication.\n',
        }),
        Type.Null(),
      ]),
    ),
    disbursement_amount: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    disbursement_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            '\nDisbursement date includes actual disbursements and execution of contracts creating\nan obligation to make disbursements (SB date of disbursement).\n',
        }),
        Type.Null(),
      ]),
    ),
    election_type: Type.Optional(Type.String()),
    file_number: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    link_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    number_of_candidates: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    payee_name: Type.Optional(
      Type.Union([
        Type.String({ description: '\nName of the entity that received the payment.\n' }),
        Type.Null(),
      ]),
    ),
    payee_state: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    pdf_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    public_distribution_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            '\nThe pubic distribution date is the date that triggers disclosure of the\nelectioneering communication (date reported on page 1 of Form 9).\n',
        }),
        Type.Null(),
      ]),
    ),
    purpose_description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    receipt_date: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    report_year: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    sb_image_num: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sb_link_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sub_id: Type.Optional(
      Type.Union([
        Type.Integer({ description: '\nThe identifier for each electioneering record.\n' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Electioneering' },
)

export type Electioneering = Static<typeof ElectioneeringSchema>

export const ElectioneeringByCandidateSchema = Type.Object(
  {
    candidate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_id: Type.Optional(Type.String()),
    candidate_name: Type.Optional(Type.String()),
    committee: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    committee_id: Type.Optional(Type.String()),
    committee_name: Type.Optional(Type.String()),
    count: Type.Optional(Type.Integer()),
    cycle: Type.Optional(Type.Integer()),
    total: Type.Optional(Type.Number()),
  },
  { ref: 'ElectioneeringByCandidate' },
)

export type ElectioneeringByCandidate = Static<typeof ElectioneeringByCandidateSchema>

export const ElectioneeringByCandidatePageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(ElectioneeringByCandidateSchema)),
  },
  { ref: 'ElectioneeringByCandidatePage' },
)

export type ElectioneeringByCandidatePage = Static<typeof ElectioneeringByCandidatePageSchema>

export const SeekInfoSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer()),
    last_indexes: Type.Optional(Type.String()),
    pages: Type.Optional(Type.Integer()),
    per_page: Type.Optional(Type.Integer()),
  },
  { ref: 'SeekInfo' },
)

export type SeekInfo = Static<typeof SeekInfoSchema>

export const ElectioneeringPageSchema = Type.Object(
  {
    pagination: Type.Optional(SeekInfoSchema),
    results: Type.Optional(Type.Array(ElectioneeringSchema)),
  },
  { ref: 'ElectioneeringPage' },
)

export type ElectioneeringPage = Static<typeof ElectioneeringPageSchema>

export const ElectionsListSchema = Type.Object(
  {
    cycle: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    district: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
        }),
        Type.Null(),
      ]),
    ),
    office: Type.Optional(
      Type.Union([
        Type.String({ description: 'Federal office candidate runs for: H, S or P' }),
        Type.Null(),
      ]),
    ),
    state: Type.Optional(
      Type.Union([Type.String({ description: 'US state or territory' }), Type.Null()]),
    ),
  },
  { ref: 'ElectionsList' },
)

export type ElectionsList = Static<typeof ElectionsListSchema>

export const ElectionsListPageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(ElectionsListSchema)),
  },
  { ref: 'ElectionsListPage' },
)

export type ElectionsListPage = Static<typeof ElectionsListPageSchema>

export const EntityReceiptDisbursementTotalsSchema = Type.Object(
  {
    cumulative_candidate_disbursements: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Cumulative candidate disbursements in a two year period, adjusted to avoid double counting.',
        }),
        Type.Null(),
      ]),
    ),
    cumulative_candidate_receipts: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Cumulative candidate receipts in a two year period, adjusted to avoid double counting.',
        }),
        Type.Null(),
      ]),
    ),
    cumulative_pac_disbursements: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Cumulative PAC disbursements in a two year period, adjusted to avoid double counting.',
        }),
        Type.Null(),
      ]),
    ),
    cumulative_pac_receipts: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Cumulative PAC recipts in a two year period, adjusted to avoid double counting.',
        }),
        Type.Null(),
      ]),
    ),
    cumulative_party_disbursements: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Cumulative party disbursements in a two year period, adjusted to avoid double counting.',
        }),
        Type.Null(),
      ]),
    ),
    cumulative_party_receipts: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Cumulative party receipts in a two year period, adjusted to avoid double counting.',
        }),
        Type.Null(),
      ]),
    ),
    cycle: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
        }),
        Type.Null(),
      ]),
    ),
    end_date: Type.Optional(Type.String({ format: 'date' })),
  },
  { ref: 'EntityReceiptDisbursementTotals' },
)

export type EntityReceiptDisbursementTotals = Static<typeof EntityReceiptDisbursementTotalsSchema>

export const EntityReceiptDisbursementTotalsPageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(EntityReceiptDisbursementTotalsSchema)),
  },
  { ref: 'EntityReceiptDisbursementTotalsPage' },
)

export type EntityReceiptDisbursementTotalsPage = Static<
  typeof EntityReceiptDisbursementTotalsPageSchema
>

export const FilingsSchema = Type.Object(
  {
    additional_bank_names: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            '\nAdditional banks or depositories in which the committee deposits funds, holds accounts, rents safety deposit boxes or maintains funds.\n',
        }),
        Type.Null(),
      ]),
    ),
    amendment_chain: Type.Optional(
      Type.Union([
        Type.Array(Type.Number(), {
          description:
            '\nThe first value in the chain is the original filing.  The ordering in the chain reflects the order the\namendments were filed up to the amendment being inspected.\n',
        }),
        Type.Null(),
      ]),
    ),
    amendment_indicator: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '\nThe first value in the chain is the original filing.  The ordering in the chain reflects the order the\namendments were filed up to the amendment being inspected.\n',
        }),
        Type.Null(),
      ]),
    ),
    amendment_version: Type.Optional(
      Type.Union([Type.Integer({ description: '\nAmendment version\n' }), Type.Null()]),
    ),
    bank_depository_city: Type.Optional(
      Type.Union([
        Type.String({ description: '\nCity of bank or depository as reported on the Form 1\n' }),
        Type.Null(),
      ]),
    ),
    bank_depository_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '\nPrimary bank or depository in which the committee deposits funds, holds accounts, rents safety deposit boxes or maintains funds.\n',
        }),
        Type.Null(),
      ]),
    ),
    bank_depository_state: Type.Optional(
      Type.Union([
        Type.String({ description: '\nState of bank or depository as reported on the Form 1\n' }),
        Type.Null(),
      ]),
    ),
    bank_depository_street_1: Type.Optional(
      Type.Union([
        Type.String({
          description: '\nStreet of bank or depository as reported on their Form 1.\n',
        }),
        Type.Null(),
      ]),
    ),
    bank_depository_street_2: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '\nSecond line of the street of bank or depository as reported on the Form 1\n',
        }),
        Type.Null(),
      ]),
    ),
    bank_depository_zip: Type.Optional(
      Type.Union([
        Type.String({
          description: '\nZip code of bank or depository as reported on the Form 1\n',
        }),
        Type.Null(),
      ]),
    ),
    beginning_image_number: Type.Optional(Type.String()),
    candidate_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
        }),
        Type.Null(),
      ]),
    ),
    candidate_name: Type.Optional(
      Type.Union([
        Type.String({ description: 'Name of candidate running for office' }),
        Type.Null(),
      ]),
    ),
    cash_on_hand_beginning_period: Type.Optional(
      Type.Union([
        Type.Number({
          description: 'Balance for the committee at the start of the two-year period',
        }),
        Type.Null(),
      ]),
    ),
    cash_on_hand_end_period: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Ending cash balance on the most recent filing' }),
        Type.Null(),
      ]),
    ),
    committee_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
        }),
        Type.Null(),
      ]),
    ),
    committee_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
        }),
        Type.Null(),
      ]),
    ),
    committee_type: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
        }),
        Type.Null(),
      ]),
    ),
    coverage_end_date: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: 'Ending date of the reporting period' }),
        Type.Null(),
      ]),
    ),
    coverage_start_date: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: 'Beginning date of the reporting period' }),
        Type.Null(),
      ]),
    ),
    csv_url: Type.Optional(Type.String()),
    cycle: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
        }),
        Type.Null(),
      ]),
    ),
    debts_owed_by_committee: Type.Optional(
      Type.Union([Type.Number({ description: 'Debts owed by the committee' }), Type.Null()]),
    ),
    debts_owed_to_committee: Type.Optional(
      Type.Union([Type.Number({ description: 'Debts owed to the committee' }), Type.Null()]),
    ),
    document_description: Type.Optional(Type.String()),
    document_type: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '\nThe type of document for documents other than reports:\n    - 2 24 Hour Contribution Notice\n    - 4 48 Hour Contribution Notice\n    - A Debt Settlement Statement\n    - B Acknowledgment of Receipt of Debt Settlement Statement\n    - C RFAI: Debt Settlement First Notice\n    - D Commission Debt Settlement Review\n    - E Commission Response TO Debt Settlement Request\n    - F Administrative Termination\n    - G Debt Settlement Plan Amendment\n    - H Disavowal Notice\n    - I Disavowal Response\n    - J Conduit Report\n    - K Termination Approval\n    - L Repeat Non-Filer Notice\n    - M Filing Frequency Change Notice\n    - N Paper Amendment to Electronic Report\n    - O Acknowledgment of Filing Frequency Change\n    - S RFAI: Debt Settlement Second\n    - T Miscellaneous Report TO FEC\n    - V Repeat Violation Notice (441A OR 441B)\n    - P Notice of Paper Filing\n    - R F3L Filing Frequency Change Notice\n    - Q Acknowledgment of F3L Filing Frequency Change\n    - U Unregistered Committee Notice\n',
        }),
        Type.Null(),
      ]),
    ),
    document_type_full: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '\nThe type of document for documents other than reports:\n    - 2 24 Hour Contribution Notice\n    - 4 48 Hour Contribution Notice\n    - A Debt Settlement Statement\n    - B Acknowledgment of Receipt of Debt Settlement Statement\n    - C RFAI: Debt Settlement First Notice\n    - D Commission Debt Settlement Review\n    - E Commission Response TO Debt Settlement Request\n    - F Administrative Termination\n    - G Debt Settlement Plan Amendment\n    - H Disavowal Notice\n    - I Disavowal Response\n    - J Conduit Report\n    - K Termination Approval\n    - L Repeat Non-Filer Notice\n    - M Filing Frequency Change Notice\n    - N Paper Amendment to Electronic Report\n    - O Acknowledgment of Filing Frequency Change\n    - S RFAI: Debt Settlement Second\n    - T Miscellaneous Report TO FEC\n    - V Repeat Violation Notice (441A OR 441B)\n    - P Notice of Paper Filing\n    - R F3L Filing Frequency Change Notice\n    - Q Acknowledgment of F3L Filing Frequency Change\n    - U Unregistered Committee Notice\n',
        }),
        Type.Null(),
      ]),
    ),
    election_year: Type.Optional(
      Type.Union([Type.Integer({ description: 'Year of election' }), Type.Null()]),
    ),
    ending_image_number: Type.Optional(Type.String()),
    fec_file_id: Type.Optional(Type.String()),
    fec_url: Type.Optional(Type.String()),
    file_number: Type.Optional(
      Type.Union([Type.Integer({ description: 'Filing ID number' }), Type.Null()]),
    ),
    form_category: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '\nThe forms filed are categorized based on the nature of the filing:\n    - REPORT F3, F3X, F3P, F3L, F4, F5, F7, F13\n    - NOTICE F5, F24, F6, F9, F10, F11\n    - STATEMENT F1, F2\n    - OTHER F1M, F8, F99, F12, FRQ\n',
        }),
        Type.Null(),
      ]),
    ),
    form_type: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The form where the underlying data comes from, for example, Form 1 would appear as F1:\n    - F1   Statement of Organization\n    - F1M  Notification of Multicandidate Status\n    - F2   Statement of Candidacy\n    - F3   Report of Receipts and Disbursements for an Authorized Committee\n    - F3P  Report of Receipts and Disbursements by an Authorized Committee of a Candidate for     The Office of President or Vice President\n    - F3L  Report of Contributions Bundled by Lobbyists/Registrants and Lobbyist/Registrant PACs\n    - F3X  Report of Receipts and Disbursements for other than an Authorized Committee\n    - F4   Report of Receipts and Disbursements for a Committee or Organization Supporting a Nomination Convention\n    - F5   Report of Independent Expenditures Made and Contributions Received\n    - F6   48 Hour Notice of Contributions/Loans Received\n    - F7   Report of Communication Costs by Corporations and Membership Organizations\n    - F8   Debt Settlement Plan\n    - F9   24 Hour Notice of Disbursements for Electioneering Communications\n    - F13  Report of Donations Accepted for Inaugural Committee\n    - F99  Miscellaneous Text\n    - FRQ  Request for Additional Information\n',
        }),
        Type.Null(),
      ]),
    ),
    house_personal_funds: Type.Optional(
      Type.Union([Type.Number({ description: 'House personal funds' }), Type.Null()]),
    ),
    html_url: Type.Optional(
      Type.Union([Type.String({ description: '\nHTML link to the filing.\n' }), Type.Null()]),
    ),
    is_amended: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            '\nFalse indicates that a report is the most recent. True indicates that the report has been superseded by an amendment.\n',
        }),
        Type.Null(),
      ]),
    ),
    means_filed: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The method used to file with the FEC, either electronic or on paper.',
        }),
        Type.Null(),
      ]),
    ),
    most_recent: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: '\nReport is either new or is the most-recently filed amendment\n',
        }),
        Type.Null(),
      ]),
    ),
    most_recent_file_number: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    net_donations: Type.Optional(
      Type.Union([Type.Number({ description: 'Net donations' }), Type.Null()]),
    ),
    office: Type.Optional(
      Type.Union([
        Type.String({ description: 'Federal office candidate runs for: H, S or P' }),
        Type.Null(),
      ]),
    ),
    opposition_personal_funds: Type.Optional(
      Type.Union([Type.Number({ description: 'Opposition personal funds' }), Type.Null()]),
    ),
    pages: Type.Optional(
      Type.Union([
        Type.Integer({ description: '\nNumber of pages in the document\n' }),
        Type.Null(),
      ]),
    ),
    party: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
        }),
        Type.Null(),
      ]),
    ),
    pdf_url: Type.Optional(
      Type.Union([Type.String({ description: '\npdf link to the filing\n' }), Type.Null()]),
    ),
    previous_file_number: Type.Optional(
      Type.Union([Type.Integer({ description: '\nPrevious filing ID number\n' }), Type.Null()]),
    ),
    primary_general_indicator: Type.Optional(
      Type.Union([Type.String({ description: '\nPrimary general indicator\n' }), Type.Null()]),
    ),
    receipt_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: 'Date the FEC received the electronic or paper record',
        }),
        Type.Null(),
      ]),
    ),
    report_type: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
        }),
        Type.Null(),
      ]),
    ),
    report_type_full: Type.Optional(Type.String()),
    report_year: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
        }),
        Type.Null(),
      ]),
    ),
    request_type: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Requests for additional information (RFAIs) sent to filers. The request type is based on the type of document filed:\n    - 1 Statement of Organization\n    - 2 Report of Receipts and Expenditures (Form 3 and 3X)\n    - 3 Second Notice - Reports\n    - 4 Request for Additional Information\n    - 5 Informational - Reports\n    - 6 Second Notice - Statement of Organization\n    - 7 Failure to File\n    - 8 From Public Disclosure\n    - 9 From Multi Candidate Status\n',
        }),
        Type.Null(),
      ]),
    ),
    senate_personal_funds: Type.Optional(
      Type.Union([Type.Number({ description: 'Senate personal funds' }), Type.Null()]),
    ),
    state: Type.Optional(
      Type.Union([
        Type.String({ description: 'US state or territory where a candidate runs for office' }),
        Type.Null(),
      ]),
    ),
    sub_id: Type.Optional(Type.String()),
    total_communication_cost: Type.Optional(
      Type.Union([Type.Number({ description: 'Total communications cost' }), Type.Null()]),
    ),
    total_disbursements: Type.Optional(
      Type.Union([Type.Number({ description: 'Total disbursements' }), Type.Null()]),
    ),
    total_independent_expenditures: Type.Optional(
      Type.Union([Type.Number({ description: 'Total independent expenditures' }), Type.Null()]),
    ),
    total_individual_contributions: Type.Optional(
      Type.Union([Type.Number({ description: 'Total individual contributions' }), Type.Null()]),
    ),
    total_receipts: Type.Optional(
      Type.Union([Type.Number({ description: 'Total receipts' }), Type.Null()]),
    ),
    treasurer_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
        }),
        Type.Null(),
      ]),
    ),
    update_date: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: 'Date the record was updated' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Filings' },
)

export type Filings = Static<typeof FilingsSchema>

export const FilingsPageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(FilingsSchema)),
  },
  { ref: 'FilingsPage' },
)

export type FilingsPage = Static<typeof FilingsPageSchema>

export const IETotalsByCandidateSchema = Type.Object(
  {
    candidate_id: Type.Optional(Type.String()),
    cycle: Type.Optional(Type.Integer()),
    support_oppose_indicator: Type.Optional(Type.String()),
    total: Type.Optional(Type.Number()),
  },
  { ref: 'IETotalsByCandidate' },
)

export type IETotalsByCandidate = Static<typeof IETotalsByCandidateSchema>

export const IETotalsByCandidatePageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(IETotalsByCandidateSchema)),
  },
  { ref: 'IETotalsByCandidatePage' },
)

export type IETotalsByCandidatePage = Static<typeof IETotalsByCandidatePageSchema>

export const OperationsLogSchema = Type.Object(
  {
    amendment_indicator: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Amendent types:\n    -N   new\n    -A   amendment\n    -T   terminated\n    -C   consolidated\n    -M   multi-candidate\n    -S   secondary\n\nNULL might be new or amendment. If amendment indicator is null and the filings is the first or first in a chain treat it as if it was a new. If it is not the first or first in a chain then treat the filing as an amendment.\n',
        }),
        Type.Null(),
      ]),
    ),
    beginning_image_number: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '\nUnique identifier for the electronic or paper report. This number is used to construct\nPDF URLs to the original document.\n',
        }),
        Type.Null(),
      ]),
    ),
    candidate_committee_id: Type.Optional(
      Type.Union([
        Type.String({ description: '\nA unique identifier of the registered filer.\n' }),
        Type.Null(),
      ]),
    ),
    coverage_end_date: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'Ending date of the reporting period' }),
        Type.Null(),
      ]),
    ),
    coverage_start_date: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'Beginning date of the reporting period' }),
        Type.Null(),
      ]),
    ),
    ending_image_number: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Image number is an unique identifier for each page the electronic or paper report. The last image number corresponds to the image number for the last page of the document.',
        }),
        Type.Null(),
      ]),
    ),
    form_type: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The form where the underlying data comes from, for example, Form 1 would appear as F1:\n    - F1   Statement of Organization\n    - F1M  Notification of Multicandidate Status\n    - F2   Statement of Candidacy\n    - F3   Report of Receipts and Disbursements for an Authorized Committee\n    - F3P  Report of Receipts and Disbursements by an Authorized Committee of a Candidate for     The Office of President or Vice President\n    - F3L  Report of Contributions Bundled by Lobbyists/Registrants and Lobbyist/Registrant PACs\n    - F3X  Report of Receipts and Disbursements for other than an Authorized Committee\n    - F4   Report of Receipts and Disbursements for a Committee or Organization Supporting a Nomination Convention\n    - F5   Report of Independent Expenditures Made and Contributions Received\n    - F6   48 Hour Notice of Contributions/Loans Received\n    - F7   Report of Communication Costs by Corporations and Membership Organizations\n    - F8   Debt Settlement Plan\n    - F9   24 Hour Notice of Disbursements for Electioneering Communications\n    - F13  Report of Donations Accepted for Inaugural Committee\n    - F99  Miscellaneous Text\n    - FRQ  Request for Additional Information\n',
        }),
        Type.Null(),
      ]),
    ),
    receipt_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Date the FEC received the electronic or paper record',
        }),
        Type.Null(),
      ]),
    ),
    report_type: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
        }),
        Type.Null(),
      ]),
    ),
    report_year: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
        }),
        Type.Null(),
      ]),
    ),
    status_num: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            '\nStatus of the transactional report.\n    -0- Transaction is entered \n          into the system.\n          But not verified.\n    -1- Transaction is verified.\n',
        }),
        Type.Null(),
      ]),
    ),
    sub_id: Type.Optional(
      Type.Integer({ description: '\nA unique identifier of the transactional report.\n' }),
    ),
    summary_data_complete_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: '\nDate when the report is entered into the database\n',
        }),
        Type.Null(),
      ]),
    ),
    summary_data_verification_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: '\nSame day or a day after the report is loaded in the database\n',
        }),
        Type.Null(),
      ]),
    ),
    transaction_data_complete_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: '\nDate when the report is processed completely\n',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'OperationsLog' },
)

export type OperationsLog = Static<typeof OperationsLogSchema>

export const OperationsLogPageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(OperationsLogSchema)),
  },
  { ref: 'OperationsLogPage' },
)

export type OperationsLogPage = Static<typeof OperationsLogPageSchema>

export const PresidentialByCandidateSchema = Type.Object(
  {
    candidate_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n  -P00000001    All candidates\n  -P00000002    Democrasts\n  -P00000003    Republicans\n',
        }),
        Type.Null(),
      ]),
    ),
    candidate_last_name: Type.Optional(
      Type.Union([Type.String({ description: '\nCandidate last name\n' }), Type.Null()]),
    ),
    candidate_party_affiliation: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
        }),
        Type.Null(),
      ]),
    ),
    contributor_state: Type.Optional(
      Type.Union([Type.String({ maxLength: 2, description: 'State of contributor' }), Type.Null()]),
    ),
    election_year: Type.Optional(
      Type.Union([Type.Integer({ description: 'Year of election' }), Type.Null()]),
    ),
    net_receipts: Type.Optional(
      Type.Union([Type.Number({ description: 'Net contributions' }), Type.Null()]),
    ),
    rounded_net_receipts: Type.Optional(
      Type.Union([Type.Number({ description: '\nNet receipts, in millions\n' }), Type.Null()]),
    ),
  },
  { ref: 'PresidentialByCandidate' },
)

export type PresidentialByCandidate = Static<typeof PresidentialByCandidateSchema>

export const PresidentialByCandidatePageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(PresidentialByCandidateSchema)),
  },
  { ref: 'PresidentialByCandidatePage' },
)

export type PresidentialByCandidatePage = Static<typeof PresidentialByCandidatePageSchema>

export const PresidentialBySizeSchema = Type.Object(
  {
    candidate_id: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 0,
          description:
            '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n  -P00000001    All candidates\n  -P00000002    Democrasts\n  -P00000003    Republicans\n',
        }),
        Type.Null(),
      ]),
    ),
    contribution_receipt_amount: Type.Optional(
      Type.Union([Type.Number({ description: '\nContributions received\n' }), Type.Null()]),
    ),
    election_year: Type.Optional(
      Type.Union([Type.Integer({ description: 'Year of election' }), Type.Null()]),
    ),
    size: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            '\nThe total all contributions in the following ranges:\n```\n  -0    $200 and under\n  -200  $200.01 - $499.99\n  -500  $500 - $999.99\n  -1000 $1000 - $1999.99\n  -2000 $2000 +\n```\nUnitemized contributions are included in the `0` category.\n',
        }),
        Type.Null(),
      ]),
    ),
    size_range_id: Type.Optional(
      Type.Union([
        Type.Integer({ description: '\nThe total all contributions range id.\n' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'PresidentialBySize' },
)

export type PresidentialBySize = Static<typeof PresidentialBySizeSchema>

export const PresidentialBySizePageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(PresidentialBySizeSchema)),
  },
  { ref: 'PresidentialBySizePage' },
)

export type PresidentialBySizePage = Static<typeof PresidentialBySizePageSchema>

export const PresidentialByStateSchema = Type.Object(
  {
    candidate_id: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 0,
          description:
            '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n  -P00000001    All candidates\n  -P00000002    Democrasts\n  -P00000003    Republicans\n',
        }),
        Type.Null(),
      ]),
    ),
    contribution_receipt_amount: Type.Optional(
      Type.Union([Type.Number({ description: '\nContributions received\n' }), Type.Null()]),
    ),
    contribution_state: Type.Optional(
      Type.Union([Type.String({ maxLength: 2, description: 'State of contributor' }), Type.Null()]),
    ),
    election_year: Type.Optional(
      Type.Union([Type.Integer({ description: 'Year of election' }), Type.Null()]),
    ),
  },
  { ref: 'PresidentialByState' },
)

export type PresidentialByState = Static<typeof PresidentialByStateSchema>

export const PresidentialByStatePageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(PresidentialByStateSchema)),
  },
  { ref: 'PresidentialByStatePage' },
)

export type PresidentialByStatePage = Static<typeof PresidentialByStatePageSchema>

export const PresidentialCoverageSchema = Type.Object(
  {
    candidate_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n  -P00000001    All candidates\n  -P00000002    Democrasts\n  -P00000003    Republicans\n',
        }),
        Type.Null(),
      ]),
    ),
    coverage_end_date: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'Ending date of the reporting period' }),
        Type.Null(),
      ]),
    ),
    election_year: Type.Optional(
      Type.Union([Type.Integer({ description: 'Year of election' }), Type.Null()]),
    ),
  },
  { ref: 'PresidentialCoverage' },
)

export type PresidentialCoverage = Static<typeof PresidentialCoverageSchema>

export const PresidentialCoveragePageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(PresidentialCoverageSchema)),
  },
  { ref: 'PresidentialCoveragePage' },
)

export type PresidentialCoveragePage = Static<typeof PresidentialCoveragePageSchema>

export const PresidentialSummarySchema = Type.Object(
  {
    candidate_contributions_less_repayments: Type.Optional(
      Type.Union([
        Type.Number({ description: '\ncandidate contributions less repayments\n' }),
        Type.Null(),
      ]),
    ),
    candidate_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n  -P00000001    All candidates\n  -P00000002    Democrasts\n  -P00000003    Republicans\n',
        }),
        Type.Null(),
      ]),
    ),
    candidate_last_name: Type.Optional(
      Type.Union([Type.String({ description: '\nCandidate last name\n' }), Type.Null()]),
    ),
    candidate_name: Type.Optional(
      Type.Union([
        Type.String({ description: 'Name of candidate running for office' }),
        Type.Null(),
      ]),
    ),
    candidate_party_affiliation: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
        }),
        Type.Null(),
      ]),
    ),
    cash_on_hand_end: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Ending cash balance on the most recent filing' }),
        Type.Null(),
      ]),
    ),
    committee_designation: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
        }),
        Type.Null(),
      ]),
    ),
    committee_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
        }),
        Type.Null(),
      ]),
    ),
    committee_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
        }),
        Type.Null(),
      ]),
    ),
    committee_type: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
        }),
        Type.Null(),
      ]),
    ),
    debts_owed_by_committee: Type.Optional(
      Type.Union([Type.Number({ description: 'Debts owed by the committee' }), Type.Null()]),
    ),
    disbursements_less_offsets: Type.Optional(
      Type.Union([Type.Number({ description: '\ndisbursements less offsets\n' }), Type.Null()]),
    ),
    election_year: Type.Optional(
      Type.Union([Type.Integer({ description: 'Year of election' }), Type.Null()]),
    ),
    exempt_legal_accounting_disbursement: Type.Optional(
      Type.Union([
        Type.Number({ description: '\nexempt legal accounting disbursement\n' }),
        Type.Null(),
      ]),
    ),
    federal_funds: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Federal funds: Public funding of presidential elections means that qualified presidential candidates                 receive federal government funds to pay for the valid expenses of their political campaigns                 in both the primary and general elections.',
        }),
        Type.Null(),
      ]),
    ),
    fundraising_disbursements: Type.Optional(
      Type.Union([Type.Number({ description: '\nfundraising disbursements\n' }), Type.Null()]),
    ),
    individual_contributions_less_refunds: Type.Optional(
      Type.Union([
        Type.Number({ description: '\nindividual contributions less refunds\n' }),
        Type.Null(),
      ]),
    ),
    net_receipts: Type.Optional(
      Type.Union([Type.Number({ description: '\nContributions received\n' }), Type.Null()]),
    ),
    offsets_to_operating_expenditures: Type.Optional(
      Type.Union([Type.Number({ description: 'Offsets to operating expenditures' }), Type.Null()]),
    ),
    operating_expenditures: Type.Optional(
      Type.Union([Type.Number({ description: 'Total operating expenditures' }), Type.Null()]),
    ),
    other_disbursements: Type.Optional(
      Type.Union([Type.Number({ description: 'Other disbursements' }), Type.Null()]),
    ),
    pac_contributions_less_refunds: Type.Optional(
      Type.Union([Type.Number({ description: '\npac contributions less refunds\n' }), Type.Null()]),
    ),
    party_contributions_less_refunds: Type.Optional(
      Type.Union([
        Type.Number({ description: '\nparty contributions less refunds\n' }),
        Type.Null(),
      ]),
    ),
    repayments_loans_made_by_candidate: Type.Optional(
      Type.Union([
        Type.Number({ description: '\nrepayments loans made by candidate\n' }),
        Type.Null(),
      ]),
    ),
    repayments_other_loans: Type.Optional(
      Type.Union([Type.Number({ description: '\nrepayments other loans\n' }), Type.Null()]),
    ),
    rounded_net_receipts: Type.Optional(
      Type.Union([Type.Number({ description: '\nNet receipts, in millions\n' }), Type.Null()]),
    ),
    total_contribution_refunds: Type.Optional(
      Type.Union([Type.Number({ description: '\ntotal contribution refunds\n' }), Type.Null()]),
    ),
    total_loan_repayments_made: Type.Optional(
      Type.Union([Type.Number({ description: '\ntotal loan repayments made\n' }), Type.Null()]),
    ),
    transfers_from_affiliated_committees: Type.Optional(
      Type.Union([
        Type.Number({ description: '\ntransfers from affiliated committees\n' }),
        Type.Null(),
      ]),
    ),
    transfers_to_other_authorized_committees: Type.Optional(
      Type.Union([
        Type.Number({ description: '\ntransfers to other authorized committees\n' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'PresidentialSummary' },
)

export type PresidentialSummary = Static<typeof PresidentialSummarySchema>

export const PresidentialSummaryPageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(PresidentialSummarySchema)),
  },
  { ref: 'PresidentialSummaryPage' },
)

export type PresidentialSummaryPage = Static<typeof PresidentialSummaryPageSchema>

export const RadAnalystSchema = Type.Object(
  {
    analyst_id: Type.Optional(
      Type.Union([Type.Number({ description: 'ID of RAD analyst.' }), Type.Null()]),
    ),
    analyst_short_id: Type.Optional(
      Type.Union([Type.Number({ description: 'Short ID of RAD analyst.' }), Type.Null()]),
    ),
    assignment_update_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: 'Date of most recent RAD analyst assignment change',
        }),
        Type.Null(),
      ]),
    ),
    committee_id: Type.String({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    }),
    committee_name: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description:
            'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
        }),
        Type.Null(),
      ]),
    ),
    email: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 100, description: 'Email of RAD analyst' }),
        Type.Null(),
      ]),
    ),
    first_name: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'Fist name of RAD analyst' }),
        Type.Null(),
      ]),
    ),
    last_name: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 100, description: 'Last name of RAD analyst' }),
        Type.Null(),
      ]),
    ),
    rad_branch: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 100, description: 'Branch of RAD analyst' }),
        Type.Null(),
      ]),
    ),
    telephone_ext: Type.Optional(
      Type.Union([Type.Number({ description: 'Telephone extension of RAD analyst' }), Type.Null()]),
    ),
    title: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 100, description: 'Title of RAD analyst' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'RadAnalyst' },
)

export type RadAnalyst = Static<typeof RadAnalystSchema>

export const RadAnalystPageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(RadAnalystSchema)),
  },
  { ref: 'RadAnalystPage' },
)

export type RadAnalystPage = Static<typeof RadAnalystPageSchema>

export const ReportDateSchema = Type.Object(
  {
    create_date: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: 'Date the record was created' }),
        Type.Null(),
      ]),
    ),
    due_date: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: 'Date the report is due' }),
        Type.Null(),
      ]),
    ),
    report_type: Type.Optional(Type.String()),
    report_type_full: Type.Optional(Type.String()),
    report_year: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
        }),
        Type.Null(),
      ]),
    ),
    update_date: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: 'Date the record was updated' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ReportDate' },
)

export type ReportDate = Static<typeof ReportDateSchema>

export const ReportDatePageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(ReportDateSchema)),
  },
  { ref: 'ReportDatePage' },
)

export type ReportDatePage = Static<typeof ReportDatePageSchema>

export const ReportTypeSchema = Type.Object(
  {
    report_type: Type.String({
      description:
        'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
    }),
    report_type_full: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ReportType' },
)

export type ReportType = Static<typeof ReportTypeSchema>

export const ScheduleASchema = Type.Object(
  {
    amendment_indicator: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    amendment_indicator_desc: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    back_reference_schedule_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    back_reference_transaction_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_first_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
        }),
        Type.Null(),
      ]),
    ),
    candidate_last_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_middle_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_name: Type.Optional(
      Type.Union([
        Type.String({ description: 'Name of candidate running for office' }),
        Type.Null(),
      ]),
    ),
    candidate_office: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_office_district: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
        }),
        Type.Null(),
      ]),
    ),
    candidate_office_full: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_office_state: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_office_state_full: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_prefix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_suffix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    committee: Type.Optional(CommitteeHistorySchema),
    committee_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
        }),
        Type.Null(),
      ]),
    ),
    committee_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
        }),
        Type.Null(),
      ]),
    ),
    conduit_committee_city: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    conduit_committee_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    conduit_committee_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    conduit_committee_state: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    conduit_committee_street1: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    conduit_committee_street2: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    conduit_committee_zip: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    contribution_receipt_amount: Type.Optional(Type.Number()),
    contribution_receipt_date: Type.Optional(
      Type.Union([Type.String({ format: 'date' }), Type.Null()]),
    ),
    contributor: Type.Optional(CommitteeHistorySchema),
    contributor_aggregate_ytd: Type.Optional(Type.Number()),
    contributor_city: Type.Optional(
      Type.Union([Type.String({ description: 'City of contributor' }), Type.Null()]),
    ),
    contributor_employer: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Employer of contributor, filers need to make an effort to gather this information',
        }),
        Type.Null(),
      ]),
    ),
    contributor_first_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    contributor_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The FEC identifier should be represented here if the contributor is registered with the FEC.',
        }),
        Type.Null(),
      ]),
    ),
    contributor_last_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    contributor_middle_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    contributor_name: Type.Optional(
      Type.Union([Type.String({ description: 'Name of contributor' }), Type.Null()]),
    ),
    contributor_occupation: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Occupation of contributor, filers need to make an effort to gather this information',
        }),
        Type.Null(),
      ]),
    ),
    contributor_prefix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    contributor_state: Type.Optional(
      Type.Union([Type.String({ description: 'State of contributor' }), Type.Null()]),
    ),
    contributor_street_1: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    contributor_street_2: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    contributor_suffix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    contributor_zip: Type.Optional(
      Type.Union([Type.String({ description: 'Zip code of contributor' }), Type.Null()]),
    ),
    donor_committee_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    election_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    election_type_full: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    entity_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    entity_type_desc: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    fec_election_type_desc: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    fec_election_year: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    file_number: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    filing_form: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    image_number: Type.Optional(Type.String()),
    increased_limit: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    is_individual: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    line_number: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    line_number_label: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    link_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    load_date: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    memo_code: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    memo_code_full: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    memo_text: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    memoed_subtotal: Type.Optional(Type.Boolean()),
    national_committee_nonfederal_account: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    original_sub_id: Type.Optional(Type.String()),
    pdf_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    receipt_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    receipt_type_desc: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    receipt_type_full: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    recipient_committee_designation: Type.Optional(
      Type.Union([Type.String({ maxLength: 1 }), Type.Null()]),
    ),
    recipient_committee_org_type: Type.Optional(
      Type.Union([Type.String({ maxLength: 1 }), Type.Null()]),
    ),
    recipient_committee_type: Type.Optional(
      Type.Union([Type.String({ maxLength: 1 }), Type.Null()]),
    ),
    report_type: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
        }),
        Type.Null(),
      ]),
    ),
    report_year: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
        }),
        Type.Null(),
      ]),
    ),
    schedule_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    schedule_type_full: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sub_id: Type.Optional(Type.String()),
    transaction_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    two_year_transaction_period: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            '\nThis is a two-year period that is derived from the year a transaction took place in the\nItemized Schedule A and Schedule B tables. In cases where we have the date of the transaction\n(contribution_receipt_date in schedules/schedule_a, disbursement_date in schedules/schedule_b)\nthe two_year_transaction_period is named after the ending, even-numbered year. If we do not\nhave the date  of the transaction, we fall back to using the report year (report_year in both\ntables) instead,  making the same cycle adjustment as necessary. If no transaction year is\nspecified, the results default to the most current cycle.\n',
        }),
        Type.Null(),
      ]),
    ),
    unused_contbr_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ScheduleA' },
)

export type ScheduleA = Static<typeof ScheduleASchema>

export const ScheduleAByEmployerSchema = Type.Object(
  {
    committee_id: Type.String({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    }),
    count: Type.Optional(
      Type.Union([
        Type.Integer({ description: '\nNumber of records making up the total.\n' }),
        Type.Null(),
      ]),
    ),
    cycle: Type.Integer({
      description:
        '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
    }),
    employer: Type.String({
      description: "Employer of contributor as reported on the committee's filing",
    }),
    total: Type.Optional(
      Type.Union([Type.Number({ description: 'Sum of transactions' }), Type.Null()]),
    ),
  },
  { ref: 'ScheduleAByEmployer' },
)

export type ScheduleAByEmployer = Static<typeof ScheduleAByEmployerSchema>

export const ScheduleAByEmployerPageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(ScheduleAByEmployerSchema)),
  },
  { ref: 'ScheduleAByEmployerPage' },
)

export type ScheduleAByEmployerPage = Static<typeof ScheduleAByEmployerPageSchema>

export const ScheduleAByOccupationSchema = Type.Object(
  {
    committee_id: Type.String({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    }),
    count: Type.Optional(
      Type.Union([
        Type.Integer({ description: '\nNumber of records making up the total.\n' }),
        Type.Null(),
      ]),
    ),
    cycle: Type.Integer({
      description:
        '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
    }),
    occupation: Type.String({
      description: "Occupation of contributor as reported on the committee's filing",
    }),
    total: Type.Optional(
      Type.Union([Type.Number({ description: 'Sum of transactions' }), Type.Null()]),
    ),
  },
  { ref: 'ScheduleAByOccupation' },
)

export type ScheduleAByOccupation = Static<typeof ScheduleAByOccupationSchema>

export const ScheduleAByOccupationPageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(ScheduleAByOccupationSchema)),
  },
  { ref: 'ScheduleAByOccupationPage' },
)

export type ScheduleAByOccupationPage = Static<typeof ScheduleAByOccupationPageSchema>

export const ScheduleABySizeSchema = Type.Object(
  {
    committee_id: Type.String({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    }),
    count: Type.Optional(
      Type.Union([
        Type.Integer({ description: '\nNumber of records making up the total.\n' }),
        Type.Null(),
      ]),
    ),
    cycle: Type.Integer({
      description:
        '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
    }),
    size: Type.Integer(),
    total: Type.Optional(
      Type.Union([Type.Number({ description: 'Sum of transactions' }), Type.Null()]),
    ),
  },
  { ref: 'ScheduleABySize' },
)

export type ScheduleABySize = Static<typeof ScheduleABySizeSchema>

export const ScheduleABySizeCandidateSchema = Type.Object(
  {
    candidate_id: Type.Optional(Type.String()),
    count: Type.Optional(Type.Integer()),
    cycle: Type.Optional(Type.Integer()),
    size: Type.Optional(Type.Integer()),
    total: Type.Optional(Type.Number()),
  },
  { ref: 'ScheduleABySizeCandidate' },
)

export type ScheduleABySizeCandidate = Static<typeof ScheduleABySizeCandidateSchema>

export const ScheduleABySizeCandidatePageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(ScheduleABySizeCandidateSchema)),
  },
  { ref: 'ScheduleABySizeCandidatePage' },
)

export type ScheduleABySizeCandidatePage = Static<typeof ScheduleABySizeCandidatePageSchema>

export const ScheduleABySizePageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(ScheduleABySizeSchema)),
  },
  { ref: 'ScheduleABySizePage' },
)

export type ScheduleABySizePage = Static<typeof ScheduleABySizePageSchema>

export const ScheduleAByStateSchema = Type.Object(
  {
    committee_id: Type.String({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    }),
    count: Type.Optional(
      Type.Union([
        Type.Integer({ description: '\nNumber of records making up the total.\n' }),
        Type.Null(),
      ]),
    ),
    cycle: Type.Integer({
      description:
        '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
    }),
    state: Type.String({ description: 'US state or territory' }),
    state_full: Type.String({ description: 'US state or territory' }),
    total: Type.Optional(
      Type.Union([Type.Number({ description: 'Sum of transactions' }), Type.Null()]),
    ),
  },
  { ref: 'ScheduleAByState' },
)

export type ScheduleAByState = Static<typeof ScheduleAByStateSchema>

export const ScheduleAByStateCandidateSchema = Type.Object(
  {
    candidate_id: Type.Optional(Type.String()),
    count: Type.Optional(Type.Integer()),
    cycle: Type.Optional(Type.Integer()),
    state: Type.Optional(Type.String()),
    state_full: Type.Optional(Type.String()),
    total: Type.Optional(Type.Number()),
  },
  { ref: 'ScheduleAByStateCandidate' },
)

export type ScheduleAByStateCandidate = Static<typeof ScheduleAByStateCandidateSchema>

export const ScheduleAByStateCandidatePageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(ScheduleAByStateCandidateSchema)),
  },
  { ref: 'ScheduleAByStateCandidatePage' },
)

export type ScheduleAByStateCandidatePage = Static<typeof ScheduleAByStateCandidatePageSchema>

export const ScheduleAByStatePageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(ScheduleAByStateSchema)),
  },
  { ref: 'ScheduleAByStatePage' },
)

export type ScheduleAByStatePage = Static<typeof ScheduleAByStatePageSchema>

export const ScheduleAByStateRecipientTotalsSchema = Type.Object(
  {
    committee_type: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
        }),
        Type.Null(),
      ]),
    ),
    committee_type_full: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
        }),
        Type.Null(),
      ]),
    ),
    count: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Number of records making up the total.' }),
        Type.Null(),
      ]),
    ),
    cycle: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
        }),
        Type.Null(),
      ]),
    ),
    state: Type.Optional(
      Type.Union([Type.String({ description: 'US state or territory' }), Type.Null()]),
    ),
    state_full: Type.Optional(
      Type.Union([Type.String({ description: 'US state or territory' }), Type.Null()]),
    ),
    total: Type.Optional(
      Type.Union([Type.Number({ description: 'The calculated total.' }), Type.Null()]),
    ),
  },
  { ref: 'ScheduleAByStateRecipientTotals' },
)

export type ScheduleAByStateRecipientTotals = Static<typeof ScheduleAByStateRecipientTotalsSchema>

export const ScheduleAByStateRecipientTotalsPageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(ScheduleAByStateRecipientTotalsSchema)),
  },
  { ref: 'ScheduleAByStateRecipientTotalsPage' },
)

export type ScheduleAByStateRecipientTotalsPage = Static<
  typeof ScheduleAByStateRecipientTotalsPageSchema
>

export const ScheduleAByZipSchema = Type.Object(
  {
    committee_id: Type.String({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    }),
    count: Type.Optional(
      Type.Union([
        Type.Integer({ description: '\nNumber of records making up the total.\n' }),
        Type.Null(),
      ]),
    ),
    cycle: Type.Integer({
      description:
        '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
    }),
    state: Type.Optional(
      Type.Union([Type.String({ description: 'US state or territory' }), Type.Null()]),
    ),
    state_full: Type.Optional(
      Type.Union([Type.String({ description: 'US state or territory' }), Type.Null()]),
    ),
    total: Type.Optional(
      Type.Union([Type.Number({ description: 'Sum of transactions' }), Type.Null()]),
    ),
    zip: Type.String(),
  },
  { ref: 'ScheduleAByZip' },
)

export type ScheduleAByZip = Static<typeof ScheduleAByZipSchema>

export const ScheduleAByZipPageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(ScheduleAByZipSchema)),
  },
  { ref: 'ScheduleAByZipPage' },
)

export type ScheduleAByZipPage = Static<typeof ScheduleAByZipPageSchema>

export const ScheduleAEfileSchema = Type.Object(
  {
    amendment_indicator: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    back_reference_schedule_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    back_reference_transaction_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    beginning_image_number: Type.Optional(Type.String()),
    committee: Type.Optional(CommitteeHistorySchema),
    committee_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
        }),
        Type.Null(),
      ]),
    ),
    conduit_committee_city: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    conduit_committee_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    conduit_committee_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    conduit_committee_state: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    conduit_committee_street1: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    conduit_committee_street2: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    conduit_committee_zip: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    contribution_receipt_amount: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    contribution_receipt_date: Type.Optional(
      Type.Union([Type.String({ format: 'date' }), Type.Null()]),
    ),
    contributor_aggregate_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    contributor_city: Type.Optional(
      Type.Union([Type.String({ description: 'City of contributor' }), Type.Null()]),
    ),
    contributor_employer: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Employer of contributor, filers need to make an effort to gather this information',
        }),
        Type.Null(),
      ]),
    ),
    contributor_first_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    contributor_last_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    contributor_middle_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    contributor_name: Type.Optional(Type.String()),
    contributor_occupation: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Occupation of contributor, filers need to make an effort to gather this information',
        }),
        Type.Null(),
      ]),
    ),
    contributor_prefix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    contributor_state: Type.Optional(
      Type.Union([Type.String({ description: 'State of contributor' }), Type.Null()]),
    ),
    contributor_suffix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    contributor_zip: Type.Optional(
      Type.Union([Type.String({ description: 'Zip code of contributor' }), Type.Null()]),
    ),
    csv_url: Type.Optional(Type.String()),
    cycle: Type.Optional(Type.Integer()),
    entity_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    fec_election_type_desc: Type.Optional(Type.String()),
    fec_url: Type.Optional(Type.String()),
    file_number: Type.Integer(),
    filing: Type.Optional(EFilingsSchema),
    image_number: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '\nAn unique identifier for each page where the electronic or paper filing is reported.\n',
        }),
        Type.Null(),
      ]),
    ),
    line_number: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    load_timestamp: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    memo_code: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    memo_text: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    pdf_url: Type.Optional(Type.String()),
    pgo: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    related_line_number: Type.Integer(),
    report_type: Type.Optional(Type.String()),
    transaction_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ScheduleAEfile' },
)

export type ScheduleAEfile = Static<typeof ScheduleAEfileSchema>

export const ScheduleAEfilePageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(ScheduleAEfileSchema)),
  },
  { ref: 'ScheduleAEfilePage' },
)

export type ScheduleAEfilePage = Static<typeof ScheduleAEfilePageSchema>

export const ScheduleAPageSchema = Type.Object(
  {
    pagination: Type.Optional(SeekInfoSchema),
    results: Type.Optional(Type.Array(ScheduleASchema)),
  },
  { ref: 'ScheduleAPage' },
)

export type ScheduleAPage = Static<typeof ScheduleAPageSchema>

export const ScheduleBSchema = Type.Object(
  {
    amendment_indicator: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    amendment_indicator_desc: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    back_reference_schedule_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    back_reference_transaction_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    beneficiary_committee_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_first_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
        }),
        Type.Null(),
      ]),
    ),
    candidate_last_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_middle_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_name: Type.Optional(
      Type.Union([
        Type.String({ description: 'Name of candidate running for office' }),
        Type.Null(),
      ]),
    ),
    candidate_office: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_office_description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_office_district: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_office_state: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_office_state_full: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_prefix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_suffix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    category_code: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    category_code_full: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    comm_dt: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    committee: Type.Optional(CommitteeHistorySchema),
    committee_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
        }),
        Type.Null(),
      ]),
    ),
    conduit_committee_city: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    conduit_committee_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    conduit_committee_state: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    conduit_committee_street1: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    conduit_committee_street2: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    conduit_committee_zip: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    disbursement_amount: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    disbursement_date: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    disbursement_description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    disbursement_purpose_category: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    disbursement_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    disbursement_type_description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    election_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    election_type_full: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    entity_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    entity_type_desc: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    fec_election_type_desc: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    fec_election_year: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    file_number: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    filing_form: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    image_number: Type.Optional(Type.String()),
    line_number: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    line_number_label: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    link_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    load_date: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    memo_code: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    memo_code_full: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    memo_text: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    memoed_subtotal: Type.Optional(Type.Boolean()),
    national_committee_nonfederal_account: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    original_sub_id: Type.Optional(Type.String()),
    payee_employer: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    payee_first_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    payee_last_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    payee_middle_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    payee_occupation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    payee_prefix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    payee_suffix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    pdf_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    recipient_city: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    recipient_committee: Type.Optional(CommitteeHistorySchema),
    recipient_committee_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    recipient_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    recipient_state: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    recipient_zip: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ref_disp_excess_flg: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    report_type: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
        }),
        Type.Null(),
      ]),
    ),
    report_year: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
        }),
        Type.Null(),
      ]),
    ),
    schedule_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    schedule_type_full: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    semi_annual_bundled_refund: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    spender_committee_designation: Type.Optional(
      Type.Union([Type.String({ maxLength: 1 }), Type.Null()]),
    ),
    spender_committee_org_type: Type.Optional(
      Type.Union([Type.String({ maxLength: 1 }), Type.Null()]),
    ),
    spender_committee_type: Type.Optional(Type.Union([Type.String({ maxLength: 1 }), Type.Null()])),
    sub_id: Type.Optional(Type.String()),
    transaction_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    two_year_transaction_period: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            '\nThis is a two-year period that is derived from the year a transaction took place in the\nItemized Schedule A and Schedule B tables. In cases where we have the date of the transaction\n(contribution_receipt_date in schedules/schedule_a, disbursement_date in schedules/schedule_b)\nthe two_year_transaction_period is named after the ending, even-numbered year. If we do not\nhave the date  of the transaction, we fall back to using the report year (report_year in both\ntables) instead,  making the same cycle adjustment as necessary. If no transaction year is\nspecified, the results default to the most current cycle.\n',
        }),
        Type.Null(),
      ]),
    ),
    unused_recipient_committee_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ScheduleB' },
)

export type ScheduleB = Static<typeof ScheduleBSchema>

export const ScheduleBByPurposeSchema = Type.Object(
  {
    committee_id: Type.String({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    }),
    count: Type.Optional(
      Type.Union([
        Type.Integer({ description: '\nNumber of records making up the total.\n' }),
        Type.Null(),
      ]),
    ),
    cycle: Type.Integer({
      description:
        '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
    }),
    memo_count: Type.Optional(
      Type.Union([
        Type.Integer({ description: '\nNumber of records making up the total.\n' }),
        Type.Null(),
      ]),
    ),
    memo_total: Type.Optional(
      Type.Union([
        Type.Number({
          description: '\nSchedule B disbursements aggregated by memoed items only\n',
        }),
        Type.Null(),
      ]),
    ),
    purpose: Type.String({ description: 'Purpose of the expenditure' }),
    total: Type.Optional(
      Type.Union([
        Type.Number({
          description: '\nSchedule B disbursements aggregated by non-memoed items only\n',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ScheduleBByPurpose' },
)

export type ScheduleBByPurpose = Static<typeof ScheduleBByPurposeSchema>

export const ScheduleBByPurposePageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(ScheduleBByPurposeSchema)),
  },
  { ref: 'ScheduleBByPurposePage' },
)

export type ScheduleBByPurposePage = Static<typeof ScheduleBByPurposePageSchema>

export const ScheduleBByRecipientSchema = Type.Object(
  {
    committee_id: Type.String({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    }),
    committee_total_disbursements: Type.Optional(
      Type.Union([Type.Number({ description: 'Disbursements' }), Type.Null()]),
    ),
    count: Type.Optional(
      Type.Union([
        Type.Integer({ description: '\nNumber of records making up the total.\n' }),
        Type.Null(),
      ]),
    ),
    cycle: Type.Integer({
      description:
        '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
    }),
    memo_count: Type.Optional(
      Type.Union([
        Type.Integer({ description: '\nNumber of records making up the total.\n' }),
        Type.Null(),
      ]),
    ),
    memo_total: Type.Optional(
      Type.Union([
        Type.Number({
          description: '\nSchedule B disbursements aggregated by memoed items only\n',
        }),
        Type.Null(),
      ]),
    ),
    recipient_disbursement_percent: Type.Optional(Type.Number()),
    recipient_name: Type.String({ description: 'Name of the entity receiving the disbursement' }),
    total: Type.Optional(
      Type.Union([
        Type.Number({
          description: '\nSchedule B disbursements aggregated by non-memoed items only\n',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ScheduleBByRecipient' },
)

export type ScheduleBByRecipient = Static<typeof ScheduleBByRecipientSchema>

export const ScheduleBByRecipientIDSchema = Type.Object(
  {
    committee_id: Type.String({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    }),
    committee_name: Type.Optional(Type.String()),
    count: Type.Optional(
      Type.Union([
        Type.Integer({ description: '\nNumber of records making up the total.\n' }),
        Type.Null(),
      ]),
    ),
    cycle: Type.Integer({
      description:
        '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
    }),
    memo_count: Type.Optional(
      Type.Union([
        Type.Integer({ description: '\nNumber of records making up the total.\n' }),
        Type.Null(),
      ]),
    ),
    memo_total: Type.Optional(
      Type.Union([
        Type.Number({
          description: '\nSchedule B disbursements aggregated by memoed items only\n',
        }),
        Type.Null(),
      ]),
    ),
    recipient_id: Type.String({
      description:
        'The FEC identifier should be represented here if the entity receiving the disbursement is registered with the FEC.',
    }),
    recipient_name: Type.Optional(Type.String()),
    total: Type.Optional(
      Type.Union([
        Type.Number({
          description: '\nSchedule B disbursements aggregated by non-memoed items only\n',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ScheduleBByRecipientID' },
)

export type ScheduleBByRecipientID = Static<typeof ScheduleBByRecipientIDSchema>

export const ScheduleBByRecipientIDPageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(ScheduleBByRecipientIDSchema)),
  },
  { ref: 'ScheduleBByRecipientIDPage' },
)

export type ScheduleBByRecipientIDPage = Static<typeof ScheduleBByRecipientIDPageSchema>

export const ScheduleBByRecipientPageSchema = Type.Object(
  {
    pagination: Type.Optional(SeekInfoSchema),
    results: Type.Optional(Type.Array(ScheduleBByRecipientSchema)),
  },
  { ref: 'ScheduleBByRecipientPage' },
)

export type ScheduleBByRecipientPage = Static<typeof ScheduleBByRecipientPageSchema>

export const ScheduleBEfileSchema = Type.Object(
  {
    amendment_indicator: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    back_reference_schedule_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    back_reference_transaction_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    beginning_image_number: Type.Optional(Type.String()),
    beneficiary_committee_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_office: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_office_district: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    committee: Type.Optional(CommitteeHistorySchema),
    committee_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
        }),
        Type.Null(),
      ]),
    ),
    csv_url: Type.Optional(Type.String()),
    disbursement_amount: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    disbursement_date: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    disbursement_description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    disbursement_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    entity_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    fec_url: Type.Optional(Type.String()),
    file_number: Type.Integer(),
    filing: Type.Optional(EFilingsSchema),
    image_number: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '\nAn unique identifier for each page where the electronic or paper filing is reported.\n',
        }),
        Type.Null(),
      ]),
    ),
    is_notice: Type.Optional(Type.Boolean()),
    line_number: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    load_timestamp: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    memo_code: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    memo_text: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    payee_name: Type.Optional(Type.String()),
    pdf_url: Type.Optional(Type.String()),
    recipient_city: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    recipient_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    recipient_prefix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    recipient_state: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    recipient_suffix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    recipient_zip: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    related_line_number: Type.Integer(),
    report_type: Type.Optional(Type.String()),
    semi_annual_bundled_refund: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    transaction_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ScheduleBEfile' },
)

export type ScheduleBEfile = Static<typeof ScheduleBEfileSchema>

export const ScheduleBEfilePageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(ScheduleBEfileSchema)),
  },
  { ref: 'ScheduleBEfilePage' },
)

export type ScheduleBEfilePage = Static<typeof ScheduleBEfilePageSchema>

export const ScheduleBPageSchema = Type.Object(
  {
    pagination: Type.Optional(SeekInfoSchema),
    results: Type.Optional(Type.Array(ScheduleBSchema)),
  },
  { ref: 'ScheduleBPage' },
)

export type ScheduleBPage = Static<typeof ScheduleBPageSchema>

export const ScheduleESchema = Type.Object(
  {
    action_code: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    action_code_full: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    amendment_indicator: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Amendent types:\n    -N   new\n    -A   amendment\n    -T   terminated\n    -C   consolidated\n    -M   multi-candidate\n    -S   secondary\n\nNULL might be new or amendment. If amendment indicator is null and the filings is the first or first in a chain treat it as if it was a new. If it is not the first or first in a chain then treat the filing as an amendment.\n',
        }),
        Type.Null(),
      ]),
    ),
    amendment_number: Type.Optional(
      Type.Union([
        Type.Integer({ description: '\nNumber of times the report has been amended.\n' }),
        Type.Null(),
      ]),
    ),
    back_reference_schedule_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    back_reference_transaction_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_first_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_last_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_middle_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_name: Type.Optional(
      Type.Union([
        Type.String({ description: 'Name of candidate running for office' }),
        Type.Null(),
      ]),
    ),
    candidate_office: Type.Optional(
      Type.Union([
        Type.String({ description: 'Federal office candidate runs for: H, S or P' }),
        Type.Null(),
      ]),
    ),
    candidate_office_district: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
        }),
        Type.Null(),
      ]),
    ),
    candidate_office_state: Type.Optional(
      Type.Union([Type.String({ description: 'US state or territory' }), Type.Null()]),
    ),
    candidate_party: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
        }),
        Type.Null(),
      ]),
    ),
    candidate_prefix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_suffix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    category_code: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    category_code_full: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    committee: Type.Optional(CommitteeHistorySchema),
    committee_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
        }),
        Type.Null(),
      ]),
    ),
    conduit_committee_city: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    conduit_committee_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    conduit_committee_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    conduit_committee_state: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    conduit_committee_street1: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    conduit_committee_street2: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    conduit_committee_zip: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    dissemination_date: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    election_type: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Election type \nConvention, Primary,\nGeneral, Special,\nRunoff etc.\n',
        }),
        Type.Null(),
      ]),
    ),
    election_type_full: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Election type \nConvention, Primary,\nGeneral, Special,\nRunoff etc.\n',
        }),
        Type.Null(),
      ]),
    ),
    expenditure_amount: Type.Optional(Type.Number()),
    expenditure_date: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    expenditure_description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    file_number: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    filer_first_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    filer_last_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    filer_middle_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    filer_prefix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    filer_suffix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    filing_date: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    filing_form: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    image_number: Type.Optional(Type.String()),
    independent_sign_date: Type.Optional(
      Type.Union([Type.String({ format: 'date' }), Type.Null()]),
    ),
    independent_sign_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    is_notice: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    line_number: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    link_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    memo_code: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    memo_code_full: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    memo_text: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    memoed_subtotal: Type.Optional(Type.Boolean()),
    most_recent: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: '\nReport is either new or is the most-recently filed amendment\n',
        }),
        Type.Null(),
      ]),
    ),
    notary_commission_expiration_date: Type.Optional(
      Type.Union([Type.String({ format: 'date' }), Type.Null()]),
    ),
    notary_sign_date: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    notary_sign_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    office_total_ytd: Type.Optional(Type.Number()),
    original_sub_id: Type.Optional(Type.String()),
    payee_city: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    payee_first_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    payee_last_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    payee_middle_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    payee_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    payee_prefix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    payee_state: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    payee_street_1: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    payee_street_2: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    payee_suffix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    payee_zip: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    pdf_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    previous_file_number: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    report_type: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
        }),
        Type.Null(),
      ]),
    ),
    report_year: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
        }),
        Type.Null(),
      ]),
    ),
    schedule_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    schedule_type_full: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sub_id: Type.Optional(Type.String()),
    support_oppose_indicator: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transaction_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ScheduleE' },
)

export type ScheduleE = Static<typeof ScheduleESchema>

export const ScheduleEByCandidateSchema = Type.Object(
  {
    candidate_id: Type.Optional(Type.String()),
    candidate_name: Type.Optional(Type.String()),
    committee_id: Type.Optional(Type.String()),
    committee_name: Type.Optional(Type.String()),
    count: Type.Optional(
      Type.Union([
        Type.Integer({ description: '\nNumber of records making up the total.\n' }),
        Type.Null(),
      ]),
    ),
    cycle: Type.Integer({
      description:
        '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
    }),
    support_oppose_indicator: Type.String({
      description:
        'Explains if the money was spent in order to support or oppose a candidate or candidates. (Coded S or O for support or oppose.) This indicator applies to independent expenditures and communication costs.',
    }),
    total: Type.Optional(
      Type.Union([Type.Number({ description: 'Sum of transactions' }), Type.Null()]),
    ),
  },
  { ref: 'ScheduleEByCandidate' },
)

export type ScheduleEByCandidate = Static<typeof ScheduleEByCandidateSchema>

export const ScheduleEByCandidatePageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(ScheduleEByCandidateSchema)),
  },
  { ref: 'ScheduleEByCandidatePage' },
)

export type ScheduleEByCandidatePage = Static<typeof ScheduleEByCandidatePageSchema>

export const ScheduleEEfileSchema = Type.Object(
  {
    amendment_indicator: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    back_reference_schedule_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    back_reference_transaction_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    beginning_image_number: Type.Optional(Type.String()),
    candidate_first_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_middle_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_name: Type.Optional(
      Type.Union([
        Type.String({ description: 'Name of candidate running for office' }),
        Type.Null(),
      ]),
    ),
    candidate_office: Type.Optional(
      Type.Union([
        Type.String({ description: 'Federal office candidate runs for: H, S or P' }),
        Type.Null(),
      ]),
    ),
    candidate_office_district: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
        }),
        Type.Null(),
      ]),
    ),
    candidate_office_state: Type.Optional(
      Type.Union([Type.String({ description: 'US state or territory' }), Type.Null()]),
    ),
    candidate_party: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
        }),
        Type.Null(),
      ]),
    ),
    candidate_prefix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_suffix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    category_code: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    committee: Type.Optional(CommitteeHistorySchema),
    committee_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
        }),
        Type.Null(),
      ]),
    ),
    csv_url: Type.Optional(Type.String()),
    dissemination_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            '\nDate when a PAC distrubutes or disseminates an independent expenditure\nand pays for it in the same reporting period\n',
        }),
        Type.Null(),
      ]),
    ),
    entity_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    expenditure_amount: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    expenditure_date: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    expenditure_description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    fec_url: Type.Optional(Type.String()),
    file_number: Type.Integer(),
    filer_first_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    filer_last_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    filer_middle_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    filer_prefix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    filer_suffix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    filing: Type.Optional(EFilingsSchema),
    filing_form: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    image_number: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '\nAn unique identifier for each page where the electronic or paper filing is reported.\n',
        }),
        Type.Null(),
      ]),
    ),
    is_notice: Type.Optional(Type.Boolean()),
    line_number: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    load_timestamp: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    memo_code: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    memo_text: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    most_recent: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: '\nReport is either new or is the most-recently filed amendment\n',
        }),
        Type.Null(),
      ]),
    ),
    notary_sign_date: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    office_total_ytd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    payee_city: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    payee_first_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    payee_last_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    payee_middle_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    payee_name: Type.Optional(Type.String()),
    payee_prefix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    payee_state: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    payee_street_1: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    payee_street_2: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    payee_suffix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    payee_zip: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    pdf_url: Type.Optional(Type.String()),
    related_line_number: Type.Integer(),
    report_type: Type.Optional(Type.String()),
    support_oppose_indicator: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Explains if the money was spent in order to support or oppose a candidate or candidates. (Coded S or O for support or oppose.) This indicator applies to independent expenditures and communication costs.',
        }),
        Type.Null(),
      ]),
    ),
    transaction_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ScheduleEEfile' },
)

export type ScheduleEEfile = Static<typeof ScheduleEEfileSchema>

export const ScheduleEEfilePageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(ScheduleEEfileSchema)),
  },
  { ref: 'ScheduleEEfilePage' },
)

export type ScheduleEEfilePage = Static<typeof ScheduleEEfilePageSchema>

export const ScheduleEPageSchema = Type.Object(
  {
    pagination: Type.Optional(SeekInfoSchema),
    results: Type.Optional(Type.Array(ScheduleESchema)),
  },
  { ref: 'ScheduleEPage' },
)

export type ScheduleEPage = Static<typeof ScheduleEPageSchema>

export const ScheduleH4Schema = Type.Object(
  {
    additional_description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    administrative_activity_inidcator: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    administrative_voter_drive_activity_indicator: Type.Optional(
      Type.Union([Type.String(), Type.Null()]),
    ),
    amendment_indicator: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    amendment_indicator_desc: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    back_reference_schedule_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    back_reference_transaction_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_first_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
        }),
        Type.Null(),
      ]),
    ),
    candidate_last_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_name: Type.Optional(
      Type.Union([
        Type.String({ description: 'Name of candidate running for office' }),
        Type.Null(),
      ]),
    ),
    candidate_office: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_office_description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_office_district: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_office_state: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidate_office_state_full: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    category_code: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    category_code_full: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    committee: Type.Optional(CommitteeHistorySchema),
    committee_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    conduit_committee_city: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    conduit_committee_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    conduit_committee_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    conduit_committee_state: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    conduit_committee_street1: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    conduit_committee_street2: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    conduit_committee_zip: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    cycle: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    direct_candidate_support_activity_indicator: Type.Optional(
      Type.Union([Type.String(), Type.Null()]),
    ),
    disbursement_amount: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    disbursement_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    disbursement_type_full: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    entity_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    entity_type_desc: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    event_amount_year_to_date: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    event_purpose_category_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    event_purpose_category_type_full: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    event_purpose_date: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    event_purpose_description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    event_purpose_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    exempt_activity_indicator: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    federal_share: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    file_number: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    filer_committee_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    filing_form: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    fundraising_activity_indicator: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    general_voter_drive_activity_indicator: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    image_number: Type.Optional(Type.String()),
    line_number: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    link_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    load_date: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    memo_code: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    memo_code_description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    memo_text: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    nonfederal_share: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    original_sub_id: Type.Optional(Type.String()),
    payee_city: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    payee_first_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    payee_last_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    payee_middle_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    payee_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    payee_prefix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    payee_state: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    payee_suffix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    payee_zip: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    published_committee_reference_parity_check: Type.Optional(
      Type.Union([Type.String(), Type.Null()]),
    ),
    report_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    report_year: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    schedule_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    schedule_type_full: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sub_id: Type.Optional(Type.String()),
    transaction_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ScheduleH4' },
)

export type ScheduleH4 = Static<typeof ScheduleH4Schema>

export const ScheduleH4PageSchema = Type.Object(
  {
    pagination: Type.Optional(SeekInfoSchema),
    results: Type.Optional(Type.Array(ScheduleH4Schema)),
  },
  { ref: 'ScheduleH4Page' },
)

export type ScheduleH4Page = Static<typeof ScheduleH4PageSchema>

export const StateElectionOfficeInfoSchema = Type.Object(
  {
    address_line1: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    address_line2: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    city: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    fax_number: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    mailing_address1: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    mailing_address2: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    mailing_city: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    mailing_state: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    mailing_zipcode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    office_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    office_type: Type.String(),
    primary_phone_number: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    secondary_phone_number: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    state: Type.String(),
    state_full_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    website_url1: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    website_url2: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    zip_code: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'StateElectionOfficeInfo' },
)

export type StateElectionOfficeInfo = Static<typeof StateElectionOfficeInfoSchema>

export const StateElectionOfficeInfoPageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(StateElectionOfficeInfoSchema)),
  },
  { ref: 'StateElectionOfficeInfoPage' },
)

export type StateElectionOfficeInfoPage = Static<typeof StateElectionOfficeInfoPageSchema>

export const TotalByOfficeSchema = Type.Object(
  {
    election_year: Type.Optional(Type.Integer()),
    office: Type.Optional(Type.String()),
    total_disbursements: Type.Optional(Type.Number()),
    total_individual_itemized_contributions: Type.Optional(Type.Number()),
    total_other_political_committee_contributions: Type.Optional(Type.Number()),
    total_receipts: Type.Optional(Type.Number()),
    total_transfers_from_other_authorized_committee: Type.Optional(Type.Number()),
  },
  { ref: 'TotalByOffice' },
)

export type TotalByOffice = Static<typeof TotalByOfficeSchema>

export const TotalByOfficeByPartySchema = Type.Object(
  {
    election_year: Type.Optional(Type.Integer()),
    office: Type.Optional(Type.String()),
    party: Type.Optional(Type.String()),
    total_disbursements: Type.Optional(Type.Number()),
    total_receipts: Type.Optional(Type.Number()),
  },
  { ref: 'TotalByOfficeByParty' },
)

export type TotalByOfficeByParty = Static<typeof TotalByOfficeByPartySchema>

export const TotalByOfficeByPartyPageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(TotalByOfficeByPartySchema)),
  },
  { ref: 'TotalByOfficeByPartyPage' },
)

export type TotalByOfficeByPartyPage = Static<typeof TotalByOfficeByPartyPageSchema>

export const TotalByOfficePageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(TotalByOfficeSchema)),
  },
  { ref: 'TotalByOfficePage' },
)

export type TotalByOfficePage = Static<typeof TotalByOfficePageSchema>

export const TotalsCommitteeSchema = Type.Object(
  {
    affiliated_committee_name: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description: '\nAffiliated committee or connected organization\n',
        }),
        Type.Null(),
      ]),
    ),
    candidate_ids: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
        }),
        Type.Null(),
      ]),
    ),
    cash_on_hand_end_period: Type.Optional(Type.Number()),
    city: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description: '\nCity of committee as reported on the Form 1\n',
        }),
        Type.Null(),
      ]),
    ),
    committee_id: Type.String({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    }),
    committee_type: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1,
          description:
            'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
        }),
        Type.Null(),
      ]),
    ),
    committee_type_full: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
        }),
        Type.Null(),
      ]),
    ),
    cycle: Type.Integer({
      description:
        '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
    }),
    cycles: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer(), {
          description:
            '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
        }),
        Type.Null(),
      ]),
    ),
    cycles_has_activity: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer(), {
          description:
            '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1), and the committee has filling activity during the cycle\n',
        }),
        Type.Null(),
      ]),
    ),
    cycles_has_financial: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer(), {
          description:
            "\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s), and the committee files the financial reports\n('F3', 'F3X', 'F3P', 'F3L', 'F4', 'F5', 'F7', 'F13') during this cycle.\n",
        }),
        Type.Null(),
      ]),
    ),
    debts_owed_by_committee: Type.Optional(Type.Number()),
    designation: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1,
          description:
            'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
        }),
        Type.Null(),
      ]),
    ),
    designation_full: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 25,
          description:
            'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
        }),
        Type.Null(),
      ]),
    ),
    disbursements: Type.Optional(Type.Number()),
    filing_frequency: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1,
          description:
            'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
        }),
        Type.Null(),
      ]),
    ),
    first_f1_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: "The day the FEC received the committee's first Form 1",
        }),
        Type.Null(),
      ]),
    ),
    first_file_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
        }),
        Type.Null(),
      ]),
    ),
    independent_expenditures: Type.Optional(Type.Number()),
    is_active: Type.Optional(
      Type.Union([
        Type.Boolean({ description: '\nTrue indicates that a committee is active.\n' }),
        Type.Null(),
      ]),
    ),
    jfc_committee: Type.Optional(
      Type.Array(
        Type.Object({
          joint_committee_id: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
              }),
              Type.Null(),
            ]),
          ),
          joint_committee_name: Type.Optional(
            Type.Union([
              Type.String({
                maxLength: 100,
                description:
                  'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
              }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    last_cycle_has_activity: Type.Optional(
      Type.Union([
        Type.Integer({
          description: '\nThe latest two year election cycle that the committee has filings\n',
        }),
        Type.Null(),
      ]),
    ),
    last_cycle_has_financial: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            "\nThe latest two year election cycle that the committee files the financial reports\n('F3', 'F3X', 'F3P', 'F3L', 'F4', 'F5', 'F7', 'F13').\n",
        }),
        Type.Null(),
      ]),
    ),
    last_f1_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: "The day the FEC received the committee's most recent Form 1",
        }),
        Type.Null(),
      ]),
    ),
    last_file_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: "The day the FEC received the committee's most recent filing",
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description:
            'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
        }),
        Type.Null(),
      ]),
    ),
    organization_type: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1,
          description:
            'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
        }),
        Type.Null(),
      ]),
    ),
    organization_type_full: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description:
            'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
        }),
        Type.Null(),
      ]),
    ),
    party: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 3,
          description:
            'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
        }),
        Type.Null(),
      ]),
    ),
    party_full: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
        }),
        Type.Null(),
      ]),
    ),
    receipts: Type.Optional(Type.Number()),
    state: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 2,
          description: "\nState of the committee's address as filed on the Form 1\n",
        }),
        Type.Null(),
      ]),
    ),
    state_full: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description: '\nState of committee as reported on the Form 1\n',
        }),
        Type.Null(),
      ]),
    ),
    street_1: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description: '\nStreet address of committee as reported on the Form 1\n',
        }),
        Type.Null(),
      ]),
    ),
    street_2: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description: '\nSecond line of street address of committee as reported on the Form 1\n',
        }),
        Type.Null(),
      ]),
    ),
    treasurer_name: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description:
            "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
        }),
        Type.Null(),
      ]),
    ),
    zip: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 9,
          description: '\nZip code of committee as reported on the Form 1\n',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'TotalsCommittee' },
)

export type TotalsCommittee = Static<typeof TotalsCommitteeSchema>

export const TotalsCommitteePageSchema = Type.Object(
  {
    pagination: Type.Optional(OffsetInfoSchema),
    results: Type.Optional(Type.Array(TotalsCommitteeSchema)),
  },
  { ref: 'TotalsCommitteePage' },
)

export type TotalsCommitteePage = Static<typeof TotalsCommitteePageSchema>

export const ApiKeyHeaderAuthSecurityScheme = { in: 'header', name: 'X-Api-Key', type: 'apiKey' }
export const ApiKeyQueryAuthSecurityScheme = { in: 'query', name: 'api_key', type: 'apiKey' }
export const ApiKeySecurityScheme = { in: 'query', name: 'api_key', type: 'apiKey' }
