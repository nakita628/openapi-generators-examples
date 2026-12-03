import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AuditCandidateSearchSchema = z.object({
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
})

export type AuditCandidateSearch = z.infer<typeof AuditCandidateSearchSchema>

export const AuditCandidateSearchListSchema = z.object({
  results: z.array(AuditCandidateSearchSchema).exactOptional(),
})

export type AuditCandidateSearchList = z.infer<typeof AuditCandidateSearchListSchema>

export const AuditCaseSubCategorySchema = z.object({
  sub_category_id: z.string().exactOptional(),
  sub_category_name: z.string().exactOptional(),
})

export type AuditCaseSubCategory = z.infer<typeof AuditCaseSubCategorySchema>

export const AuditCaseCategoryRelationSchema = z.object({
  primary_category_id: z.string().exactOptional(),
  primary_category_name: z.string().exactOptional(),
  sub_category_list: z.array(AuditCaseSubCategorySchema).exactOptional(),
})

export type AuditCaseCategoryRelation = z.infer<typeof AuditCaseCategoryRelationSchema>

export const AuditCaseSchema = z.object({
  audit_case_id: z.string().exactOptional(),
  audit_id: z.int32().exactOptional(),
  candidate_id: z.string().exactOptional(),
  candidate_name: z.string().exactOptional(),
  committee_description: z.string().exactOptional(),
  committee_designation: z.string().exactOptional(),
  committee_id: z.string().exactOptional(),
  committee_name: z.string().exactOptional(),
  committee_type: z.string().exactOptional(),
  cycle: z.int32().exactOptional(),
  far_release_date: z.iso.date().exactOptional(),
  link_to_report: z
    .string()
    .nullable()
    .meta({ description: '\nURL for retrieving the PDF document\n' })
    .exactOptional(),
  primary_category_list: z.array(AuditCaseCategoryRelationSchema).exactOptional(),
})

export type AuditCase = z.infer<typeof AuditCaseSchema>

export const OffsetInfoSchema = z.object({
  count: z.int32().exactOptional(),
  page: z.int32().exactOptional(),
  pages: z.int32().exactOptional(),
  per_page: z.int32().exactOptional(),
})

export type OffsetInfo = z.infer<typeof OffsetInfoSchema>

export const AuditCaseCategoryRelationPageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(AuditCaseCategoryRelationSchema).exactOptional(),
})

export type AuditCaseCategoryRelationPage = z.infer<typeof AuditCaseCategoryRelationPageSchema>

export const AuditCasePageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(AuditCaseSchema).exactOptional(),
})

export type AuditCasePage = z.infer<typeof AuditCasePageSchema>

export const AuditCaseSubCategoryPageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(AuditCaseSubCategorySchema).exactOptional(),
})

export type AuditCaseSubCategoryPage = z.infer<typeof AuditCaseSubCategoryPageSchema>

export const AuditCategoryRelationSchema = z.object({
  sub_category_id: z.string().exactOptional(),
  sub_category_name: z.string().exactOptional(),
})

export type AuditCategoryRelation = z.infer<typeof AuditCategoryRelationSchema>

export const AuditCategorySchema = z.object({
  primary_category_id: z.string().exactOptional(),
  primary_category_name: z.string().exactOptional(),
  sub_category_list: z.array(AuditCategoryRelationSchema).exactOptional(),
})

export type AuditCategory = z.infer<typeof AuditCategorySchema>

export const AuditCategoryPageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(AuditCategorySchema).exactOptional(),
})

export type AuditCategoryPage = z.infer<typeof AuditCategoryPageSchema>

export const AuditCategoryRelationPageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(AuditCategoryRelationSchema).exactOptional(),
})

export type AuditCategoryRelationPage = z.infer<typeof AuditCategoryRelationPageSchema>

export const AuditCommitteeSearchSchema = z.object({
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
})

export type AuditCommitteeSearch = z.infer<typeof AuditCommitteeSearchSchema>

export const AuditCommitteeSearchListSchema = z.object({
  results: z.array(AuditCommitteeSearchSchema).exactOptional(),
})

export type AuditCommitteeSearchList = z.infer<typeof AuditCommitteeSearchListSchema>

export const AuditPrimaryCategorySchema = z.object({
  primary_category_id: z.string().exactOptional(),
  primary_category_name: z.string().exactOptional(),
})

export type AuditPrimaryCategory = z.infer<typeof AuditPrimaryCategorySchema>

export const AuditPrimaryCategoryPageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(AuditPrimaryCategorySchema).exactOptional(),
})

export type AuditPrimaryCategoryPage = z.infer<typeof AuditPrimaryCategoryPageSchema>

export const BaseF3FilingSchema = z.object({
  amended_address: z.string().nullable().exactOptional(),
  amended_by: z.int32().exactOptional(),
  amendment: z.string().nullable().exactOptional(),
  amendment_chain: z.array(z.int32()).exactOptional(),
  beginning_image_number: z.string().exactOptional(),
  candidate_first_name: z.string().nullable().exactOptional(),
  candidate_id: z.string().nullable().exactOptional(),
  candidate_last_name: z.string().nullable().exactOptional(),
  candidate_middle_name: z.string().nullable().exactOptional(),
  candidate_name: z.string().exactOptional(),
  candidate_prefix: z.string().nullable().exactOptional(),
  candidate_suffix: z.string().nullable().exactOptional(),
  cash_on_hand_beginning_period: z.int32().nullable().exactOptional(),
  city: z.string().nullable().exactOptional(),
  committee_id: z
    .string()
    .nullable()
    .meta({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    })
    .exactOptional(),
  committee_name: z
    .string()
    .nullable()
    .meta({
      description:
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
    })
    .exactOptional(),
  coverage_end_date: z.iso.date().nullable().exactOptional(),
  coverage_start_date: z.iso.date().nullable().exactOptional(),
  csv_url: z.string().exactOptional(),
  district: z.int32().nullable().exactOptional(),
  document_description: z.string().exactOptional(),
  election_date: z.iso.date().nullable().exactOptional(),
  election_state: z.string().nullable().exactOptional(),
  f3z1: z.int32().nullable().exactOptional(),
  fec_file_id: z.string().exactOptional(),
  fec_url: z.string().exactOptional(),
  file_number: z.int32().exactOptional(),
  general_election: z.string().nullable().exactOptional(),
  is_amended: z.boolean().exactOptional(),
  most_recent: z.boolean().exactOptional(),
  most_recent_filing: z.int32().exactOptional(),
  pdf_url: z.string().exactOptional(),
  prefix: z.string().nullable().exactOptional(),
  primary_election: z.string().nullable().exactOptional(),
  receipt_date: z.iso.date().nullable().exactOptional(),
  report: z.string().nullable().exactOptional(),
  report_type: z.string().nullable().exactOptional(),
  report_year: z.int32().exactOptional(),
  rpt_pgi: z
    .string()
    .nullable()
    .meta({ description: 'Election type \nConvention, Primary,\nGeneral, Special,\nRunoff etc.\n' })
    .exactOptional(),
  runoff_election: z.string().nullable().exactOptional(),
  sign_date: z.iso.date().nullable().exactOptional(),
  special_election: z.string().nullable().exactOptional(),
  state: z.string().nullable().exactOptional(),
  street_1: z.string().nullable().exactOptional(),
  street_2: z.string().nullable().exactOptional(),
  suffix: z.string().nullable().exactOptional(),
  summary_lines: z.string().exactOptional(),
  treasurer_first_name: z.string().nullable().exactOptional(),
  treasurer_last_name: z.string().nullable().exactOptional(),
  treasurer_middle_name: z.string().nullable().exactOptional(),
  treasurer_name: z.string().exactOptional(),
  zip: z.string().nullable().exactOptional(),
})

export type BaseF3Filing = z.infer<typeof BaseF3FilingSchema>

export const BaseF3FilingPageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(BaseF3FilingSchema).exactOptional(),
})

export type BaseF3FilingPage = z.infer<typeof BaseF3FilingPageSchema>

export const BaseF3PFilingSchema = z.object({
  amended_by: z.int32().exactOptional(),
  amendment: z.string().nullable().exactOptional(),
  amendment_chain: z.array(z.int32()).exactOptional(),
  beginning_image_number: z.string().exactOptional(),
  cash_on_hand_beginning_period: z.float32().nullable().exactOptional(),
  cash_on_hand_end_period: z.float32().nullable().exactOptional(),
  city: z.string().nullable().exactOptional(),
  committee_id: z
    .string()
    .nullable()
    .meta({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    })
    .exactOptional(),
  committee_name: z
    .string()
    .nullable()
    .meta({
      description:
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
    })
    .exactOptional(),
  coverage_end_date: z.iso.date().nullable().exactOptional(),
  coverage_start_date: z.iso.date().nullable().exactOptional(),
  csv_url: z.string().exactOptional(),
  debts_owed_by_committee: z.float32().nullable().exactOptional(),
  debts_owed_to_committee: z.float32().nullable().exactOptional(),
  document_description: z.string().exactOptional(),
  election_date: z.iso.date().nullable().exactOptional(),
  election_state: z.string().nullable().exactOptional(),
  expenditure_subject_to_limits: z.float32().nullable().exactOptional(),
  fec_file_id: z.string().exactOptional(),
  fec_url: z.string().exactOptional(),
  file_number: z.int32().exactOptional(),
  general_election: z.string().nullable().exactOptional(),
  is_amended: z.boolean().exactOptional(),
  most_recent: z.boolean().exactOptional(),
  most_recent_filing: z.int32().exactOptional(),
  net_contributions_cycle_to_date: z.float32().nullable().exactOptional(),
  net_operating_expenditures_cycle_to_date: z.float32().nullable().exactOptional(),
  pdf_url: z.string().exactOptional(),
  prefix: z.string().nullable().exactOptional(),
  primary_election: z.string().nullable().exactOptional(),
  receipt_date: z.iso.date().nullable().exactOptional(),
  report: z.string().nullable().exactOptional(),
  report_type: z.string().nullable().exactOptional(),
  report_year: z.int32().exactOptional(),
  rpt_pgi: z
    .string()
    .nullable()
    .meta({ description: 'Election type \nConvention, Primary,\nGeneral, Special,\nRunoff etc.\n' })
    .exactOptional(),
  sign_date: z.iso.date().nullable().exactOptional(),
  state: z.string().nullable().exactOptional(),
  street_1: z.string().nullable().exactOptional(),
  street_2: z.string().nullable().exactOptional(),
  subtotal_summary_period: z.string().nullable().exactOptional(),
  suffix: z.string().nullable().exactOptional(),
  summary_lines: z.string().exactOptional(),
  treasurer_first_name: z.string().nullable().exactOptional(),
  treasurer_last_name: z.string().nullable().exactOptional(),
  treasurer_middle_name: z.string().nullable().exactOptional(),
  treasurer_name: z.string().exactOptional(),
  zip: z.string().nullable().exactOptional(),
})

export type BaseF3PFiling = z.infer<typeof BaseF3PFilingSchema>

export const BaseF3PFilingPageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(BaseF3PFilingSchema).exactOptional(),
})

export type BaseF3PFilingPage = z.infer<typeof BaseF3PFilingPageSchema>

export const BaseF3XFilingSchema = z.object({
  amend_address: z.string().nullable().exactOptional(),
  amended_by: z.int32().exactOptional(),
  amendment: z.string().nullable().exactOptional(),
  amendment_chain: z.array(z.int32()).exactOptional(),
  beginning_image_number: z.string().exactOptional(),
  city: z.string().nullable().exactOptional(),
  committee_id: z
    .string()
    .nullable()
    .meta({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    })
    .exactOptional(),
  committee_name: z
    .string()
    .nullable()
    .meta({
      description:
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
    })
    .exactOptional(),
  coverage_end_date: z.iso.date().nullable().exactOptional(),
  coverage_start_date: z.iso.date().nullable().exactOptional(),
  csv_url: z.string().exactOptional(),
  document_description: z.string().exactOptional(),
  election_date: z.iso.date().nullable().exactOptional(),
  election_state: z.string().nullable().exactOptional(),
  fec_file_id: z.string().exactOptional(),
  fec_url: z.string().exactOptional(),
  file_number: z.int32().exactOptional(),
  is_amended: z.boolean().exactOptional(),
  most_recent: z.boolean().exactOptional(),
  most_recent_filing: z.int32().exactOptional(),
  pdf_url: z.string().exactOptional(),
  qualified_multicandidate_committee: z.string().nullable().exactOptional(),
  receipt_date: z.iso.date().nullable().exactOptional(),
  report: z.string().nullable().exactOptional(),
  report_type: z.string().nullable().exactOptional(),
  report_year: z.int32().exactOptional(),
  rpt_pgi: z
    .string()
    .nullable()
    .meta({ description: 'Election type \nConvention, Primary,\nGeneral, Special,\nRunoff etc.\n' })
    .exactOptional(),
  sign_date: z.iso.date().nullable().exactOptional(),
  state: z.string().nullable().exactOptional(),
  street_1: z.string().nullable().exactOptional(),
  street_2: z.string().nullable().exactOptional(),
  summary_lines: z.string().exactOptional(),
  zip: z.string().nullable().exactOptional(),
})

export type BaseF3XFiling = z.infer<typeof BaseF3XFilingSchema>

export const BaseF3XFilingPageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(BaseF3XFilingSchema).exactOptional(),
})

export type BaseF3XFilingPage = z.infer<typeof BaseF3XFilingPageSchema>

export const CCTotalsByCandidateSchema = z.object({
  candidate_id: z.string().exactOptional(),
  cycle: z.int32().exactOptional(),
  support_oppose_indicator: z.string().exactOptional(),
  total: z.number().exactOptional(),
})

export type CCTotalsByCandidate = z.infer<typeof CCTotalsByCandidateSchema>

export const CCTotalsByCandidatePageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(CCTotalsByCandidateSchema).exactOptional(),
})

export type CCTotalsByCandidatePage = z.infer<typeof CCTotalsByCandidatePageSchema>

export const CalendarDateSchema = z.object({
  all_day: z.boolean().nullable().exactOptional(),
  calendar_category_id: z
    .int32()
    .nullable()
    .meta({
      description:
        '\nEach type of event has a calendar category with an integer id. Options are: Open Meetings: 32, Executive Sessions: 39, Public Hearings: 40,\nConferences: 33, Roundtables: 34, Election Dates: 36, Federal Holidays: 37, FEA Periods: 38, Commission Meetings: 20,\nReporting Deadlines: 21, Conferences and Outreach: 22, AOs and Rules: 23, Other: 24, Quarterly: 25, Monthly: 26,\nPre and Post-Elections: 27, EC Periods:28, and IE Periods: 29\n',
    })
    .exactOptional(),
  category: z
    .string()
    .nullable()
    .meta({
      description:
        '\nEach type of event has a calendar category with an integer id. Options are: Open Meetings: 32, Executive Sessions: 39, Public Hearings: 40,\nConferences: 33, Roundtables: 34, Election Dates: 36, Federal Holidays: 37, FEA Periods: 38, Commission Meetings: 20,\nReporting Deadlines: 21, Conferences and Outreach: 22, AOs and Rules: 23, Other: 24, Quarterly: 25, Monthly: 26,\nPre and Post-Elections: 27, EC Periods:28, and IE Periods: 29\n',
    })
    .exactOptional(),
  description: z.string().exactOptional(),
  end_date: z.string().exactOptional(),
  event_id: z
    .int32()
    .meta({
      description:
        'An unique ID for an event. Useful for downloading a single event to your calendar. This ID is not a permanent, persistent ID.',
    })
    .exactOptional(),
  location: z
    .string()
    .nullable()
    .meta({ description: '\nCan be state address or room.\n' })
    .exactOptional(),
  start_date: z.string().exactOptional(),
  state: z
    .array(z.string())
    .nullable()
    .meta({
      description:
        'The state field only applies to election dates and reporting deadlines, reporting periods and all other dates do not have the array of states to filter on',
    })
    .exactOptional(),
  summary: z.string().exactOptional(),
  url: z.string().nullable().meta({ description: '\nA url for that event\n' }).exactOptional(),
})

export type CalendarDate = z.infer<typeof CalendarDateSchema>

export const CalendarDatePageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(CalendarDateSchema).exactOptional(),
})

export type CalendarDatePage = z.infer<typeof CalendarDatePageSchema>

export const CandidateSchema = z.object({
  active_through: z
    .int32()
    .nullable()
    .meta({
      description:
        'Last year a candidate was active. This field is specific to the candidate_id so if the same person runs for another office, there may be a different record for them.',
    })
    .exactOptional(),
  candidate_id: z
    .string()
    .nullable()
    .meta({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
    })
    .exactOptional(),
  candidate_inactive: z
    .boolean()
    .nullable()
    .meta({
      description:
        ' Candidates who are actively seeking office. If no value is specified, all candidates\nare returned. When True is specified, only active candidates are returned. When False is\nspecified, only inactive candidates are returned.\n',
    })
    .exactOptional(),
  candidate_status: z
    .string()
    .max(1)
    .nullable()
    .meta({
      description:
        'One-letter code explaining if the candidate is:\n        - C present candidate\n        - F future candidate\n        - N not yet a candidate\n        - P prior candidate\n',
    })
    .exactOptional(),
  cycles: z
    .array(z.int32())
    .nullable()
    .meta({
      description:
        '\nTwo-year election cycle in which a candidate runs for office.\nCalculated from Form 2. The cycle begins with\nan odd year and is named for its ending, even year. This cycle follows\nthe traditional house election cycle and subdivides the presidential\nand Senate elections into comparable two-year blocks. To retrieve data for\nthe entire four years of a presidential term or six years of a senatorial term,\nyou will need the `election_full` flag.\n',
    })
    .exactOptional(),
  district: z
    .string()
    .max(2)
    .nullable()
    .meta({
      description:
        'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
    })
    .exactOptional(),
  district_number: z
    .int32()
    .nullable()
    .meta({
      description:
        'One-letter code explaining if the candidate is:\n        - C present candidate\n        - F future candidate\n        - N not yet a candidate\n        - P prior candidate\n',
    })
    .exactOptional(),
  election_districts: z
    .array(z.string())
    .nullable()
    .meta({
      description:
        'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
    })
    .exactOptional(),
  election_years: z
    .array(z.int32())
    .nullable()
    .meta({ description: 'Years in which a candidate ran for office.' })
    .exactOptional(),
  federal_funds_flag: z.boolean().exactOptional(),
  first_file_date: z.iso
    .date()
    .nullable()
    .meta({
      description:
        "The day the FEC received the candidate's first filing. This is a F2 candidate registration.",
    })
    .exactOptional(),
  has_raised_funds: z.boolean().exactOptional(),
  inactive_election_years: z
    .array(z.int32())
    .nullable()
    .meta({ description: 'inactive years' })
    .exactOptional(),
  incumbent_challenge: z
    .string()
    .max(1)
    .nullable()
    .meta({
      description:
        "One-letter code ('I', 'C', 'O') explaining if the candidate is an incumbent, a challenger, or if the seat is open.",
    })
    .exactOptional(),
  incumbent_challenge_full: z
    .string()
    .max(10)
    .nullable()
    .meta({
      description:
        'Explains if the candidate is an incumbent, a challenger, or if the seat is open.',
    })
    .exactOptional(),
  last_f2_date: z.iso
    .date()
    .nullable()
    .meta({ description: "The day the FEC received the candidate's most recent Form 2" })
    .exactOptional(),
  last_file_date: z.iso
    .date()
    .nullable()
    .meta({ description: "The day the FEC received the candidate's most recent filing" })
    .exactOptional(),
  load_date: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'Date the information was loaded into the FEC systems. This can be affected by reseting systems and other factors, refer to receipt_date for the day that the FEC received the paper or electronic document. Keep in mind that paper filings take more time to process and there can be a lag between load_date and receipt_date. This field can be helpful to identify paper records that have been processed recently.',
    })
    .exactOptional(),
  name: z
    .string()
    .max(100)
    .nullable()
    .meta({ description: 'Name of candidate running for office' })
    .exactOptional(),
  office: z
    .string()
    .max(1)
    .nullable()
    .meta({ description: 'Federal office candidate runs for: H, S or P' })
    .exactOptional(),
  office_full: z
    .string()
    .max(9)
    .nullable()
    .meta({ description: 'Federal office candidate runs for: House, Senate or presidential' })
    .exactOptional(),
  party: z
    .string()
    .max(3)
    .nullable()
    .meta({
      description:
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    })
    .exactOptional(),
  party_full: z
    .string()
    .max(255)
    .nullable()
    .meta({ description: 'Party affiliated with a candidate or committee' })
    .exactOptional(),
  principal_committees: z
    .array(
      z.object({
        affiliated_committee_name: z
          .string()
          .max(100)
          .nullable()
          .meta({ description: '\nAffiliated committee or connected organization\n' })
          .exactOptional(),
        candidate_ids: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
          })
          .exactOptional(),
        committee_id: z
          .string()
          .meta({
            description:
              "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
          }),
        committee_type: z
          .string()
          .max(1)
          .nullable()
          .meta({
            description:
              'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
          })
          .exactOptional(),
        committee_type_full: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
          })
          .exactOptional(),
        cycles: z
          .array(z.int32())
          .nullable()
          .meta({
            description:
              '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
          })
          .exactOptional(),
        designation: z
          .string()
          .max(1)
          .nullable()
          .meta({
            description:
              'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
          })
          .exactOptional(),
        designation_full: z
          .string()
          .max(25)
          .nullable()
          .meta({
            description:
              'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
          })
          .exactOptional(),
        filing_frequency: z
          .string()
          .max(1)
          .nullable()
          .meta({
            description:
              'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
          })
          .exactOptional(),
        first_f1_date: z.iso
          .date()
          .nullable()
          .meta({ description: "The day the FEC received the committee's first Form 1" })
          .exactOptional(),
        first_file_date: z.iso
          .date()
          .nullable()
          .meta({
            description:
              "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
          })
          .exactOptional(),
        last_f1_date: z.iso
          .date()
          .nullable()
          .meta({ description: "The day the FEC received the committee's most recent Form 1" })
          .exactOptional(),
        last_file_date: z.iso
          .date()
          .nullable()
          .meta({ description: "The day the FEC received the committee's most recent filing" })
          .exactOptional(),
        name: z
          .string()
          .max(100)
          .nullable()
          .meta({
            description:
              'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
          })
          .exactOptional(),
        organization_type: z
          .string()
          .max(1)
          .nullable()
          .meta({
            description:
              'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
          })
          .exactOptional(),
        organization_type_full: z
          .string()
          .max(100)
          .nullable()
          .meta({
            description:
              'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
          })
          .exactOptional(),
        party: z
          .string()
          .max(3)
          .nullable()
          .meta({
            description:
              'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
          })
          .exactOptional(),
        party_full: z
          .string()
          .max(50)
          .nullable()
          .meta({
            description:
              'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
          })
          .exactOptional(),
        state: z
          .string()
          .max(2)
          .nullable()
          .meta({ description: "\nState of the committee's address as filed on the Form 1\n" })
          .exactOptional(),
        treasurer_name: z
          .string()
          .max(100)
          .nullable()
          .meta({
            description:
              "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
          })
          .exactOptional(),
      }),
    )
    .exactOptional(),
  state: z
    .string()
    .max(2)
    .nullable()
    .meta({ description: 'US state or territory where a candidate runs for office' })
    .exactOptional(),
})

export type Candidate = z.infer<typeof CandidateSchema>

export const CandidateCommitteeTotalsHouseSenateSchema = z.object({
  all_other_loans: z.number().nullable().exactOptional(),
  candidate_contribution: z.number().nullable().exactOptional(),
  candidate_election_year: z
    .int32()
    .meta({
      description:
        '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
    }),
  candidate_id: z
    .string()
    .meta({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
    }),
  contribution_refunds: z.number().nullable().exactOptional(),
  contributions: z.number().nullable().meta({ description: 'Contribution' }).exactOptional(),
  coverage_end_date: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  coverage_start_date: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  cycle: z
    .int32()
    .meta({
      description:
        '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
    }),
  disbursements: z.number().nullable().meta({ description: 'Disbursements' }).exactOptional(),
  election_full: z.boolean(),
  exempt_legal_accounting_disbursement: z.number().nullable().exactOptional(),
  federal_funds: z.number().nullable().exactOptional(),
  fundraising_disbursements: z.number().nullable().exactOptional(),
  individual_contributions: z.number().nullable().exactOptional(),
  individual_itemized_contributions: z
    .number()
    .nullable()
    .meta({
      description:
        'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less.',
    })
    .exactOptional(),
  individual_unitemized_contributions: z
    .number()
    .nullable()
    .meta({
      description:
        'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total.',
    })
    .exactOptional(),
  last_beginning_image_number: z.string().exactOptional(),
  last_cash_on_hand_end_period: z.number().exactOptional(),
  last_debts_owed_by_committee: z.number().nullable().exactOptional(),
  last_debts_owed_to_committee: z.number().nullable().exactOptional(),
  last_net_contributions: z.number().nullable().exactOptional(),
  last_net_operating_expenditures: z.number().nullable().exactOptional(),
  last_report_type_full: z.string().nullable().exactOptional(),
  last_report_year: z.int32().nullable().exactOptional(),
  loan_repayments: z.number().nullable().exactOptional(),
  loan_repayments_candidate_loans: z.number().nullable().exactOptional(),
  loan_repayments_other_loans: z.number().nullable().exactOptional(),
  loans: z.number().nullable().exactOptional(),
  loans_made_by_candidate: z.number().nullable().exactOptional(),
  net_contributions: z.number().nullable().exactOptional(),
  net_operating_expenditures: z.number().nullable().exactOptional(),
  offsets_to_fundraising_expenditures: z.number().nullable().exactOptional(),
  offsets_to_legal_accounting: z.number().nullable().exactOptional(),
  offsets_to_operating_expenditures: z.number().nullable().exactOptional(),
  operating_expenditures: z.number().nullable().exactOptional(),
  other_disbursements: z.number().nullable().exactOptional(),
  other_political_committee_contributions: z.number().nullable().exactOptional(),
  other_receipts: z.number().nullable().exactOptional(),
  political_party_committee_contributions: z.number().nullable().exactOptional(),
  receipts: z.number().nullable().exactOptional(),
  refunded_individual_contributions: z.number().nullable().exactOptional(),
  refunded_other_political_committee_contributions: z.number().nullable().exactOptional(),
  refunded_political_party_committee_contributions: z.number().nullable().exactOptional(),
  total_offsets_to_operating_expenditures: z.number().nullable().exactOptional(),
  transaction_coverage_date: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  transfers_from_other_authorized_committee: z.number().nullable().exactOptional(),
  transfers_to_other_authorized_committee: z.number().nullable().exactOptional(),
})

export type CandidateCommitteeTotalsHouseSenate = z.infer<
  typeof CandidateCommitteeTotalsHouseSenateSchema
>

export const CandidateCommitteeTotalsHouseSenatePageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(CandidateCommitteeTotalsHouseSenateSchema).exactOptional(),
})

export type CandidateCommitteeTotalsHouseSenatePage = z.infer<
  typeof CandidateCommitteeTotalsHouseSenatePageSchema
>

export const CandidateCommitteeTotalsPresidentialSchema = z.object({
  candidate_contribution: z.number().nullable().exactOptional(),
  candidate_election_year: z
    .int32()
    .meta({
      description:
        '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
    }),
  candidate_id: z
    .string()
    .meta({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
    }),
  contribution_refunds: z.number().nullable().exactOptional(),
  contributions: z.number().nullable().meta({ description: 'Contribution' }).exactOptional(),
  coverage_end_date: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  coverage_start_date: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  cycle: z
    .int32()
    .meta({
      description:
        '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
    }),
  disbursements: z.number().nullable().meta({ description: 'Disbursements' }).exactOptional(),
  election_full: z.boolean(),
  exempt_legal_accounting_disbursement: z.number().nullable().exactOptional(),
  federal_funds: z.number().nullable().exactOptional(),
  fundraising_disbursements: z.number().nullable().exactOptional(),
  individual_contributions: z.number().nullable().exactOptional(),
  individual_itemized_contributions: z
    .number()
    .nullable()
    .meta({
      description:
        'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less.',
    })
    .exactOptional(),
  individual_unitemized_contributions: z
    .number()
    .nullable()
    .meta({
      description:
        'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total.',
    })
    .exactOptional(),
  last_beginning_image_number: z.string().exactOptional(),
  last_cash_on_hand_end_period: z.number().exactOptional(),
  last_debts_owed_by_committee: z.number().nullable().exactOptional(),
  last_debts_owed_to_committee: z.number().nullable().exactOptional(),
  last_report_type_full: z.string().nullable().exactOptional(),
  last_report_year: z.int32().nullable().exactOptional(),
  loan_repayments_made: z.number().nullable().exactOptional(),
  loans_received: z.number().nullable().exactOptional(),
  loans_received_from_candidate: z.number().nullable().exactOptional(),
  net_contributions: z.number().nullable().exactOptional(),
  net_operating_expenditures: z.number().nullable().exactOptional(),
  offsets_to_fundraising_expenditures: z.number().nullable().exactOptional(),
  offsets_to_legal_accounting: z.number().nullable().exactOptional(),
  offsets_to_operating_expenditures: z.number().nullable().exactOptional(),
  operating_expenditures: z.number().nullable().exactOptional(),
  other_disbursements: z.number().nullable().exactOptional(),
  other_loans_received: z.number().nullable().exactOptional(),
  other_political_committee_contributions: z.number().nullable().exactOptional(),
  other_receipts: z.number().nullable().exactOptional(),
  political_party_committee_contributions: z.number().nullable().exactOptional(),
  receipts: z.number().nullable().exactOptional(),
  refunded_individual_contributions: z.number().nullable().exactOptional(),
  refunded_other_political_committee_contributions: z.number().nullable().exactOptional(),
  refunded_political_party_committee_contributions: z.number().nullable().exactOptional(),
  repayments_loans_made_by_candidate: z.number().nullable().exactOptional(),
  repayments_other_loans: z.number().nullable().exactOptional(),
  total_offsets_to_operating_expenditures: z.number().nullable().exactOptional(),
  transaction_coverage_date: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  transfers_from_affiliated_committee: z.number().nullable().exactOptional(),
  transfers_to_other_authorized_committee: z.number().nullable().exactOptional(),
})

export type CandidateCommitteeTotalsPresidential = z.infer<
  typeof CandidateCommitteeTotalsPresidentialSchema
>

export const CandidateCommitteeTotalsPresidentialPageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(CandidateCommitteeTotalsPresidentialSchema).exactOptional(),
})

export type CandidateCommitteeTotalsPresidentialPage = z.infer<
  typeof CandidateCommitteeTotalsPresidentialPageSchema
>

export const CandidateDetailSchema = z.object({
  active_through: z
    .int32()
    .nullable()
    .meta({
      description:
        'Last year a candidate was active. This field is specific to the candidate_id so if the same person runs for another office, there may be a different record for them.',
    })
    .exactOptional(),
  address_city: z
    .string()
    .max(100)
    .nullable()
    .meta({ description: "City of candidate's address, as reported on their Form 2." })
    .exactOptional(),
  address_state: z
    .string()
    .max(2)
    .nullable()
    .meta({ description: "State of candidate's address, as reported on their Form 2." })
    .exactOptional(),
  address_street_1: z
    .string()
    .max(200)
    .nullable()
    .meta({ description: "Street of candidate's address, as reported on their Form 2." })
    .exactOptional(),
  address_street_2: z
    .string()
    .max(200)
    .nullable()
    .meta({
      description:
        "Additional street information of candidate's address, as reported on their Form 2.",
    })
    .exactOptional(),
  address_zip: z
    .string()
    .max(10)
    .nullable()
    .meta({ description: "Zip code of candidate's address, as reported on their Form 2." })
    .exactOptional(),
  candidate_id: z
    .string()
    .nullable()
    .meta({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
    })
    .exactOptional(),
  candidate_inactive: z
    .boolean()
    .nullable()
    .meta({ description: 'True indicates that a candidate is inactive.' })
    .exactOptional(),
  candidate_status: z
    .string()
    .max(1)
    .nullable()
    .meta({
      description:
        'One-letter code explaining if the candidate is:\n        - C present candidate\n        - F future candidate\n        - N not yet a candidate\n        - P prior candidate\n',
    })
    .exactOptional(),
  cycles: z
    .array(z.int32())
    .nullable()
    .meta({
      description:
        '\nTwo-year election cycle in which a candidate runs for office.\nCalculated from Form 2. The cycle begins with\nan odd year and is named for its ending, even year. This cycle follows\nthe traditional house election cycle and subdivides the presidential\nand Senate elections into comparable two-year blocks. To retrieve data for\nthe entire four years of a presidential term or six years of a senatorial term,\nyou will need the `election_full` flag.\n',
    })
    .exactOptional(),
  district: z
    .string()
    .max(2)
    .nullable()
    .meta({
      description:
        'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
    })
    .exactOptional(),
  district_number: z
    .int32()
    .nullable()
    .meta({
      description:
        'One-letter code explaining if the candidate is:\n        - C present candidate\n        - F future candidate\n        - N not yet a candidate\n        - P prior candidate\n',
    })
    .exactOptional(),
  election_districts: z
    .array(z.string())
    .nullable()
    .meta({
      description:
        'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
    })
    .exactOptional(),
  election_years: z
    .array(z.int32())
    .nullable()
    .meta({ description: 'Years in which a candidate ran for office.' })
    .exactOptional(),
  federal_funds_flag: z.boolean().exactOptional(),
  first_file_date: z.iso
    .date()
    .nullable()
    .meta({
      description:
        "The day the FEC received the candidate's first filing. This is a F2 candidate registration.",
    })
    .exactOptional(),
  flags: z.string().nullable().exactOptional(),
  has_raised_funds: z.boolean().exactOptional(),
  incumbent_challenge: z
    .string()
    .max(1)
    .nullable()
    .meta({
      description:
        "One-letter code ('I', 'C', 'O') explaining if the candidate is an incumbent, a challenger, or if the seat is open.",
    })
    .exactOptional(),
  incumbent_challenge_full: z
    .string()
    .max(10)
    .nullable()
    .meta({
      description:
        'Explains if the candidate is an incumbent, a challenger, or if the seat is open.',
    })
    .exactOptional(),
  last_f2_date: z.iso
    .date()
    .nullable()
    .meta({ description: "The day the FEC received the candidate's most recent Form 2" })
    .exactOptional(),
  last_file_date: z.iso
    .date()
    .nullable()
    .meta({ description: "The day the FEC received the candidate's most recent filing" })
    .exactOptional(),
  load_date: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'Date the information was loaded into the FEC systems. This can be affected by reseting systems and other factors, refer to receipt_date for the day that the FEC received the paper or electronic document. Keep in mind that paper filings take more time to process and there can be a lag between load_date and receipt_date. This field can be helpful to identify paper records that have been processed recently.',
    })
    .exactOptional(),
  name: z
    .string()
    .max(100)
    .nullable()
    .meta({ description: 'Name of candidate running for office' })
    .exactOptional(),
  office: z
    .string()
    .max(1)
    .nullable()
    .meta({ description: 'Federal office candidate runs for: H, S or P' })
    .exactOptional(),
  office_full: z
    .string()
    .max(9)
    .nullable()
    .meta({ description: 'Federal office candidate runs for: House, Senate or presidential' })
    .exactOptional(),
  party: z
    .string()
    .max(3)
    .nullable()
    .meta({
      description:
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    })
    .exactOptional(),
  party_full: z
    .string()
    .max(255)
    .nullable()
    .meta({ description: 'Party affiliated with a candidate or committee' })
    .exactOptional(),
  state: z
    .string()
    .max(2)
    .nullable()
    .meta({ description: 'US state or territory where a candidate runs for office' })
    .exactOptional(),
})

export type CandidateDetail = z.infer<typeof CandidateDetailSchema>

export const CandidateDetailPageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(CandidateDetailSchema).exactOptional(),
})

export type CandidateDetailPage = z.infer<typeof CandidateDetailPageSchema>

export const CandidateFlagsSchema = z.object({
  candidate_id: z
    .string()
    .meta({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
    }),
  federal_funds_flag: z
    .boolean()
    .nullable()
    .meta({
      description:
        'A boolean the describes if a presidential candidate has accepted federal funds. The flag will be false for House and Senate candidates.',
    })
    .exactOptional(),
  has_raised_funds: z
    .boolean()
    .nullable()
    .meta({
      description:
        "A boolean that describes if a candidate's committee has ever received any receipts for their campaign for this particular office. (Candidates have separate candidate IDs for each office.)",
    })
    .exactOptional(),
})

export type CandidateFlags = z.infer<typeof CandidateFlagsSchema>

export const CandidateFlagsPageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(CandidateFlagsSchema).exactOptional(),
})

export type CandidateFlagsPage = z.infer<typeof CandidateFlagsPageSchema>

export const CandidateHistorySchema = z.object({
  active_through: z
    .int32()
    .nullable()
    .meta({
      description:
        'Last year a candidate was active. This field is specific to the candidate_id so if the same person runs for another office, there may be a different record for them.',
    })
    .exactOptional(),
  address_city: z
    .string()
    .max(100)
    .nullable()
    .meta({ description: "City of candidate's address, as reported on their Form 2." })
    .exactOptional(),
  address_state: z
    .string()
    .max(2)
    .nullable()
    .meta({ description: "State of candidate's address, as reported on their Form 2." })
    .exactOptional(),
  address_street_1: z
    .string()
    .max(200)
    .nullable()
    .meta({ description: "Street of candidate's address, as reported on their Form 2." })
    .exactOptional(),
  address_street_2: z
    .string()
    .max(200)
    .nullable()
    .meta({
      description:
        "Additional street information of candidate's address, as reported on their Form 2.",
    })
    .exactOptional(),
  address_zip: z
    .string()
    .max(10)
    .nullable()
    .meta({ description: "Zip code of candidate's address, as reported on their Form 2." })
    .exactOptional(),
  candidate_election_year: z
    .int32()
    .nullable()
    .meta({ description: 'The last year of the cycle for this election.' })
    .exactOptional(),
  candidate_id: z
    .string()
    .meta({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
    }),
  candidate_inactive: z
    .boolean()
    .nullable()
    .meta({ description: '\nTrue indicates that a candidate is inactive.\n' })
    .exactOptional(),
  candidate_status: z
    .string()
    .max(1)
    .nullable()
    .meta({
      description:
        'One-letter code explaining if the candidate is:\n        - C present candidate\n        - F future candidate\n        - N not yet a candidate\n        - P prior candidate\n',
    })
    .exactOptional(),
  cycles: z
    .array(z.int32())
    .nullable()
    .meta({
      description:
        '\nTwo-year election cycle in which a candidate runs for office.\nCalculated from Form 2. The cycle begins with\nan odd year and is named for its ending, even year. This cycle follows\nthe traditional house election cycle and subdivides the presidential\nand Senate elections into comparable two-year blocks. To retrieve data for\nthe entire four years of a presidential term or six years of a senatorial term,\nyou will need the `election_full` flag.\n',
    })
    .exactOptional(),
  district: z
    .string()
    .max(2)
    .nullable()
    .meta({
      description:
        'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
    })
    .exactOptional(),
  district_number: z
    .int32()
    .nullable()
    .meta({
      description:
        'One-letter code explaining if the candidate is:\n        - C present candidate\n        - F future candidate\n        - N not yet a candidate\n        - P prior candidate\n',
    })
    .exactOptional(),
  election_districts: z
    .array(z.string())
    .nullable()
    .meta({
      description:
        'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
    })
    .exactOptional(),
  election_years: z
    .array(z.int32())
    .nullable()
    .meta({ description: 'Years in which a candidate ran for office.' })
    .exactOptional(),
  fec_cycles_in_election: z
    .array(z.int32())
    .nullable()
    .meta({ description: 'FEC cycles are included in candidate election years.' })
    .exactOptional(),
  first_file_date: z.iso
    .date()
    .nullable()
    .meta({
      description:
        "The day the FEC received the candidate's first filing. This is a F2 candidate registration.",
    })
    .exactOptional(),
  flags: z.string().nullable().exactOptional(),
  incumbent_challenge: z
    .string()
    .max(1)
    .nullable()
    .meta({
      description:
        "One-letter code ('I', 'C', 'O') explaining if the candidate is an incumbent, a challenger, or if the seat is open.",
    })
    .exactOptional(),
  incumbent_challenge_full: z
    .string()
    .max(10)
    .nullable()
    .meta({
      description:
        'Explains if the candidate is an incumbent, a challenger, or if the seat is open.',
    })
    .exactOptional(),
  last_f2_date: z.iso
    .date()
    .nullable()
    .meta({ description: "The day the FEC received the candidate's most recent Form 2" })
    .exactOptional(),
  last_file_date: z.iso
    .date()
    .nullable()
    .meta({ description: "The day the FEC received the candidate's most recent filing" })
    .exactOptional(),
  load_date: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'Date the information was loaded into the FEC systems. This can be affected by reseting systems and other factors, refer to receipt_date for the day that the FEC received the paper or electronic document. Keep in mind that paper filings take more time to process and there can be a lag between load_date and receipt_date. This field can be helpful to identify paper records that have been processed recently.',
    })
    .exactOptional(),
  name: z
    .string()
    .max(100)
    .nullable()
    .meta({ description: 'Name of candidate running for office' })
    .exactOptional(),
  office: z
    .string()
    .max(1)
    .nullable()
    .meta({ description: 'Federal office candidate runs for: H, S or P' })
    .exactOptional(),
  office_full: z
    .string()
    .max(9)
    .nullable()
    .meta({ description: 'Federal office candidate runs for: House, Senate or presidential' })
    .exactOptional(),
  party: z
    .string()
    .max(3)
    .nullable()
    .meta({
      description:
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    })
    .exactOptional(),
  party_full: z
    .string()
    .max(255)
    .nullable()
    .meta({ description: 'Party affiliated with a candidate or committee' })
    .exactOptional(),
  rounded_election_years: z
    .array(z.int32())
    .nullable()
    .meta({ description: 'Rounded election years in which a candidate ran for office' })
    .exactOptional(),
  state: z
    .string()
    .max(2)
    .nullable()
    .meta({ description: 'US state or territory where a candidate runs for office' })
    .exactOptional(),
  two_year_period: z
    .int32()
    .meta({
      description:
        '\nTwo-year election cycle in which a candidate runs for office.\nCalculated from Form 2. The cycle begins with\nan odd year and is named for its ending, even year. This cycle follows\nthe traditional house election cycle and subdivides the presidential\nand Senate elections into comparable two-year blocks. To retrieve data for\nthe entire four years of a presidential term or six years of a senatorial term,\nyou will need the `election_full` flag.\n',
    }),
})

export type CandidateHistory = z.infer<typeof CandidateHistorySchema>

export const CandidateHistoryPageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(CandidateHistorySchema).exactOptional(),
})

export type CandidateHistoryPage = z.infer<typeof CandidateHistoryPageSchema>

export const CandidateHistoryTotalSchema = z.object({
  active_through: z
    .int32()
    .nullable()
    .meta({
      description:
        'Last year a candidate was active. This field is specific to the candidate_id so if the same person runs for another office, there may be a different record for them.',
    })
    .exactOptional(),
  address_city: z
    .string()
    .max(100)
    .nullable()
    .meta({ description: "City of candidate's address, as reported on their Form 2." })
    .exactOptional(),
  address_state: z
    .string()
    .max(2)
    .nullable()
    .meta({ description: "State of candidate's address, as reported on their Form 2." })
    .exactOptional(),
  address_street_1: z
    .string()
    .max(200)
    .nullable()
    .meta({ description: "Street of candidate's address, as reported on their Form 2." })
    .exactOptional(),
  address_street_2: z
    .string()
    .max(200)
    .nullable()
    .meta({
      description:
        "Additional street information of candidate's address, as reported on their Form 2.",
    })
    .exactOptional(),
  address_zip: z
    .string()
    .max(10)
    .nullable()
    .meta({ description: "Zip code of candidate's address, as reported on their Form 2." })
    .exactOptional(),
  candidate_election_year: z
    .int32()
    .nullable()
    .meta({ description: 'The last year of the cycle for this election.' })
    .exactOptional(),
  candidate_id: z
    .string()
    .meta({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
    }),
  candidate_inactive: z
    .boolean()
    .nullable()
    .meta({ description: '\nTrue indicates that a candidate is inactive.\n' })
    .exactOptional(),
  candidate_status: z
    .string()
    .max(1)
    .nullable()
    .meta({
      description:
        'One-letter code explaining if the candidate is:\n        - C present candidate\n        - F future candidate\n        - N not yet a candidate\n        - P prior candidate\n',
    })
    .exactOptional(),
  cash_on_hand_end_period: z
    .number()
    .nullable()
    .meta({ description: 'Ending cash balance on the most recent filing' })
    .exactOptional(),
  coverage_end_date: z.iso
    .date()
    .nullable()
    .meta({ description: 'Ending date of the reporting period' })
    .exactOptional(),
  coverage_start_date: z.iso
    .date()
    .nullable()
    .meta({ description: 'Beginning date of the reporting period' })
    .exactOptional(),
  cycle: z
    .int32()
    .meta({
      description:
        '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
    }),
  cycles: z
    .array(z.int32())
    .nullable()
    .meta({
      description:
        '\nTwo-year election cycle in which a candidate runs for office.\nCalculated from Form 2. The cycle begins with\nan odd year and is named for its ending, even year. This cycle follows\nthe traditional house election cycle and subdivides the presidential\nand Senate elections into comparable two-year blocks. To retrieve data for\nthe entire four years of a presidential term or six years of a senatorial term,\nyou will need the `election_full` flag.\n',
    })
    .exactOptional(),
  debts_owed_by_committee: z
    .number()
    .nullable()
    .meta({ description: 'Debts owed by the committee' })
    .exactOptional(),
  disbursements: z.number().nullable().exactOptional(),
  district: z
    .string()
    .max(2)
    .nullable()
    .meta({
      description:
        'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
    })
    .exactOptional(),
  district_number: z
    .int32()
    .nullable()
    .meta({
      description:
        'One-letter code explaining if the candidate is:\n        - C present candidate\n        - F future candidate\n        - N not yet a candidate\n        - P prior candidate\n',
    })
    .exactOptional(),
  election_districts: z
    .array(z.string())
    .nullable()
    .meta({
      description:
        'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
    })
    .exactOptional(),
  election_year: z.int32().meta({ description: 'Year of election' }).exactOptional(),
  election_years: z
    .array(z.int32())
    .nullable()
    .meta({ description: 'Years in which a candidate ran for office.' })
    .exactOptional(),
  fec_cycles_in_election: z
    .array(z.int32())
    .nullable()
    .meta({ description: 'FEC cycles are included in candidate election years.' })
    .exactOptional(),
  federal_funds_flag: z
    .boolean()
    .nullable()
    .meta({
      description:
        'A boolean the describes if a presidential candidate has accepted federal funds. The flag will be false for House and Senate candidates.',
    })
    .exactOptional(),
  first_file_date: z.iso
    .date()
    .nullable()
    .meta({
      description:
        "The day the FEC received the candidate's first filing. This is a F2 candidate registration.",
    })
    .exactOptional(),
  flags: z.string().nullable().exactOptional(),
  has_raised_funds: z
    .boolean()
    .nullable()
    .meta({
      description:
        "A boolean that describes if a candidate's committee has ever received any receipts for their campaign for this particular office. (Candidates have separate candidate IDs for each office.)",
    })
    .exactOptional(),
  incumbent_challenge: z
    .string()
    .max(1)
    .nullable()
    .meta({
      description:
        "One-letter code ('I', 'C', 'O') explaining if the candidate is an incumbent, a challenger, or if the seat is open.",
    })
    .exactOptional(),
  incumbent_challenge_full: z
    .string()
    .max(10)
    .nullable()
    .meta({
      description:
        'Explains if the candidate is an incumbent, a challenger, or if the seat is open.',
    })
    .exactOptional(),
  individual_itemized_contributions: z
    .number()
    .nullable()
    .meta({
      description:
        'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less.',
    })
    .exactOptional(),
  is_election: z.boolean(),
  last_f2_date: z.iso
    .date()
    .nullable()
    .meta({ description: "The day the FEC received the candidate's most recent Form 2" })
    .exactOptional(),
  last_file_date: z.iso
    .date()
    .nullable()
    .meta({ description: "The day the FEC received the candidate's most recent filing" })
    .exactOptional(),
  load_date: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'Date the information was loaded into the FEC systems. This can be affected by reseting systems and other factors, refer to receipt_date for the day that the FEC received the paper or electronic document. Keep in mind that paper filings take more time to process and there can be a lag between load_date and receipt_date. This field can be helpful to identify paper records that have been processed recently.',
    })
    .exactOptional(),
  name: z
    .string()
    .max(100)
    .nullable()
    .meta({ description: 'Name of candidate running for office' })
    .exactOptional(),
  office: z
    .string()
    .max(1)
    .nullable()
    .meta({ description: 'Federal office candidate runs for: H, S or P' })
    .exactOptional(),
  office_full: z
    .string()
    .max(9)
    .nullable()
    .meta({ description: 'Federal office candidate runs for: House, Senate or presidential' })
    .exactOptional(),
  other_political_committee_contributions: z
    .number()
    .nullable()
    .meta({ description: 'Other committees contributions' })
    .exactOptional(),
  party: z
    .string()
    .max(3)
    .nullable()
    .meta({
      description:
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    })
    .exactOptional(),
  party_full: z
    .string()
    .max(255)
    .nullable()
    .meta({ description: 'Party affiliated with a candidate or committee' })
    .exactOptional(),
  receipts: z.number().nullable().exactOptional(),
  rounded_election_years: z
    .array(z.int32())
    .nullable()
    .meta({ description: 'Rounded election years in which a candidate ran for office' })
    .exactOptional(),
  state: z
    .string()
    .max(2)
    .nullable()
    .meta({ description: 'US state or territory where a candidate runs for office' })
    .exactOptional(),
  transfers_from_other_authorized_committee: z
    .number()
    .nullable()
    .meta({ description: 'Transfers from authorized committees' })
    .exactOptional(),
  two_year_period: z
    .int32()
    .meta({
      description:
        '\nTwo-year election cycle in which a candidate runs for office.\nCalculated from Form 2. The cycle begins with\nan odd year and is named for its ending, even year. This cycle follows\nthe traditional house election cycle and subdivides the presidential\nand Senate elections into comparable two-year blocks. To retrieve data for\nthe entire four years of a presidential term or six years of a senatorial term,\nyou will need the `election_full` flag.\n',
    }),
})

export type CandidateHistoryTotal = z.infer<typeof CandidateHistoryTotalSchema>

export const CandidateHistoryTotalPageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(CandidateHistoryTotalSchema).exactOptional(),
})

export type CandidateHistoryTotalPage = z.infer<typeof CandidateHistoryTotalPageSchema>

export const CandidatePageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(CandidateSchema).exactOptional(),
})

export type CandidatePage = z.infer<typeof CandidatePageSchema>

export const CandidateSearchSchema = z.object({
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
  office_sought: z.string().exactOptional(),
})

export type CandidateSearch = z.infer<typeof CandidateSearchSchema>

export const CandidateSearchListSchema = z.object({
  results: z.array(CandidateSearchSchema).exactOptional(),
})

export type CandidateSearchList = z.infer<typeof CandidateSearchListSchema>

export const CandidateTotalSchema = z.object({
  candidate_id: z
    .string()
    .meta({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
    }),
  candidate_inactive: z
    .boolean()
    .nullable()
    .meta({ description: '\nTrue indicates that a candidate is inactive.\n' })
    .exactOptional(),
  cash_on_hand_end_period: z
    .number()
    .nullable()
    .meta({ description: 'Ending cash balance on the most recent filing' })
    .exactOptional(),
  coverage_end_date: z.iso
    .date()
    .nullable()
    .meta({ description: 'Ending date of the reporting period' })
    .exactOptional(),
  coverage_start_date: z.iso
    .date()
    .nullable()
    .meta({ description: 'Beginning date of the reporting period' })
    .exactOptional(),
  cycle: z
    .int32()
    .meta({
      description:
        '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
    }),
  debts_owed_by_committee: z
    .number()
    .nullable()
    .meta({ description: 'Debts owed by the committee' })
    .exactOptional(),
  disbursements: z.number().nullable().exactOptional(),
  district: z
    .string()
    .max(2)
    .nullable()
    .meta({
      description:
        'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
    })
    .exactOptional(),
  district_number: z
    .int32()
    .nullable()
    .meta({
      description:
        'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
    })
    .exactOptional(),
  election_year: z.int32().meta({ description: 'Year of election' }).exactOptional(),
  federal_funds_flag: z
    .boolean()
    .nullable()
    .meta({
      description:
        'A boolean the describes if a presidential candidate has accepted federal funds. The flag will be false for House and Senate candidates.',
    })
    .exactOptional(),
  has_raised_funds: z
    .boolean()
    .nullable()
    .meta({
      description:
        "A boolean that describes if a candidate's committee has ever received any receipts for their campaign for this particular office. (Candidates have separate candidate IDs for each office.)",
    })
    .exactOptional(),
  individual_itemized_contributions: z
    .number()
    .nullable()
    .meta({
      description:
        'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less.',
    })
    .exactOptional(),
  is_election: z.boolean(),
  office: z
    .string()
    .max(1)
    .nullable()
    .meta({ description: 'Federal office candidate runs for: H, S or P' })
    .exactOptional(),
  other_political_committee_contributions: z
    .number()
    .nullable()
    .meta({ description: 'Other committees contributions' })
    .exactOptional(),
  party: z
    .string()
    .max(3)
    .nullable()
    .meta({
      description:
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    })
    .exactOptional(),
  receipts: z.number().nullable().exactOptional(),
  state: z
    .string()
    .max(2)
    .nullable()
    .meta({ description: 'US state or territory where a candidate runs for office' })
    .exactOptional(),
  transfers_from_other_authorized_committee: z
    .number()
    .nullable()
    .meta({ description: 'Transfers from authorized committees' })
    .exactOptional(),
})

export type CandidateTotal = z.infer<typeof CandidateTotalSchema>

export const CandidateTotalAggregateSchema = z.object({
  district: z.string().exactOptional(),
  district_number: z.int32().exactOptional(),
  election_year: z.int32().exactOptional(),
  office: z.string().exactOptional(),
  party: z.string().exactOptional(),
  state: z.string().exactOptional(),
  total_cash_on_hand_end_period: z.number().exactOptional(),
  total_debts_owed_by_committee: z.number().exactOptional(),
  total_disbursements: z.number().exactOptional(),
  total_individual_itemized_contributions: z.number().exactOptional(),
  total_other_political_committee_contributions: z.number().exactOptional(),
  total_receipts: z.number().exactOptional(),
  total_transfers_from_other_authorized_committee: z.number().exactOptional(),
})

export type CandidateTotalAggregate = z.infer<typeof CandidateTotalAggregateSchema>

export const CandidateTotalAggregatePageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(CandidateTotalAggregateSchema).exactOptional(),
})

export type CandidateTotalAggregatePage = z.infer<typeof CandidateTotalAggregatePageSchema>

export const CandidateTotalPageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(CandidateTotalSchema).exactOptional(),
})

export type CandidateTotalPage = z.infer<typeof CandidateTotalPageSchema>

export const CommitteeSchema = z.object({
  affiliated_committee_name: z
    .string()
    .max(100)
    .nullable()
    .meta({ description: '\nAffiliated committee or connected organization\n' })
    .exactOptional(),
  candidate_ids: z
    .array(z.string())
    .nullable()
    .meta({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
    })
    .exactOptional(),
  committee_id: z
    .string()
    .meta({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    }),
  committee_type: z
    .string()
    .max(1)
    .nullable()
    .meta({
      description:
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    })
    .exactOptional(),
  committee_type_full: z
    .string()
    .max(50)
    .nullable()
    .meta({
      description:
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    })
    .exactOptional(),
  cycles: z
    .array(z.int32())
    .nullable()
    .meta({
      description:
        '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
    })
    .exactOptional(),
  designation: z
    .string()
    .max(1)
    .nullable()
    .meta({
      description:
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
    })
    .exactOptional(),
  designation_full: z
    .string()
    .max(25)
    .nullable()
    .meta({
      description:
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
    })
    .exactOptional(),
  filing_frequency: z
    .string()
    .max(1)
    .nullable()
    .meta({
      description:
        'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
    })
    .exactOptional(),
  first_f1_date: z.iso
    .date()
    .nullable()
    .meta({ description: "The day the FEC received the committee's first Form 1" })
    .exactOptional(),
  first_file_date: z.iso
    .date()
    .nullable()
    .meta({
      description:
        "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
    })
    .exactOptional(),
  last_f1_date: z.iso
    .date()
    .nullable()
    .meta({ description: "The day the FEC received the committee's most recent Form 1" })
    .exactOptional(),
  last_file_date: z.iso
    .date()
    .nullable()
    .meta({ description: "The day the FEC received the committee's most recent filing" })
    .exactOptional(),
  name: z
    .string()
    .max(100)
    .nullable()
    .meta({
      description:
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
    })
    .exactOptional(),
  organization_type: z
    .string()
    .max(1)
    .nullable()
    .meta({
      description:
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    })
    .exactOptional(),
  organization_type_full: z
    .string()
    .max(100)
    .nullable()
    .meta({
      description:
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    })
    .exactOptional(),
  party: z
    .string()
    .max(3)
    .nullable()
    .meta({
      description:
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    })
    .exactOptional(),
  party_full: z
    .string()
    .max(50)
    .nullable()
    .meta({
      description:
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    })
    .exactOptional(),
  sponsor_candidate_ids: z
    .array(z.string())
    .nullable()
    .meta({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office. This is a filter for Leadership PAC sponsor.\n',
    })
    .exactOptional(),
  sponsor_candidate_list: z
    .array(
      z.object({
        sponsor_candidate_id: z
          .string()
          .nullable()
          .meta({
            description:
              '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
          })
          .exactOptional(),
        sponsor_candidate_name: z
          .string()
          .max(100)
          .nullable()
          .meta({ description: 'Name of candidate running for office' })
          .exactOptional(),
      }),
    )
    .exactOptional(),
  state: z
    .string()
    .max(2)
    .nullable()
    .meta({ description: "\nState of the committee's address as filed on the Form 1\n" })
    .exactOptional(),
  treasurer_name: z
    .string()
    .max(100)
    .nullable()
    .meta({
      description:
        "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
    })
    .exactOptional(),
})

export type Committee = z.infer<typeof CommitteeSchema>

export const CommitteeDetailSchema = z.object({
  affiliated_committee_name: z
    .string()
    .max(100)
    .nullable()
    .meta({ description: '\nAffiliated committee or connected organization\n' })
    .exactOptional(),
  candidate_ids: z
    .array(z.string())
    .nullable()
    .meta({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
    })
    .exactOptional(),
  city: z
    .string()
    .max(50)
    .nullable()
    .meta({ description: '\nCity of committee as reported on the Form 1\n' })
    .exactOptional(),
  committee_id: z
    .string()
    .meta({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    }),
  committee_type: z
    .string()
    .max(1)
    .nullable()
    .meta({
      description:
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    })
    .exactOptional(),
  committee_type_full: z
    .string()
    .max(50)
    .nullable()
    .meta({
      description:
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    })
    .exactOptional(),
  custodian_city: z
    .string()
    .max(50)
    .nullable()
    .meta({ description: '\nCity of committee custodian as reported on the Form 1\n' })
    .exactOptional(),
  custodian_name_1: z
    .string()
    .max(50)
    .nullable()
    .meta({ description: '\nName 1 of committee custodian as reported on the Form 1\n' })
    .exactOptional(),
  custodian_name_2: z
    .string()
    .max(50)
    .nullable()
    .meta({ description: '\nName 2 of committee custodian as reported on the Form 1\n' })
    .exactOptional(),
  custodian_name_full: z
    .string()
    .max(100)
    .nullable()
    .meta({ description: '\nFull name of committee custodian as reported on the Form 1\n' })
    .exactOptional(),
  custodian_name_middle: z
    .string()
    .max(50)
    .nullable()
    .meta({ description: '\nMiddle name of committee custodian as reported on the Form 1\n' })
    .exactOptional(),
  custodian_name_prefix: z
    .string()
    .max(50)
    .nullable()
    .meta({ description: '\nName prefix of committee custodian as reported on the Form 1\n' })
    .exactOptional(),
  custodian_name_suffix: z
    .string()
    .max(50)
    .nullable()
    .meta({ description: '\nSuffix name of the committee custodian as reported on the Form 1\n' })
    .exactOptional(),
  custodian_name_title: z
    .string()
    .max(50)
    .nullable()
    .meta({ description: '\nName title of the committee custodian as reported on the Form 1\n' })
    .exactOptional(),
  custodian_phone: z
    .string()
    .max(15)
    .nullable()
    .meta({ description: '\nPhone number of committee custodian as reported on the Form 1\n' })
    .exactOptional(),
  custodian_state: z
    .string()
    .max(2)
    .nullable()
    .meta({ description: '\nState of committee custodian as reported on the Form 1\n' })
    .exactOptional(),
  custodian_street_1: z
    .string()
    .max(50)
    .nullable()
    .meta({
      description: '\nStreet address of the committee custodian as reported on the Form 1\n',
    })
    .exactOptional(),
  custodian_street_2: z
    .string()
    .max(50)
    .nullable()
    .meta({
      description:
        '\nSecond line of the street address of the committee custodian as reported on the Form 1\n',
    })
    .exactOptional(),
  custodian_zip: z
    .string()
    .max(9)
    .nullable()
    .meta({ description: '\nZip code of the committee custodian as reported on the Form 1\n' })
    .exactOptional(),
  cycles: z
    .array(z.int32())
    .nullable()
    .meta({
      description:
        '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
    })
    .exactOptional(),
  designation: z
    .string()
    .max(1)
    .nullable()
    .meta({
      description:
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
    })
    .exactOptional(),
  designation_full: z
    .string()
    .max(25)
    .nullable()
    .meta({
      description:
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
    })
    .exactOptional(),
  email: z
    .string()
    .max(50)
    .nullable()
    .meta({ description: '\nEmail as reported on the Form 1\n' })
    .exactOptional(),
  fax: z
    .string()
    .max(10)
    .nullable()
    .meta({ description: '\nFax as reported on the Form 1\n' })
    .exactOptional(),
  filing_frequency: z
    .string()
    .max(1)
    .nullable()
    .meta({
      description:
        'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
    })
    .exactOptional(),
  first_f1_date: z.iso
    .date()
    .nullable()
    .meta({ description: "The day the FEC received the committee's first Form 1" })
    .exactOptional(),
  first_file_date: z.iso
    .date()
    .nullable()
    .meta({
      description:
        "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
    })
    .exactOptional(),
  form_type: z
    .string()
    .max(3)
    .nullable()
    .meta({
      description:
        'The form where the underlying data comes from, for example, Form 1 would appear as F1:\n    - F1   Statement of Organization\n    - F1M  Notification of Multicandidate Status\n    - F2   Statement of Candidacy\n    - F3   Report of Receipts and Disbursements for an Authorized Committee\n    - F3P  Report of Receipts and Disbursements by an Authorized Committee of a Candidate for     The Office of President or Vice President\n    - F3L  Report of Contributions Bundled by Lobbyists/Registrants and Lobbyist/Registrant PACs\n    - F3X  Report of Receipts and Disbursements for other than an Authorized Committee\n    - F4   Report of Receipts and Disbursements for a Committee or Organization Supporting a Nomination Convention\n    - F5   Report of Independent Expenditures Made and Contributions Received\n    - F6   48 Hour Notice of Contributions/Loans Received\n    - F7   Report of Communication Costs by Corporations and Membership Organizations\n    - F8   Debt Settlement Plan\n    - F9   24 Hour Notice of Disbursements for Electioneering Communications\n    - F13  Report of Donations Accepted for Inaugural Committee\n    - F99  Miscellaneous Text\n    - FRQ  Request for Additional Information\n',
    })
    .exactOptional(),
  jfc_committee: z
    .array(
      z.object({
        joint_committee_id: z
          .string()
          .nullable()
          .meta({
            description:
              "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
          })
          .exactOptional(),
        joint_committee_name: z
          .string()
          .max(100)
          .nullable()
          .meta({
            description:
              'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
          })
          .exactOptional(),
      }),
    )
    .exactOptional(),
  last_f1_date: z.iso
    .date()
    .nullable()
    .meta({ description: "The day the FEC received the committee's most recent Form 1" })
    .exactOptional(),
  last_file_date: z.iso
    .date()
    .nullable()
    .meta({ description: "The day the FEC received the committee's most recent filing" })
    .exactOptional(),
  leadership_pac: z
    .string()
    .max(50)
    .nullable()
    .meta({ description: '\nIndicates if the committee is a leadership PAC\n' })
    .exactOptional(),
  lobbyist_registrant_pac: z
    .string()
    .max(1)
    .nullable()
    .meta({ description: '\nIndicates if the committee is a lobbyist registrant PAC\n' })
    .exactOptional(),
  name: z
    .string()
    .max(100)
    .nullable()
    .meta({
      description:
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
    })
    .exactOptional(),
  organization_type: z
    .string()
    .max(1)
    .nullable()
    .meta({
      description:
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    })
    .exactOptional(),
  organization_type_full: z
    .string()
    .max(100)
    .nullable()
    .meta({
      description:
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    })
    .exactOptional(),
  party: z
    .string()
    .max(3)
    .nullable()
    .meta({
      description:
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    })
    .exactOptional(),
  party_full: z
    .string()
    .max(50)
    .nullable()
    .meta({
      description:
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    })
    .exactOptional(),
  party_type: z
    .string()
    .max(3)
    .nullable()
    .meta({ description: '\nCode for the type of party the committee is, only if applicable\n' })
    .exactOptional(),
  party_type_full: z
    .string()
    .max(15)
    .nullable()
    .meta({
      description: '\nDescription of the type of party the committee is, only if applicable\n',
    })
    .exactOptional(),
  sponsor_candidate_ids: z
    .array(z.string())
    .nullable()
    .meta({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office. This is a filter for Leadership PAC sponsor.\n',
    })
    .exactOptional(),
  state: z
    .string()
    .max(2)
    .nullable()
    .meta({ description: "\nState of the committee's address as filed on the Form 1\n" })
    .exactOptional(),
  state_full: z
    .string()
    .max(50)
    .nullable()
    .meta({ description: '\nState of committee as reported on the Form 1\n' })
    .exactOptional(),
  street_1: z
    .string()
    .max(50)
    .nullable()
    .meta({ description: '\nStreet address of committee as reported on the Form 1\n' })
    .exactOptional(),
  street_2: z
    .string()
    .max(50)
    .nullable()
    .meta({
      description: '\nSecond line of street address of committee as reported on the Form 1\n',
    })
    .exactOptional(),
  treasurer_city: z
    .string()
    .max(50)
    .nullable()
    .meta({ description: '\nCity of committee treasurer as reported on the Form 1\n' })
    .exactOptional(),
  treasurer_name: z
    .string()
    .max(100)
    .nullable()
    .meta({
      description:
        "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
    })
    .exactOptional(),
  treasurer_name_1: z
    .string()
    .max(50)
    .nullable()
    .meta({ description: '\nName 1 of committee treasurer as reported on the Form 1\n' })
    .exactOptional(),
  treasurer_name_2: z
    .string()
    .max(50)
    .nullable()
    .meta({ description: '\nName 2 of committee treasurer as reported on the Form 1\n' })
    .exactOptional(),
  treasurer_name_middle: z
    .string()
    .max(50)
    .nullable()
    .meta({ description: '\nMiddle name of committee treasurer as reported on the Form 1\n' })
    .exactOptional(),
  treasurer_name_prefix: z
    .string()
    .max(50)
    .nullable()
    .meta({ description: '\nName Prefix of committee treasurer as reported on the Form 1\n' })
    .exactOptional(),
  treasurer_name_suffix: z
    .string()
    .max(50)
    .nullable()
    .meta({ description: '\nName suffix of committee treasurer as reported on the Form 1\n' })
    .exactOptional(),
  treasurer_name_title: z
    .string()
    .max(50)
    .nullable()
    .meta({ description: '\nName title of committee treasurer as reported on the Form 1\n' })
    .exactOptional(),
  treasurer_phone: z
    .string()
    .max(15)
    .nullable()
    .meta({ description: '\nPhone of committee treasurer as reported on the Form 1\n' })
    .exactOptional(),
  treasurer_state: z
    .string()
    .max(50)
    .nullable()
    .meta({ description: '\nState of committee treasurer as reported on the Form 1\n' })
    .exactOptional(),
  treasurer_street_1: z
    .string()
    .max(50)
    .nullable()
    .meta({ description: '\nStreet of committee treasurer as reported on the Form 1\n' })
    .exactOptional(),
  treasurer_street_2: z
    .string()
    .max(50)
    .nullable()
    .meta({
      description: '\nSecond line of the street of committee treasurer as reported on the Form 1\n',
    })
    .exactOptional(),
  treasurer_zip: z
    .string()
    .max(9)
    .nullable()
    .meta({ description: '\nZip code of committee treasurer as reported on the Form 1\n' })
    .exactOptional(),
  website: z
    .string()
    .max(50)
    .nullable()
    .meta({ description: '\nWebsite url as reported on the Form 1\n' })
    .exactOptional(),
  zip: z
    .string()
    .max(9)
    .nullable()
    .meta({ description: '\nZip code of committee as reported on the Form 1\n' })
    .exactOptional(),
})

export type CommitteeDetail = z.infer<typeof CommitteeDetailSchema>

export const CommitteeDetailPageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(CommitteeDetailSchema).exactOptional(),
})

export type CommitteeDetailPage = z.infer<typeof CommitteeDetailPageSchema>

export const CommitteeHistorySchema = z.object({
  affiliated_committee_name: z
    .string()
    .max(100)
    .nullable()
    .meta({ description: '\nAffiliated committee or connected organization\n' })
    .exactOptional(),
  candidate_ids: z
    .array(z.string())
    .nullable()
    .meta({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
    })
    .exactOptional(),
  city: z
    .string()
    .max(50)
    .nullable()
    .meta({ description: '\nCity of committee as reported on the Form 1\n' })
    .exactOptional(),
  committee_id: z
    .string()
    .meta({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    }),
  committee_type: z
    .string()
    .max(1)
    .nullable()
    .meta({
      description:
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    })
    .exactOptional(),
  committee_type_full: z
    .string()
    .max(50)
    .nullable()
    .meta({
      description:
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    })
    .exactOptional(),
  cycle: z
    .int32()
    .meta({
      description:
        '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
    }),
  cycles: z
    .array(z.int32())
    .nullable()
    .meta({
      description:
        '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
    })
    .exactOptional(),
  cycles_has_activity: z
    .array(z.int32())
    .nullable()
    .meta({
      description:
        '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1), and the committee has filling activity during the cycle\n',
    })
    .exactOptional(),
  cycles_has_financial: z
    .array(z.int32())
    .nullable()
    .meta({
      description:
        "\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s), and the committee files the financial reports\n('F3', 'F3X', 'F3P', 'F3L', 'F4', 'F5', 'F7', 'F13') during this cycle.\n",
    })
    .exactOptional(),
  designation: z
    .string()
    .max(1)
    .nullable()
    .meta({
      description:
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
    })
    .exactOptional(),
  designation_full: z
    .string()
    .max(25)
    .nullable()
    .meta({
      description:
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
    })
    .exactOptional(),
  filing_frequency: z
    .string()
    .max(1)
    .nullable()
    .meta({
      description:
        'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
    })
    .exactOptional(),
  first_f1_date: z.iso
    .date()
    .nullable()
    .meta({ description: "The day the FEC received the committee's first Form 1" })
    .exactOptional(),
  first_file_date: z.iso
    .date()
    .nullable()
    .meta({
      description:
        "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
    })
    .exactOptional(),
  is_active: z
    .boolean()
    .nullable()
    .meta({ description: '\nTrue indicates that a committee is active.\n' })
    .exactOptional(),
  jfc_committee: z
    .array(
      z.object({
        joint_committee_id: z
          .string()
          .nullable()
          .meta({
            description:
              "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
          })
          .exactOptional(),
        joint_committee_name: z
          .string()
          .max(100)
          .nullable()
          .meta({
            description:
              'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
          })
          .exactOptional(),
      }),
    )
    .exactOptional(),
  last_cycle_has_activity: z
    .int32()
    .nullable()
    .meta({ description: '\nThe latest two year election cycle that the committee has filings\n' })
    .exactOptional(),
  last_cycle_has_financial: z
    .int32()
    .nullable()
    .meta({
      description:
        "\nThe latest two year election cycle that the committee files the financial reports\n('F3', 'F3X', 'F3P', 'F3L', 'F4', 'F5', 'F7', 'F13').\n",
    })
    .exactOptional(),
  last_f1_date: z.iso
    .date()
    .nullable()
    .meta({ description: "The day the FEC received the committee's most recent Form 1" })
    .exactOptional(),
  last_file_date: z.iso
    .date()
    .nullable()
    .meta({ description: "The day the FEC received the committee's most recent filing" })
    .exactOptional(),
  name: z
    .string()
    .max(100)
    .nullable()
    .meta({
      description:
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
    })
    .exactOptional(),
  organization_type: z
    .string()
    .max(1)
    .nullable()
    .meta({
      description:
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    })
    .exactOptional(),
  organization_type_full: z
    .string()
    .max(100)
    .nullable()
    .meta({
      description:
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    })
    .exactOptional(),
  party: z
    .string()
    .max(3)
    .nullable()
    .meta({
      description:
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    })
    .exactOptional(),
  party_full: z
    .string()
    .max(50)
    .nullable()
    .meta({
      description:
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    })
    .exactOptional(),
  state: z
    .string()
    .max(2)
    .nullable()
    .meta({ description: "\nState of the committee's address as filed on the Form 1\n" })
    .exactOptional(),
  state_full: z
    .string()
    .max(50)
    .nullable()
    .meta({ description: '\nState of committee as reported on the Form 1\n' })
    .exactOptional(),
  street_1: z
    .string()
    .max(50)
    .nullable()
    .meta({ description: '\nStreet address of committee as reported on the Form 1\n' })
    .exactOptional(),
  street_2: z
    .string()
    .max(50)
    .nullable()
    .meta({
      description: '\nSecond line of street address of committee as reported on the Form 1\n',
    })
    .exactOptional(),
  treasurer_name: z
    .string()
    .max(100)
    .nullable()
    .meta({
      description:
        "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
    })
    .exactOptional(),
  zip: z
    .string()
    .max(9)
    .nullable()
    .meta({ description: '\nZip code of committee as reported on the Form 1\n' })
    .exactOptional(),
})

export type CommitteeHistory = z.infer<typeof CommitteeHistorySchema>

export const CommitteeHistoryPageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(CommitteeHistorySchema).exactOptional(),
})

export type CommitteeHistoryPage = z.infer<typeof CommitteeHistoryPageSchema>

export const CommitteeHistoryProfileSchema = z.object({
  affiliated_committee_name: z
    .string()
    .max(100)
    .nullable()
    .meta({ description: '\nAffiliated committee or connected organization\n' })
    .exactOptional(),
  candidate_ids: z
    .array(z.string())
    .nullable()
    .meta({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
    })
    .exactOptional(),
  city: z
    .string()
    .max(50)
    .nullable()
    .meta({ description: '\nCity of committee as reported on the Form 1\n' })
    .exactOptional(),
  committee_id: z
    .string()
    .meta({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    }),
  committee_label: z
    .string()
    .nullable()
    .meta({
      description:
        '\nDisplay the label of committee based on committee type, designation and organization type\n',
    })
    .exactOptional(),
  committee_type: z
    .string()
    .max(1)
    .nullable()
    .meta({
      description:
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    })
    .exactOptional(),
  committee_type_full: z
    .string()
    .max(50)
    .nullable()
    .meta({
      description:
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    })
    .exactOptional(),
  convert_to_pac_flag: z
    .boolean()
    .nullable()
    .meta({ description: 'True indicates that a candidate committee had been converted to a PAC' })
    .exactOptional(),
  cycle: z
    .int32()
    .meta({
      description:
        '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
    }),
  cycles: z
    .array(z.int32())
    .nullable()
    .meta({
      description:
        '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
    })
    .exactOptional(),
  cycles_has_activity: z
    .array(z.int32())
    .nullable()
    .meta({
      description:
        '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1), and the committee has filling activity during the cycle\n',
    })
    .exactOptional(),
  cycles_has_financial: z
    .array(z.int32())
    .nullable()
    .meta({
      description:
        "\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s), and the committee files the financial reports\n('F3', 'F3X', 'F3P', 'F3L', 'F4', 'F5', 'F7', 'F13') during this cycle.\n",
    })
    .exactOptional(),
  designation: z
    .string()
    .max(1)
    .nullable()
    .meta({
      description:
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
    })
    .exactOptional(),
  designation_full: z
    .string()
    .max(25)
    .nullable()
    .meta({
      description:
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
    })
    .exactOptional(),
  filing_frequency: z
    .string()
    .max(1)
    .nullable()
    .meta({
      description:
        'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
    })
    .exactOptional(),
  first_f1_date: z.iso
    .date()
    .nullable()
    .meta({ description: "The day the FEC received the committee's first Form 1" })
    .exactOptional(),
  first_file_date: z.iso
    .date()
    .nullable()
    .meta({
      description:
        "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
    })
    .exactOptional(),
  former_candidate_election_year: z
    .int32()
    .nullable()
    .meta({ description: 'Year a candidate runs for federal office.' })
    .exactOptional(),
  former_candidate_id: z
    .string()
    .max(9)
    .nullable()
    .meta({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
    })
    .exactOptional(),
  former_candidate_name: z
    .string()
    .max(90)
    .nullable()
    .meta({ description: 'Name of candidate running for office' })
    .exactOptional(),
  former_committee_name: z
    .string()
    .max(200)
    .nullable()
    .meta({
      description:
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
    })
    .exactOptional(),
  is_active: z
    .boolean()
    .nullable()
    .meta({ description: '\nTrue indicates that a committee is active.\n' })
    .exactOptional(),
  jfc_committee: z
    .array(
      z.object({
        joint_committee_id: z
          .string()
          .nullable()
          .meta({
            description:
              "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
          })
          .exactOptional(),
        joint_committee_name: z
          .string()
          .max(100)
          .nullable()
          .meta({
            description:
              'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
          })
          .exactOptional(),
      }),
    )
    .exactOptional(),
  last_cycle_has_activity: z
    .int32()
    .nullable()
    .meta({ description: '\nThe latest two year election cycle that the committee has filings\n' })
    .exactOptional(),
  last_cycle_has_financial: z
    .int32()
    .nullable()
    .meta({
      description:
        "\nThe latest two year election cycle that the committee files the financial reports\n('F3', 'F3X', 'F3P', 'F3L', 'F4', 'F5', 'F7', 'F13').\n",
    })
    .exactOptional(),
  last_f1_date: z.iso
    .date()
    .nullable()
    .meta({ description: "The day the FEC received the committee's most recent Form 1" })
    .exactOptional(),
  last_file_date: z.iso
    .date()
    .nullable()
    .meta({ description: "The day the FEC received the committee's most recent filing" })
    .exactOptional(),
  name: z
    .string()
    .max(100)
    .nullable()
    .meta({
      description:
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
    })
    .exactOptional(),
  organization_type: z
    .string()
    .max(1)
    .nullable()
    .meta({
      description:
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    })
    .exactOptional(),
  organization_type_full: z
    .string()
    .max(100)
    .nullable()
    .meta({
      description:
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    })
    .exactOptional(),
  party: z
    .string()
    .max(3)
    .nullable()
    .meta({
      description:
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    })
    .exactOptional(),
  party_full: z
    .string()
    .max(50)
    .nullable()
    .meta({
      description:
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    })
    .exactOptional(),
  sponsor_candidate_ids: z
    .array(z.string())
    .nullable()
    .meta({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office. This is a filter for Leadership PAC sponsor.\n',
    })
    .exactOptional(),
  state: z
    .string()
    .max(2)
    .nullable()
    .meta({ description: "\nState of the committee's address as filed on the Form 1\n" })
    .exactOptional(),
  state_full: z
    .string()
    .max(50)
    .nullable()
    .meta({ description: '\nState of committee as reported on the Form 1\n' })
    .exactOptional(),
  street_1: z
    .string()
    .max(50)
    .nullable()
    .meta({ description: '\nStreet address of committee as reported on the Form 1\n' })
    .exactOptional(),
  street_2: z
    .string()
    .max(50)
    .nullable()
    .meta({
      description: '\nSecond line of street address of committee as reported on the Form 1\n',
    })
    .exactOptional(),
  treasurer_name: z
    .string()
    .max(100)
    .nullable()
    .meta({
      description:
        "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
    })
    .exactOptional(),
  zip: z
    .string()
    .max(9)
    .nullable()
    .meta({ description: '\nZip code of committee as reported on the Form 1\n' })
    .exactOptional(),
})

export type CommitteeHistoryProfile = z.infer<typeof CommitteeHistoryProfileSchema>

export const CommitteeHistoryProfilePageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(CommitteeHistoryProfileSchema).exactOptional(),
})

export type CommitteeHistoryProfilePage = z.infer<typeof CommitteeHistoryProfilePageSchema>

export const CommitteePageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(CommitteeSchema).exactOptional(),
})

export type CommitteePage = z.infer<typeof CommitteePageSchema>

export const CommitteeReportsSchema = z.object({
  aggregate_amount_personal_contributions_general: z.number().nullable().exactOptional(),
  aggregate_contributions_personal_funds_primary: z.number().nullable().exactOptional(),
  all_loans_received_period: z.number().nullable().exactOptional(),
  all_loans_received_ytd: z.number().nullable().exactOptional(),
  all_other_loans_period: z.number().nullable().exactOptional(),
  all_other_loans_ytd: z.number().nullable().exactOptional(),
  allocated_federal_election_levin_share_period: z.number().nullable().exactOptional(),
  amendment_chain: z
    .array(z.number())
    .nullable()
    .meta({
      description:
        '\nThe first value in the chain is the original filing.  The ordering in the chain reflects the order the\namendments were filed up to the amendment being inspected.\n',
    })
    .exactOptional(),
  amendment_indicator: z.string().nullable().exactOptional(),
  amendment_indicator_full: z.string().nullable().exactOptional(),
  beginning_image_number: z.string().exactOptional(),
  calendar_ytd: z.int32().nullable().exactOptional(),
  candidate_contribution_period: z.number().nullable().exactOptional(),
  candidate_contribution_ytd: z.number().nullable().exactOptional(),
  cash_on_hand_beginning_calendar_ytd: z.number().nullable().exactOptional(),
  cash_on_hand_beginning_period: z
    .number()
    .nullable()
    .meta({ description: 'Balance for the committee at the start of the two-year period' })
    .exactOptional(),
  cash_on_hand_close_ytd: z.number().nullable().exactOptional(),
  cash_on_hand_end_period: z
    .number()
    .nullable()
    .meta({ description: 'Ending cash balance on the most recent filing' })
    .exactOptional(),
  committee_id: z
    .string()
    .nullable()
    .meta({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    })
    .exactOptional(),
  committee_name: z
    .string()
    .nullable()
    .meta({
      description:
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
    })
    .exactOptional(),
  committee_type: z.string().exactOptional(),
  coordinated_expenditures_by_party_committee_period: z.number().nullable().exactOptional(),
  coordinated_expenditures_by_party_committee_ytd: z.number().nullable().exactOptional(),
  coverage_end_date: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'Ending date of the reporting period' })
    .exactOptional(),
  coverage_start_date: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'Beginning date of the reporting period' })
    .exactOptional(),
  csv_url: z.string().exactOptional(),
  cycle: z
    .int32()
    .nullable()
    .meta({
      description:
        '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
    })
    .exactOptional(),
  debts_owed_by_committee: z
    .number()
    .nullable()
    .meta({ description: 'Debts owed by the committee' })
    .exactOptional(),
  debts_owed_to_committee: z
    .number()
    .nullable()
    .meta({ description: 'Debts owed to the committee' })
    .exactOptional(),
  document_description: z.string().exactOptional(),
  end_image_number: z.string().exactOptional(),
  exempt_legal_accounting_disbursement_period: z.number().nullable().exactOptional(),
  exempt_legal_accounting_disbursement_ytd: z.number().nullable().exactOptional(),
  expenditure_subject_to_limits: z.number().nullable().exactOptional(),
  fec_file_id: z.string().exactOptional(),
  fec_url: z.string().exactOptional(),
  fed_candidate_committee_contribution_refunds_ytd: z.number().nullable().exactOptional(),
  fed_candidate_committee_contributions_period: z.number().nullable().exactOptional(),
  fed_candidate_committee_contributions_ytd: z.number().nullable().exactOptional(),
  fed_candidate_contribution_refunds_period: z.number().nullable().exactOptional(),
  federal_funds_period: z.number().nullable().exactOptional(),
  federal_funds_ytd: z.number().nullable().exactOptional(),
  file_number: z.int32().nullable().exactOptional(),
  fundraising_disbursements_period: z.number().nullable().exactOptional(),
  fundraising_disbursements_ytd: z.number().nullable().exactOptional(),
  gross_receipt_authorized_committee_general: z.number().nullable().exactOptional(),
  gross_receipt_authorized_committee_primary: z.number().nullable().exactOptional(),
  gross_receipt_minus_personal_contribution_general: z.number().nullable().exactOptional(),
  gross_receipt_minus_personal_contributions_primary: z.number().nullable().exactOptional(),
  html_url: z
    .string()
    .nullable()
    .meta({ description: '\nHTML link to the filing.\n' })
    .exactOptional(),
  independent_contributions_period: z.number().nullable().exactOptional(),
  independent_expenditures_period: z.number().nullable().exactOptional(),
  independent_expenditures_ytd: z.number().nullable().exactOptional(),
  individual_itemized_contributions_period: z
    .number()
    .nullable()
    .meta({
      description:
        'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less. total for the reporting period',
    })
    .exactOptional(),
  individual_itemized_contributions_ytd: z
    .number()
    .nullable()
    .meta({
      description:
        'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less. total for the year to date',
    })
    .exactOptional(),
  individual_unitemized_contributions_period: z
    .number()
    .nullable()
    .meta({
      description:
        'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total. total for the reporting period',
    })
    .exactOptional(),
  individual_unitemized_contributions_ytd: z
    .number()
    .nullable()
    .meta({
      description:
        'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total. total for the year to date',
    })
    .exactOptional(),
  is_amended: z
    .boolean()
    .nullable()
    .meta({
      description:
        '\nFalse indicates that a report is the most recent. True indicates that the report has been superseded by an amendment.\n',
    })
    .exactOptional(),
  items_on_hand_liquidated: z.number().nullable().exactOptional(),
  loan_repayments_candidate_loans_period: z.number().nullable().exactOptional(),
  loan_repayments_candidate_loans_ytd: z.number().nullable().exactOptional(),
  loan_repayments_made_period: z.number().nullable().exactOptional(),
  loan_repayments_made_ytd: z.number().nullable().exactOptional(),
  loan_repayments_other_loans_period: z.number().nullable().exactOptional(),
  loan_repayments_other_loans_ytd: z.number().nullable().exactOptional(),
  loan_repayments_received_period: z.number().nullable().exactOptional(),
  loan_repayments_received_ytd: z.number().nullable().exactOptional(),
  loans_made_by_candidate_period: z.number().nullable().exactOptional(),
  loans_made_by_candidate_ytd: z.number().nullable().exactOptional(),
  loans_made_period: z.number().nullable().exactOptional(),
  loans_made_ytd: z.number().nullable().exactOptional(),
  loans_received_from_candidate_period: z.number().nullable().exactOptional(),
  loans_received_from_candidate_ytd: z.number().nullable().exactOptional(),
  means_filed: z
    .string()
    .nullable()
    .meta({ description: 'The method used to file with the FEC, either electronic or on paper.' })
    .exactOptional(),
  most_recent: z
    .boolean()
    .nullable()
    .meta({ description: '\nReport is either new or is the most-recently filed amendment\n' })
    .exactOptional(),
  most_recent_file_number: z.number().nullable().exactOptional(),
  net_contributions_cycle_to_date: z.number().nullable().exactOptional(),
  net_contributions_period: z.number().nullable().exactOptional(),
  net_contributions_ytd: z.number().nullable().exactOptional(),
  net_operating_expenditures_cycle_to_date: z.number().nullable().exactOptional(),
  net_operating_expenditures_period: z.number().nullable().exactOptional(),
  net_operating_expenditures_ytd: z.number().nullable().exactOptional(),
  non_allocated_fed_election_activity_period: z.number().nullable().exactOptional(),
  non_allocated_fed_election_activity_ytd: z.number().nullable().exactOptional(),
  nonfed_share_allocated_disbursements_period: z.number().nullable().exactOptional(),
  offsets_to_fundraising_expenditures_period: z.number().nullable().exactOptional(),
  offsets_to_fundraising_expenditures_ytd: z.number().nullable().exactOptional(),
  offsets_to_legal_accounting_period: z.number().nullable().exactOptional(),
  offsets_to_legal_accounting_ytd: z.number().nullable().exactOptional(),
  offsets_to_operating_expenditures_period: z
    .number()
    .nullable()
    .meta({ description: 'Offsets to operating expenditures total for the reporting period' })
    .exactOptional(),
  offsets_to_operating_expenditures_ytd: z
    .number()
    .nullable()
    .meta({ description: 'Offsets to operating expenditures total for the year to date' })
    .exactOptional(),
  operating_expenditures_period: z.number().nullable().exactOptional(),
  operating_expenditures_ytd: z.number().nullable().exactOptional(),
  other_disbursements_period: z
    .number()
    .nullable()
    .meta({ description: 'Other disbursements total for the reporting period' })
    .exactOptional(),
  other_disbursements_ytd: z
    .number()
    .nullable()
    .meta({ description: 'Other disbursements total for the year to date' })
    .exactOptional(),
  other_fed_operating_expenditures_period: z.number().nullable().exactOptional(),
  other_fed_operating_expenditures_ytd: z.number().nullable().exactOptional(),
  other_fed_receipts_period: z.number().nullable().exactOptional(),
  other_fed_receipts_ytd: z.number().nullable().exactOptional(),
  other_loans_received_period: z.number().nullable().exactOptional(),
  other_loans_received_ytd: z.number().nullable().exactOptional(),
  other_political_committee_contributions_period: z
    .number()
    .nullable()
    .meta({ description: 'Other committees contributions total for the reporting period' })
    .exactOptional(),
  other_political_committee_contributions_ytd: z
    .number()
    .nullable()
    .meta({ description: 'Other committees contributions total for the year to date' })
    .exactOptional(),
  other_receipts_period: z.number().nullable().exactOptional(),
  other_receipts_ytd: z.number().nullable().exactOptional(),
  pdf_url: z.string().exactOptional(),
  political_party_committee_contributions_period: z
    .number()
    .nullable()
    .meta({ description: 'Party committees contributions total for the reporting period' })
    .exactOptional(),
  political_party_committee_contributions_ytd: z
    .number()
    .nullable()
    .meta({ description: 'Party committees contributions total for the year to date' })
    .exactOptional(),
  previous_file_number: z.number().nullable().exactOptional(),
  receipt_date: z.iso
    .date()
    .nullable()
    .meta({ description: 'Date the FEC received the electronic or paper record' })
    .exactOptional(),
  refunded_individual_contributions_period: z
    .number()
    .nullable()
    .meta({ description: 'Individual refunds total for the reporting period' })
    .exactOptional(),
  refunded_individual_contributions_ytd: z
    .number()
    .nullable()
    .meta({ description: 'Individual refunds total for the year to date' })
    .exactOptional(),
  refunded_other_political_committee_contributions_period: z
    .number()
    .nullable()
    .meta({ description: 'Other committee refunds total for the reporting period' })
    .exactOptional(),
  refunded_other_political_committee_contributions_ytd: z
    .number()
    .nullable()
    .meta({ description: 'Other committee refunds total for the year to date' })
    .exactOptional(),
  refunded_political_party_committee_contributions_period: z
    .number()
    .nullable()
    .meta({ description: 'Political party refunds total for the reporting period' })
    .exactOptional(),
  refunded_political_party_committee_contributions_ytd: z
    .number()
    .nullable()
    .meta({ description: 'Political party refunds total for the year to date' })
    .exactOptional(),
  refunds_total_contributions_col_total_ytd: z.number().nullable().exactOptional(),
  repayments_loans_made_by_candidate_period: z.number().nullable().exactOptional(),
  repayments_loans_made_candidate_ytd: z.number().nullable().exactOptional(),
  repayments_other_loans_period: z.number().nullable().exactOptional(),
  repayments_other_loans_ytd: z.number().nullable().exactOptional(),
  report_form: z.string().exactOptional(),
  report_type: z
    .string()
    .nullable()
    .meta({
      description:
        'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
    })
    .exactOptional(),
  report_type_full: z
    .string()
    .nullable()
    .meta({
      description:
        'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
    })
    .exactOptional(),
  report_year: z
    .int32()
    .nullable()
    .meta({
      description:
        '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
    })
    .exactOptional(),
  shared_fed_activity_nonfed_ytd: z.number().nullable().exactOptional(),
  shared_fed_activity_period: z.number().nullable().exactOptional(),
  shared_fed_activity_ytd: z.number().nullable().exactOptional(),
  shared_fed_operating_expenditures_period: z.number().nullable().exactOptional(),
  shared_fed_operating_expenditures_ytd: z.number().nullable().exactOptional(),
  shared_nonfed_operating_expenditures_period: z.number().nullable().exactOptional(),
  shared_nonfed_operating_expenditures_ytd: z.number().nullable().exactOptional(),
  subtotal_period: z.number().nullable().exactOptional(),
  subtotal_summary_page_period: z.number().nullable().exactOptional(),
  subtotal_summary_period: z.number().nullable().exactOptional(),
  subtotal_summary_ytd: z.number().nullable().exactOptional(),
  total_contribution_refunds_col_total_period: z.number().nullable().exactOptional(),
  total_contribution_refunds_period: z
    .number()
    .nullable()
    .meta({ description: 'Total contribution refunds total for the reporting period' })
    .exactOptional(),
  total_contribution_refunds_ytd: z
    .number()
    .nullable()
    .meta({ description: 'Total contribution refunds total for the year to date' })
    .exactOptional(),
  total_contributions_column_total_period: z.number().nullable().exactOptional(),
  total_contributions_period: z
    .number()
    .nullable()
    .meta({ description: 'Contribution total for the reporting period' })
    .exactOptional(),
  total_contributions_ytd: z
    .number()
    .nullable()
    .meta({ description: 'Contribution total for the year to date' })
    .exactOptional(),
  total_disbursements_period: z
    .number()
    .nullable()
    .meta({ description: 'Disbursements total for the reporting period' })
    .exactOptional(),
  total_disbursements_ytd: z
    .number()
    .nullable()
    .meta({ description: 'Disbursements total for the year to date' })
    .exactOptional(),
  total_fed_disbursements_period: z.number().nullable().exactOptional(),
  total_fed_disbursements_ytd: z.number().nullable().exactOptional(),
  total_fed_election_activity_period: z.number().nullable().exactOptional(),
  total_fed_election_activity_ytd: z.number().nullable().exactOptional(),
  total_fed_operating_expenditures_period: z.number().nullable().exactOptional(),
  total_fed_operating_expenditures_ytd: z.number().nullable().exactOptional(),
  total_fed_receipts_period: z.number().nullable().exactOptional(),
  total_fed_receipts_ytd: z.number().nullable().exactOptional(),
  total_individual_contributions_period: z
    .number()
    .nullable()
    .meta({ description: 'Individual contributions total for the reporting period' })
    .exactOptional(),
  total_individual_contributions_ytd: z
    .number()
    .nullable()
    .meta({ description: 'Individual contributions total for the year to date' })
    .exactOptional(),
  total_loan_repayments_made_period: z.number().nullable().exactOptional(),
  total_loan_repayments_made_ytd: z.number().nullable().exactOptional(),
  total_loans_received_period: z.number().nullable().exactOptional(),
  total_loans_received_ytd: z.number().nullable().exactOptional(),
  total_nonfed_transfers_period: z.number().nullable().exactOptional(),
  total_nonfed_transfers_ytd: z.number().nullable().exactOptional(),
  total_offsets_to_operating_expenditures_period: z.number().nullable().exactOptional(),
  total_offsets_to_operating_expenditures_ytd: z.number().nullable().exactOptional(),
  total_operating_expenditures_period: z.number().nullable().exactOptional(),
  total_operating_expenditures_ytd: z.number().nullable().exactOptional(),
  total_period: z.number().nullable().exactOptional(),
  total_receipts_period: z
    .number()
    .nullable()
    .meta({
      description:
        'Anything of value (money, goods, services or property) received by a political committee total for the reporting period',
    })
    .exactOptional(),
  total_receipts_ytd: z
    .number()
    .nullable()
    .meta({
      description:
        'Anything of value (money, goods, services or property) received by a political committee total for the year to date',
    })
    .exactOptional(),
  total_ytd: z.number().nullable().exactOptional(),
  transfers_from_affiliated_committee_period: z.number().nullable().exactOptional(),
  transfers_from_affiliated_committee_ytd: z.number().nullable().exactOptional(),
  transfers_from_affiliated_party_period: z.number().nullable().exactOptional(),
  transfers_from_affiliated_party_ytd: z.number().nullable().exactOptional(),
  transfers_from_nonfed_account_period: z.number().nullable().exactOptional(),
  transfers_from_nonfed_account_ytd: z.number().nullable().exactOptional(),
  transfers_from_nonfed_levin_period: z.number().nullable().exactOptional(),
  transfers_from_nonfed_levin_ytd: z.number().nullable().exactOptional(),
  transfers_from_other_authorized_committee_period: z.number().nullable().exactOptional(),
  transfers_from_other_authorized_committee_ytd: z.number().nullable().exactOptional(),
  transfers_to_affiliated_committee_period: z.number().nullable().exactOptional(),
  transfers_to_affilitated_committees_ytd: z.number().nullable().exactOptional(),
  transfers_to_other_authorized_committee_period: z.number().nullable().exactOptional(),
  transfers_to_other_authorized_committee_ytd: z.number().nullable().exactOptional(),
})

export type CommitteeReports = z.infer<typeof CommitteeReportsSchema>

export const CommitteeReportsHouseSenateSchema = z.object({
  aggregate_amount_personal_contributions_general: z.number().nullable().exactOptional(),
  aggregate_contributions_personal_funds_primary: z.number().nullable().exactOptional(),
  all_other_loans_period: z.number().nullable().exactOptional(),
  all_other_loans_ytd: z.number().nullable().exactOptional(),
  amendment_chain: z
    .array(z.number())
    .nullable()
    .meta({
      description:
        '\nThe first value in the chain is the original filing.  The ordering in the chain reflects the order the\namendments were filed up to the amendment being inspected.\n',
    })
    .exactOptional(),
  amendment_indicator: z.string().nullable().exactOptional(),
  amendment_indicator_full: z.string().nullable().exactOptional(),
  beginning_image_number: z.string().exactOptional(),
  candidate_contribution_period: z.number().nullable().exactOptional(),
  candidate_contribution_ytd: z.number().nullable().exactOptional(),
  cash_on_hand_beginning_period: z
    .number()
    .nullable()
    .meta({ description: 'Balance for the committee at the start of the two-year period' })
    .exactOptional(),
  cash_on_hand_end_period: z
    .number()
    .nullable()
    .meta({ description: 'Ending cash balance on the most recent filing' })
    .exactOptional(),
  committee_id: z
    .string()
    .nullable()
    .meta({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    })
    .exactOptional(),
  committee_name: z
    .string()
    .nullable()
    .meta({
      description:
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
    })
    .exactOptional(),
  committee_type: z.string().exactOptional(),
  coverage_end_date: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'Ending date of the reporting period' })
    .exactOptional(),
  coverage_start_date: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'Beginning date of the reporting period' })
    .exactOptional(),
  csv_url: z.string().exactOptional(),
  cycle: z
    .int32()
    .nullable()
    .meta({
      description:
        '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
    })
    .exactOptional(),
  debts_owed_by_committee: z
    .number()
    .nullable()
    .meta({ description: 'Debts owed by the committee' })
    .exactOptional(),
  debts_owed_to_committee: z
    .number()
    .nullable()
    .meta({ description: 'Debts owed to the committee' })
    .exactOptional(),
  document_description: z.string().exactOptional(),
  end_image_number: z.string().exactOptional(),
  fec_file_id: z.string().exactOptional(),
  fec_url: z.string().exactOptional(),
  file_number: z.int32().nullable().exactOptional(),
  gross_receipt_authorized_committee_general: z.number().nullable().exactOptional(),
  gross_receipt_authorized_committee_primary: z.number().nullable().exactOptional(),
  gross_receipt_minus_personal_contribution_general: z.number().nullable().exactOptional(),
  gross_receipt_minus_personal_contributions_primary: z.number().nullable().exactOptional(),
  html_url: z
    .string()
    .nullable()
    .meta({ description: '\nHTML link to the filing.\n' })
    .exactOptional(),
  individual_itemized_contributions_period: z
    .number()
    .nullable()
    .meta({
      description:
        'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less. total for the reporting period',
    })
    .exactOptional(),
  individual_itemized_contributions_ytd: z
    .number()
    .nullable()
    .meta({
      description:
        'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less. total for the year to date',
    })
    .exactOptional(),
  individual_unitemized_contributions_period: z
    .number()
    .nullable()
    .meta({
      description:
        'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total. total for the reporting period',
    })
    .exactOptional(),
  individual_unitemized_contributions_ytd: z
    .number()
    .nullable()
    .meta({
      description:
        'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total. total for the year to date',
    })
    .exactOptional(),
  is_amended: z
    .boolean()
    .nullable()
    .meta({
      description:
        '\nFalse indicates that a report is the most recent. True indicates that the report has been superseded by an amendment.\n',
    })
    .exactOptional(),
  loan_repayments_candidate_loans_period: z.number().nullable().exactOptional(),
  loan_repayments_candidate_loans_ytd: z.number().nullable().exactOptional(),
  loan_repayments_other_loans_period: z.number().nullable().exactOptional(),
  loan_repayments_other_loans_ytd: z.number().nullable().exactOptional(),
  loans_made_by_candidate_period: z.number().nullable().exactOptional(),
  loans_made_by_candidate_ytd: z.number().nullable().exactOptional(),
  means_filed: z
    .string()
    .nullable()
    .meta({ description: 'The method used to file with the FEC, either electronic or on paper.' })
    .exactOptional(),
  most_recent: z
    .boolean()
    .nullable()
    .meta({ description: '\nReport is either new or is the most-recently filed amendment\n' })
    .exactOptional(),
  most_recent_file_number: z.number().nullable().exactOptional(),
  net_contributions_period: z.number().nullable().exactOptional(),
  net_contributions_ytd: z.number().nullable().exactOptional(),
  net_operating_expenditures_period: z.number().nullable().exactOptional(),
  net_operating_expenditures_ytd: z.number().nullable().exactOptional(),
  offsets_to_operating_expenditures_period: z
    .number()
    .nullable()
    .meta({ description: 'Offsets to operating expenditures total for the reporting period' })
    .exactOptional(),
  offsets_to_operating_expenditures_ytd: z
    .number()
    .nullable()
    .meta({ description: 'Offsets to operating expenditures total for the year to date' })
    .exactOptional(),
  operating_expenditures_period: z.number().nullable().exactOptional(),
  operating_expenditures_ytd: z.number().nullable().exactOptional(),
  other_disbursements_period: z
    .number()
    .nullable()
    .meta({ description: 'Other disbursements total for the reporting period' })
    .exactOptional(),
  other_disbursements_ytd: z
    .number()
    .nullable()
    .meta({ description: 'Other disbursements total for the year to date' })
    .exactOptional(),
  other_political_committee_contributions_period: z
    .number()
    .nullable()
    .meta({ description: 'Other committees contributions total for the reporting period' })
    .exactOptional(),
  other_political_committee_contributions_ytd: z
    .number()
    .nullable()
    .meta({ description: 'Other committees contributions total for the year to date' })
    .exactOptional(),
  other_receipts_period: z.number().nullable().exactOptional(),
  other_receipts_ytd: z.number().nullable().exactOptional(),
  pdf_url: z.string().exactOptional(),
  political_party_committee_contributions_period: z
    .number()
    .nullable()
    .meta({ description: 'Party committees contributions total for the reporting period' })
    .exactOptional(),
  political_party_committee_contributions_ytd: z
    .number()
    .nullable()
    .meta({ description: 'Party committees contributions total for the year to date' })
    .exactOptional(),
  previous_file_number: z.number().nullable().exactOptional(),
  receipt_date: z.iso
    .date()
    .nullable()
    .meta({ description: 'Date the FEC received the electronic or paper record' })
    .exactOptional(),
  refunded_individual_contributions_period: z
    .number()
    .nullable()
    .meta({ description: 'Individual refunds total for the reporting period' })
    .exactOptional(),
  refunded_individual_contributions_ytd: z
    .number()
    .nullable()
    .meta({ description: 'Individual refunds total for the year to date' })
    .exactOptional(),
  refunded_other_political_committee_contributions_period: z
    .number()
    .nullable()
    .meta({ description: 'Other committee refunds total for the reporting period' })
    .exactOptional(),
  refunded_other_political_committee_contributions_ytd: z
    .number()
    .nullable()
    .meta({ description: 'Other committee refunds total for the year to date' })
    .exactOptional(),
  refunded_political_party_committee_contributions_period: z
    .number()
    .nullable()
    .meta({ description: 'Political party refunds total for the reporting period' })
    .exactOptional(),
  refunded_political_party_committee_contributions_ytd: z
    .number()
    .nullable()
    .meta({ description: 'Political party refunds total for the year to date' })
    .exactOptional(),
  refunds_total_contributions_col_total_ytd: z.number().nullable().exactOptional(),
  report_form: z.string().exactOptional(),
  report_type: z
    .string()
    .nullable()
    .meta({
      description:
        'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
    })
    .exactOptional(),
  report_type_full: z
    .string()
    .nullable()
    .meta({
      description:
        'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
    })
    .exactOptional(),
  report_year: z
    .int32()
    .nullable()
    .meta({
      description:
        '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
    })
    .exactOptional(),
  subtotal_period: z.number().nullable().exactOptional(),
  total_contribution_refunds_col_total_period: z.number().nullable().exactOptional(),
  total_contribution_refunds_period: z
    .number()
    .nullable()
    .meta({ description: 'Total contribution refunds total for the reporting period' })
    .exactOptional(),
  total_contribution_refunds_ytd: z
    .number()
    .nullable()
    .meta({ description: 'Total contribution refunds total for the year to date' })
    .exactOptional(),
  total_contributions_column_total_period: z.number().nullable().exactOptional(),
  total_contributions_period: z
    .number()
    .nullable()
    .meta({ description: 'Contribution total for the reporting period' })
    .exactOptional(),
  total_contributions_ytd: z
    .number()
    .nullable()
    .meta({ description: 'Contribution total for the year to date' })
    .exactOptional(),
  total_disbursements_period: z
    .number()
    .nullable()
    .meta({ description: 'Disbursements total for the reporting period' })
    .exactOptional(),
  total_disbursements_ytd: z
    .number()
    .nullable()
    .meta({ description: 'Disbursements total for the year to date' })
    .exactOptional(),
  total_individual_contributions_period: z
    .number()
    .nullable()
    .meta({ description: 'Individual contributions total for the reporting period' })
    .exactOptional(),
  total_individual_contributions_ytd: z
    .number()
    .nullable()
    .meta({ description: 'Individual contributions total for the year to date' })
    .exactOptional(),
  total_loan_repayments_made_period: z.number().nullable().exactOptional(),
  total_loan_repayments_made_ytd: z.number().nullable().exactOptional(),
  total_loans_received_period: z.number().nullable().exactOptional(),
  total_loans_received_ytd: z.number().nullable().exactOptional(),
  total_offsets_to_operating_expenditures_period: z.number().nullable().exactOptional(),
  total_offsets_to_operating_expenditures_ytd: z.number().nullable().exactOptional(),
  total_operating_expenditures_period: z.number().nullable().exactOptional(),
  total_operating_expenditures_ytd: z.number().nullable().exactOptional(),
  total_receipts_period: z
    .number()
    .nullable()
    .meta({
      description:
        'Anything of value (money, goods, services or property) received by a political committee total for the reporting period',
    })
    .exactOptional(),
  total_receipts_ytd: z
    .number()
    .nullable()
    .meta({
      description:
        'Anything of value (money, goods, services or property) received by a political committee total for the year to date',
    })
    .exactOptional(),
  transfers_from_other_authorized_committee_period: z.number().nullable().exactOptional(),
  transfers_from_other_authorized_committee_ytd: z.number().nullable().exactOptional(),
  transfers_to_other_authorized_committee_period: z.number().nullable().exactOptional(),
  transfers_to_other_authorized_committee_ytd: z.number().nullable().exactOptional(),
})

export type CommitteeReportsHouseSenate = z.infer<typeof CommitteeReportsHouseSenateSchema>

export const CommitteeReportsHouseSenatePageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(CommitteeReportsHouseSenateSchema).exactOptional(),
})

export type CommitteeReportsHouseSenatePage = z.infer<typeof CommitteeReportsHouseSenatePageSchema>

export const CommitteeReportsIEOnlySchema = z.object({
  beginning_image_number: z.string().exactOptional(),
  committee_id: z.string().nullable().exactOptional(),
  committee_name: z.string().nullable().exactOptional(),
  committee_type: z.string().exactOptional(),
  coverage_end_date: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  coverage_start_date: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  csv_url: z.string().exactOptional(),
  cycle: z.int32().nullable().exactOptional(),
  document_description: z.string().exactOptional(),
  end_image_number: z.string().exactOptional(),
  fec_file_id: z.string().exactOptional(),
  fec_url: z.string().exactOptional(),
  independent_contributions_period: z.number().nullable().exactOptional(),
  independent_expenditures_period: z.number().nullable().exactOptional(),
  is_amended: z
    .boolean()
    .nullable()
    .meta({
      description:
        '\nFalse indicates that a report is the most recent. True indicates that the report has been superseded by an amendment.\n',
    })
    .exactOptional(),
  means_filed: z
    .string()
    .nullable()
    .meta({ description: 'The method used to file with the FEC, either electronic or on paper.' })
    .exactOptional(),
  pdf_url: z.string().exactOptional(),
  receipt_date: z.iso
    .date()
    .nullable()
    .meta({ description: 'Date the FEC received the electronic or paper record' })
    .exactOptional(),
  report_form: z.string().exactOptional(),
  report_type: z.string().nullable().exactOptional(),
  report_type_full: z.string().nullable().exactOptional(),
  report_year: z.int32().nullable().exactOptional(),
})

export type CommitteeReportsIEOnly = z.infer<typeof CommitteeReportsIEOnlySchema>

export const CommitteeReportsIEOnlyPageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(CommitteeReportsIEOnlySchema).exactOptional(),
})

export type CommitteeReportsIEOnlyPage = z.infer<typeof CommitteeReportsIEOnlyPageSchema>

export const CommitteeReportsPacPartySchema = z.object({
  all_loans_received_period: z.number().nullable().exactOptional(),
  all_loans_received_ytd: z.number().nullable().exactOptional(),
  allocated_federal_election_levin_share_period: z.number().nullable().exactOptional(),
  amendment_chain: z
    .array(z.number())
    .nullable()
    .meta({
      description:
        '\nThe first value in the chain is the original filing.  The ordering in the chain reflects the order the\namendments were filed up to the amendment being inspected.\n',
    })
    .exactOptional(),
  amendment_indicator: z.string().nullable().exactOptional(),
  amendment_indicator_full: z.string().nullable().exactOptional(),
  beginning_image_number: z.string().exactOptional(),
  calendar_ytd: z.int32().nullable().exactOptional(),
  cash_on_hand_beginning_calendar_ytd: z.number().nullable().exactOptional(),
  cash_on_hand_beginning_period: z
    .number()
    .nullable()
    .meta({ description: 'Balance for the committee at the start of the two-year period' })
    .exactOptional(),
  cash_on_hand_close_ytd: z.number().nullable().exactOptional(),
  cash_on_hand_end_period: z
    .number()
    .nullable()
    .meta({ description: 'Ending cash balance on the most recent filing' })
    .exactOptional(),
  committee_id: z
    .string()
    .nullable()
    .meta({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    })
    .exactOptional(),
  committee_name: z
    .string()
    .nullable()
    .meta({
      description:
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
    })
    .exactOptional(),
  committee_type: z.string().exactOptional(),
  coordinated_expenditures_by_party_committee_period: z.number().nullable().exactOptional(),
  coordinated_expenditures_by_party_committee_ytd: z.number().nullable().exactOptional(),
  coverage_end_date: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'Ending date of the reporting period' })
    .exactOptional(),
  coverage_start_date: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'Beginning date of the reporting period' })
    .exactOptional(),
  csv_url: z.string().exactOptional(),
  cycle: z
    .int32()
    .nullable()
    .meta({
      description:
        '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
    })
    .exactOptional(),
  debts_owed_by_committee: z
    .number()
    .nullable()
    .meta({ description: 'Debts owed by the committee' })
    .exactOptional(),
  debts_owed_to_committee: z
    .number()
    .nullable()
    .meta({ description: 'Debts owed to the committee' })
    .exactOptional(),
  document_description: z.string().exactOptional(),
  end_image_number: z.string().exactOptional(),
  fec_file_id: z.string().exactOptional(),
  fec_url: z.string().exactOptional(),
  fed_candidate_committee_contribution_refunds_ytd: z.number().nullable().exactOptional(),
  fed_candidate_committee_contributions_period: z.number().nullable().exactOptional(),
  fed_candidate_committee_contributions_ytd: z.number().nullable().exactOptional(),
  fed_candidate_contribution_refunds_period: z.number().nullable().exactOptional(),
  file_number: z.int32().nullable().exactOptional(),
  html_url: z
    .string()
    .nullable()
    .meta({ description: '\nHTML link to the filing.\n' })
    .exactOptional(),
  independent_expenditures_period: z.number().nullable().exactOptional(),
  independent_expenditures_ytd: z.number().nullable().exactOptional(),
  individual_itemized_contributions_period: z
    .number()
    .nullable()
    .meta({
      description:
        'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less. total for the reporting period',
    })
    .exactOptional(),
  individual_itemized_contributions_ytd: z
    .number()
    .nullable()
    .meta({
      description:
        'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less. total for the year to date',
    })
    .exactOptional(),
  individual_unitemized_contributions_period: z
    .number()
    .nullable()
    .meta({
      description:
        'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total. total for the reporting period',
    })
    .exactOptional(),
  individual_unitemized_contributions_ytd: z
    .number()
    .nullable()
    .meta({
      description:
        'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total. total for the year to date',
    })
    .exactOptional(),
  is_amended: z
    .boolean()
    .nullable()
    .meta({
      description:
        '\nFalse indicates that a report is the most recent. True indicates that the report has been superseded by an amendment.\n',
    })
    .exactOptional(),
  loan_repayments_made_period: z.number().nullable().exactOptional(),
  loan_repayments_made_ytd: z.number().nullable().exactOptional(),
  loan_repayments_received_period: z.number().nullable().exactOptional(),
  loan_repayments_received_ytd: z.number().nullable().exactOptional(),
  loans_made_period: z.number().nullable().exactOptional(),
  loans_made_ytd: z.number().nullable().exactOptional(),
  means_filed: z
    .string()
    .nullable()
    .meta({ description: 'The method used to file with the FEC, either electronic or on paper.' })
    .exactOptional(),
  most_recent: z
    .boolean()
    .nullable()
    .meta({ description: '\nReport is either new or is the most-recently filed amendment\n' })
    .exactOptional(),
  most_recent_file_number: z.number().nullable().exactOptional(),
  net_contributions_period: z.number().nullable().exactOptional(),
  net_contributions_ytd: z.number().nullable().exactOptional(),
  net_operating_expenditures_period: z.number().nullable().exactOptional(),
  net_operating_expenditures_ytd: z.number().nullable().exactOptional(),
  non_allocated_fed_election_activity_period: z.number().nullable().exactOptional(),
  non_allocated_fed_election_activity_ytd: z.number().nullable().exactOptional(),
  nonfed_share_allocated_disbursements_period: z.number().nullable().exactOptional(),
  offsets_to_operating_expenditures_period: z
    .number()
    .nullable()
    .meta({ description: 'Offsets to operating expenditures total for the reporting period' })
    .exactOptional(),
  offsets_to_operating_expenditures_ytd: z
    .number()
    .nullable()
    .meta({ description: 'Offsets to operating expenditures total for the year to date' })
    .exactOptional(),
  other_disbursements_period: z
    .number()
    .nullable()
    .meta({ description: 'Other disbursements total for the reporting period' })
    .exactOptional(),
  other_disbursements_ytd: z
    .number()
    .nullable()
    .meta({ description: 'Other disbursements total for the year to date' })
    .exactOptional(),
  other_fed_operating_expenditures_period: z.number().nullable().exactOptional(),
  other_fed_operating_expenditures_ytd: z.number().nullable().exactOptional(),
  other_fed_receipts_period: z.number().nullable().exactOptional(),
  other_fed_receipts_ytd: z.number().nullable().exactOptional(),
  other_political_committee_contributions_period: z
    .number()
    .nullable()
    .meta({ description: 'Other committees contributions total for the reporting period' })
    .exactOptional(),
  other_political_committee_contributions_ytd: z
    .number()
    .nullable()
    .meta({ description: 'Other committees contributions total for the year to date' })
    .exactOptional(),
  pdf_url: z.string().exactOptional(),
  political_party_committee_contributions_period: z
    .number()
    .nullable()
    .meta({ description: 'Party committees contributions total for the reporting period' })
    .exactOptional(),
  political_party_committee_contributions_ytd: z
    .number()
    .nullable()
    .meta({ description: 'Party committees contributions total for the year to date' })
    .exactOptional(),
  previous_file_number: z.number().nullable().exactOptional(),
  receipt_date: z.iso
    .date()
    .nullable()
    .meta({ description: 'Date the FEC received the electronic or paper record' })
    .exactOptional(),
  refunded_individual_contributions_period: z
    .number()
    .nullable()
    .meta({ description: 'Individual refunds total for the reporting period' })
    .exactOptional(),
  refunded_individual_contributions_ytd: z
    .number()
    .nullable()
    .meta({ description: 'Individual refunds total for the year to date' })
    .exactOptional(),
  refunded_other_political_committee_contributions_period: z
    .number()
    .nullable()
    .meta({ description: 'Other committee refunds total for the reporting period' })
    .exactOptional(),
  refunded_other_political_committee_contributions_ytd: z
    .number()
    .nullable()
    .meta({ description: 'Other committee refunds total for the year to date' })
    .exactOptional(),
  refunded_political_party_committee_contributions_period: z
    .number()
    .nullable()
    .meta({ description: 'Political party refunds total for the reporting period' })
    .exactOptional(),
  refunded_political_party_committee_contributions_ytd: z
    .number()
    .nullable()
    .meta({ description: 'Political party refunds total for the year to date' })
    .exactOptional(),
  report_form: z.string().exactOptional(),
  report_type: z
    .string()
    .nullable()
    .meta({
      description:
        'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
    })
    .exactOptional(),
  report_type_full: z
    .string()
    .nullable()
    .meta({
      description:
        'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
    })
    .exactOptional(),
  report_year: z
    .int32()
    .nullable()
    .meta({
      description:
        '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
    })
    .exactOptional(),
  shared_fed_activity_nonfed_ytd: z.number().nullable().exactOptional(),
  shared_fed_activity_period: z.number().nullable().exactOptional(),
  shared_fed_activity_ytd: z.number().nullable().exactOptional(),
  shared_fed_operating_expenditures_period: z.number().nullable().exactOptional(),
  shared_fed_operating_expenditures_ytd: z.number().nullable().exactOptional(),
  shared_nonfed_operating_expenditures_period: z.number().nullable().exactOptional(),
  shared_nonfed_operating_expenditures_ytd: z.number().nullable().exactOptional(),
  subtotal_summary_page_period: z.number().nullable().exactOptional(),
  subtotal_summary_ytd: z.number().nullable().exactOptional(),
  total_contribution_refunds_period: z
    .number()
    .nullable()
    .meta({ description: 'Total contribution refunds total for the reporting period' })
    .exactOptional(),
  total_contribution_refunds_ytd: z
    .number()
    .nullable()
    .meta({ description: 'Total contribution refunds total for the year to date' })
    .exactOptional(),
  total_contributions_period: z
    .number()
    .nullable()
    .meta({ description: 'Contribution total for the reporting period' })
    .exactOptional(),
  total_contributions_ytd: z
    .number()
    .nullable()
    .meta({ description: 'Contribution total for the year to date' })
    .exactOptional(),
  total_disbursements_period: z
    .number()
    .nullable()
    .meta({ description: 'Disbursements total for the reporting period' })
    .exactOptional(),
  total_disbursements_ytd: z
    .number()
    .nullable()
    .meta({ description: 'Disbursements total for the year to date' })
    .exactOptional(),
  total_fed_disbursements_period: z.number().nullable().exactOptional(),
  total_fed_disbursements_ytd: z.number().nullable().exactOptional(),
  total_fed_election_activity_period: z.number().nullable().exactOptional(),
  total_fed_election_activity_ytd: z.number().nullable().exactOptional(),
  total_fed_operating_expenditures_period: z.number().nullable().exactOptional(),
  total_fed_operating_expenditures_ytd: z.number().nullable().exactOptional(),
  total_fed_receipts_period: z.number().nullable().exactOptional(),
  total_fed_receipts_ytd: z.number().nullable().exactOptional(),
  total_individual_contributions_period: z
    .number()
    .nullable()
    .meta({ description: 'Individual contributions total for the reporting period' })
    .exactOptional(),
  total_individual_contributions_ytd: z
    .number()
    .nullable()
    .meta({ description: 'Individual contributions total for the year to date' })
    .exactOptional(),
  total_nonfed_transfers_period: z.number().nullable().exactOptional(),
  total_nonfed_transfers_ytd: z.number().nullable().exactOptional(),
  total_operating_expenditures_period: z.number().nullable().exactOptional(),
  total_operating_expenditures_ytd: z.number().nullable().exactOptional(),
  total_receipts_period: z
    .number()
    .nullable()
    .meta({
      description:
        'Anything of value (money, goods, services or property) received by a political committee total for the reporting period',
    })
    .exactOptional(),
  total_receipts_ytd: z
    .number()
    .nullable()
    .meta({
      description:
        'Anything of value (money, goods, services or property) received by a political committee total for the year to date',
    })
    .exactOptional(),
  transfers_from_affiliated_party_period: z.number().nullable().exactOptional(),
  transfers_from_affiliated_party_ytd: z.number().nullable().exactOptional(),
  transfers_from_nonfed_account_period: z.number().nullable().exactOptional(),
  transfers_from_nonfed_account_ytd: z.number().nullable().exactOptional(),
  transfers_from_nonfed_levin_period: z.number().nullable().exactOptional(),
  transfers_from_nonfed_levin_ytd: z.number().nullable().exactOptional(),
  transfers_to_affiliated_committee_period: z.number().nullable().exactOptional(),
  transfers_to_affilitated_committees_ytd: z.number().nullable().exactOptional(),
})

export type CommitteeReportsPacParty = z.infer<typeof CommitteeReportsPacPartySchema>

export const CommitteeReportsPacPartyPageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(CommitteeReportsPacPartySchema).exactOptional(),
})

export type CommitteeReportsPacPartyPage = z.infer<typeof CommitteeReportsPacPartyPageSchema>

export const CommitteeReportsPageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(CommitteeReportsSchema).exactOptional(),
})

export type CommitteeReportsPage = z.infer<typeof CommitteeReportsPageSchema>

export const CommitteeReportsPresidentialSchema = z.object({
  amendment_chain: z
    .array(z.number())
    .nullable()
    .meta({
      description:
        '\nThe first value in the chain is the original filing.  The ordering in the chain reflects the order the\namendments were filed up to the amendment being inspected.\n',
    })
    .exactOptional(),
  amendment_indicator: z.string().nullable().exactOptional(),
  amendment_indicator_full: z.string().nullable().exactOptional(),
  beginning_image_number: z.string().exactOptional(),
  candidate_contribution_period: z.number().nullable().exactOptional(),
  candidate_contribution_ytd: z.number().nullable().exactOptional(),
  cash_on_hand_beginning_period: z
    .number()
    .nullable()
    .meta({ description: 'Balance for the committee at the start of the two-year period' })
    .exactOptional(),
  cash_on_hand_end_period: z
    .number()
    .nullable()
    .meta({ description: 'Ending cash balance on the most recent filing' })
    .exactOptional(),
  committee_id: z
    .string()
    .nullable()
    .meta({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    })
    .exactOptional(),
  committee_name: z
    .string()
    .nullable()
    .meta({
      description:
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
    })
    .exactOptional(),
  committee_type: z.string().exactOptional(),
  coverage_end_date: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'Ending date of the reporting period' })
    .exactOptional(),
  coverage_start_date: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'Beginning date of the reporting period' })
    .exactOptional(),
  csv_url: z.string().exactOptional(),
  cycle: z
    .int32()
    .nullable()
    .meta({
      description:
        '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
    })
    .exactOptional(),
  debts_owed_by_committee: z
    .number()
    .nullable()
    .meta({ description: 'Debts owed by the committee' })
    .exactOptional(),
  debts_owed_to_committee: z
    .number()
    .nullable()
    .meta({ description: 'Debts owed to the committee' })
    .exactOptional(),
  document_description: z.string().exactOptional(),
  end_image_number: z.string().exactOptional(),
  exempt_legal_accounting_disbursement_period: z.number().nullable().exactOptional(),
  exempt_legal_accounting_disbursement_ytd: z.number().nullable().exactOptional(),
  expenditure_subject_to_limits: z.number().nullable().exactOptional(),
  fec_file_id: z.string().exactOptional(),
  fec_url: z.string().exactOptional(),
  federal_funds_period: z.number().nullable().exactOptional(),
  federal_funds_ytd: z.number().nullable().exactOptional(),
  file_number: z.int32().nullable().exactOptional(),
  fundraising_disbursements_period: z.number().nullable().exactOptional(),
  fundraising_disbursements_ytd: z.number().nullable().exactOptional(),
  html_url: z
    .string()
    .nullable()
    .meta({ description: '\nHTML link to the filing.\n' })
    .exactOptional(),
  individual_itemized_contributions_period: z
    .number()
    .nullable()
    .meta({
      description:
        'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less. total for the reporting period',
    })
    .exactOptional(),
  individual_itemized_contributions_ytd: z
    .number()
    .nullable()
    .meta({
      description:
        'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less. total for the year to date',
    })
    .exactOptional(),
  individual_unitemized_contributions_period: z
    .number()
    .nullable()
    .meta({
      description:
        'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total. total for the reporting period',
    })
    .exactOptional(),
  individual_unitemized_contributions_ytd: z
    .number()
    .nullable()
    .meta({
      description:
        'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total. total for the year to date',
    })
    .exactOptional(),
  is_amended: z
    .boolean()
    .nullable()
    .meta({
      description:
        '\nFalse indicates that a report is the most recent. True indicates that the report has been superseded by an amendment.\n',
    })
    .exactOptional(),
  items_on_hand_liquidated: z.number().nullable().exactOptional(),
  loans_received_from_candidate_period: z.number().nullable().exactOptional(),
  loans_received_from_candidate_ytd: z.number().nullable().exactOptional(),
  means_filed: z
    .string()
    .nullable()
    .meta({ description: 'The method used to file with the FEC, either electronic or on paper.' })
    .exactOptional(),
  most_recent: z
    .boolean()
    .nullable()
    .meta({ description: '\nReport is either new or is the most-recently filed amendment\n' })
    .exactOptional(),
  most_recent_file_number: z.number().nullable().exactOptional(),
  net_contributions_cycle_to_date: z.number().nullable().exactOptional(),
  net_operating_expenditures_cycle_to_date: z.number().nullable().exactOptional(),
  offsets_to_fundraising_expenditures_period: z.number().nullable().exactOptional(),
  offsets_to_fundraising_expenditures_ytd: z.number().nullable().exactOptional(),
  offsets_to_legal_accounting_period: z.number().nullable().exactOptional(),
  offsets_to_legal_accounting_ytd: z.number().nullable().exactOptional(),
  offsets_to_operating_expenditures_period: z
    .number()
    .nullable()
    .meta({ description: 'Offsets to operating expenditures total for the reporting period' })
    .exactOptional(),
  offsets_to_operating_expenditures_ytd: z
    .number()
    .nullable()
    .meta({ description: 'Offsets to operating expenditures total for the year to date' })
    .exactOptional(),
  operating_expenditures_period: z.number().nullable().exactOptional(),
  operating_expenditures_ytd: z.number().nullable().exactOptional(),
  other_disbursements_period: z
    .number()
    .nullable()
    .meta({ description: 'Other disbursements total for the reporting period' })
    .exactOptional(),
  other_disbursements_ytd: z
    .number()
    .nullable()
    .meta({ description: 'Other disbursements total for the year to date' })
    .exactOptional(),
  other_loans_received_period: z.number().nullable().exactOptional(),
  other_loans_received_ytd: z.number().nullable().exactOptional(),
  other_political_committee_contributions_period: z
    .number()
    .nullable()
    .meta({ description: 'Other committees contributions total for the reporting period' })
    .exactOptional(),
  other_political_committee_contributions_ytd: z
    .number()
    .nullable()
    .meta({ description: 'Other committees contributions total for the year to date' })
    .exactOptional(),
  other_receipts_period: z.number().nullable().exactOptional(),
  other_receipts_ytd: z.number().nullable().exactOptional(),
  pdf_url: z.string().exactOptional(),
  political_party_committee_contributions_period: z
    .number()
    .nullable()
    .meta({ description: 'Party committees contributions total for the reporting period' })
    .exactOptional(),
  political_party_committee_contributions_ytd: z
    .number()
    .nullable()
    .meta({ description: 'Party committees contributions total for the year to date' })
    .exactOptional(),
  previous_file_number: z.number().nullable().exactOptional(),
  receipt_date: z.iso
    .date()
    .nullable()
    .meta({ description: 'Date the FEC received the electronic or paper record' })
    .exactOptional(),
  refunded_individual_contributions_period: z
    .number()
    .nullable()
    .meta({ description: 'Individual refunds total for the reporting period' })
    .exactOptional(),
  refunded_individual_contributions_ytd: z
    .number()
    .nullable()
    .meta({ description: 'Individual refunds total for the year to date' })
    .exactOptional(),
  refunded_other_political_committee_contributions_period: z
    .number()
    .nullable()
    .meta({ description: 'Other committee refunds total for the reporting period' })
    .exactOptional(),
  refunded_other_political_committee_contributions_ytd: z
    .number()
    .nullable()
    .meta({ description: 'Other committee refunds total for the year to date' })
    .exactOptional(),
  refunded_political_party_committee_contributions_period: z
    .number()
    .nullable()
    .meta({ description: 'Political party refunds total for the reporting period' })
    .exactOptional(),
  refunded_political_party_committee_contributions_ytd: z
    .number()
    .nullable()
    .meta({ description: 'Political party refunds total for the year to date' })
    .exactOptional(),
  repayments_loans_made_by_candidate_period: z.number().nullable().exactOptional(),
  repayments_loans_made_candidate_ytd: z.number().nullable().exactOptional(),
  repayments_other_loans_period: z.number().nullable().exactOptional(),
  repayments_other_loans_ytd: z.number().nullable().exactOptional(),
  report_form: z.string().exactOptional(),
  report_type: z
    .string()
    .nullable()
    .meta({
      description:
        'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
    })
    .exactOptional(),
  report_type_full: z
    .string()
    .nullable()
    .meta({
      description:
        'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
    })
    .exactOptional(),
  report_year: z
    .int32()
    .nullable()
    .meta({
      description:
        '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
    })
    .exactOptional(),
  subtotal_summary_period: z.number().nullable().exactOptional(),
  total_contribution_refunds_period: z
    .number()
    .nullable()
    .meta({ description: 'Total contribution refunds total for the reporting period' })
    .exactOptional(),
  total_contribution_refunds_ytd: z
    .number()
    .nullable()
    .meta({ description: 'Total contribution refunds total for the year to date' })
    .exactOptional(),
  total_contributions_period: z
    .number()
    .nullable()
    .meta({ description: 'Contribution total for the reporting period' })
    .exactOptional(),
  total_contributions_ytd: z
    .number()
    .nullable()
    .meta({ description: 'Contribution total for the year to date' })
    .exactOptional(),
  total_disbursements_period: z
    .number()
    .nullable()
    .meta({ description: 'Disbursements total for the reporting period' })
    .exactOptional(),
  total_disbursements_ytd: z
    .number()
    .nullable()
    .meta({ description: 'Disbursements total for the year to date' })
    .exactOptional(),
  total_individual_contributions_period: z
    .number()
    .nullable()
    .meta({ description: 'Individual contributions total for the reporting period' })
    .exactOptional(),
  total_individual_contributions_ytd: z
    .number()
    .nullable()
    .meta({ description: 'Individual contributions total for the year to date' })
    .exactOptional(),
  total_loan_repayments_made_period: z.number().nullable().exactOptional(),
  total_loan_repayments_made_ytd: z.number().nullable().exactOptional(),
  total_loans_received_period: z.number().nullable().exactOptional(),
  total_loans_received_ytd: z.number().nullable().exactOptional(),
  total_offsets_to_operating_expenditures_period: z.number().nullable().exactOptional(),
  total_offsets_to_operating_expenditures_ytd: z.number().nullable().exactOptional(),
  total_period: z.number().nullable().exactOptional(),
  total_receipts_period: z
    .number()
    .nullable()
    .meta({
      description:
        'Anything of value (money, goods, services or property) received by a political committee total for the reporting period',
    })
    .exactOptional(),
  total_receipts_ytd: z
    .number()
    .nullable()
    .meta({
      description:
        'Anything of value (money, goods, services or property) received by a political committee total for the year to date',
    })
    .exactOptional(),
  total_ytd: z.number().nullable().exactOptional(),
  transfers_from_affiliated_committee_period: z.number().nullable().exactOptional(),
  transfers_from_affiliated_committee_ytd: z.number().nullable().exactOptional(),
  transfers_to_other_authorized_committee_period: z.number().nullable().exactOptional(),
  transfers_to_other_authorized_committee_ytd: z.number().nullable().exactOptional(),
})

export type CommitteeReportsPresidential = z.infer<typeof CommitteeReportsPresidentialSchema>

export const CommitteeReportsPresidentialPageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(CommitteeReportsPresidentialSchema).exactOptional(),
})

export type CommitteeReportsPresidentialPage = z.infer<
  typeof CommitteeReportsPresidentialPageSchema
>

export const CommitteeSearchSchema = z.object({
  id: z.string().exactOptional(),
  is_active: z.boolean().exactOptional(),
  name: z.string().exactOptional(),
})

export type CommitteeSearch = z.infer<typeof CommitteeSearchSchema>

export const CommitteeSearchListSchema = z.object({
  results: z.array(CommitteeSearchSchema).exactOptional(),
})

export type CommitteeSearchList = z.infer<typeof CommitteeSearchListSchema>

export const CommitteeTotalsSchema = z.object({
  all_loans_received: z.number().nullable().exactOptional(),
  all_other_loans: z.number().nullable().exactOptional(),
  allocated_federal_election_levin_share: z.number().nullable().exactOptional(),
  candidate_contribution: z.number().nullable().exactOptional(),
  cash_on_hand_beginning_period: z.number().nullable().exactOptional(),
  committee_designation: z
    .string()
    .nullable()
    .meta({
      description:
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
    })
    .exactOptional(),
  committee_designation_full: z
    .string()
    .nullable()
    .meta({
      description:
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
    })
    .exactOptional(),
  committee_id: z
    .string()
    .nullable()
    .meta({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    })
    .exactOptional(),
  committee_name: z
    .string()
    .nullable()
    .meta({
      description:
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
    })
    .exactOptional(),
  committee_state: z
    .string()
    .max(2)
    .nullable()
    .meta({ description: "\nState of the committee's address as filed on the Form 1\n" })
    .exactOptional(),
  committee_type: z
    .string()
    .nullable()
    .meta({
      description:
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    })
    .exactOptional(),
  committee_type_full: z
    .string()
    .nullable()
    .meta({
      description:
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    })
    .exactOptional(),
  contribution_refunds: z.number().nullable().exactOptional(),
  contributions: z.number().nullable().meta({ description: 'Contribution' }).exactOptional(),
  contributions_ie_and_party_expenditures_made_percent: z.number().exactOptional(),
  convention_exp: z.number().nullable().exactOptional(),
  coordinated_expenditures_by_party_committee: z.number().nullable().exactOptional(),
  coverage_end_date: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  coverage_start_date: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  cycle: z
    .int32()
    .meta({
      description:
        '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
    }),
  disbursements: z.number().nullable().meta({ description: 'Disbursements' }).exactOptional(),
  exempt_legal_accounting_disbursement: z.number().nullable().exactOptional(),
  exp_prior_years_subject_limits: z.number().nullable().exactOptional(),
  exp_subject_limits: z.number().nullable().exactOptional(),
  fed_candidate_committee_contributions: z.number().nullable().exactOptional(),
  fed_candidate_contribution_refunds: z.number().nullable().exactOptional(),
  fed_disbursements: z.number().nullable().exactOptional(),
  fed_election_activity: z.number().nullable().exactOptional(),
  fed_operating_expenditures: z.number().nullable().exactOptional(),
  fed_receipts: z.number().nullable().exactOptional(),
  federal_funds: z.number().nullable().exactOptional(),
  filing_frequency: z
    .string()
    .max(1)
    .nullable()
    .meta({
      description:
        'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
    })
    .exactOptional(),
  filing_frequency_full: z
    .string()
    .nullable()
    .meta({
      description:
        'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
    })
    .exactOptional(),
  first_f1_date: z.iso
    .date()
    .nullable()
    .meta({ description: "The day the FEC received the committee's first Form 1" })
    .exactOptional(),
  first_file_date: z.iso
    .date()
    .nullable()
    .meta({
      description:
        "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
    })
    .exactOptional(),
  fundraising_disbursements: z.number().nullable().exactOptional(),
  independent_expenditures: z.number().nullable().exactOptional(),
  individual_contributions: z.number().nullable().exactOptional(),
  individual_contributions_percent: z.number().exactOptional(),
  individual_itemized_contributions: z
    .number()
    .nullable()
    .meta({
      description:
        'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less.',
    })
    .exactOptional(),
  individual_unitemized_contributions: z
    .number()
    .nullable()
    .meta({
      description:
        'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total.',
    })
    .exactOptional(),
  itemized_convention_exp: z.number().nullable().exactOptional(),
  itemized_other_disb: z.number().nullable().exactOptional(),
  itemized_other_income: z.number().nullable().exactOptional(),
  itemized_other_refunds: z.number().nullable().exactOptional(),
  itemized_refunds_relating_convention_exp: z.number().nullable().exactOptional(),
  last_beginning_image_number: z.string().exactOptional(),
  last_cash_on_hand_end_period: z.number().exactOptional(),
  last_debts_owed_by_committee: z.number().nullable().exactOptional(),
  last_debts_owed_to_committee: z.number().nullable().exactOptional(),
  last_report_type_full: z.string().nullable().exactOptional(),
  last_report_year: z.int32().nullable().exactOptional(),
  loan_repayments: z.number().nullable().exactOptional(),
  loan_repayments_candidate_loans: z.number().nullable().exactOptional(),
  loan_repayments_made: z.number().nullable().exactOptional(),
  loan_repayments_other_loans: z.number().nullable().exactOptional(),
  loan_repayments_received: z.number().nullable().exactOptional(),
  loans: z.number().nullable().exactOptional(),
  loans_and_loan_repayments_made: z.number().nullable().exactOptional(),
  loans_and_loan_repayments_received: z.number().nullable().exactOptional(),
  loans_made: z.number().nullable().exactOptional(),
  loans_made_by_candidate: z.number().nullable().exactOptional(),
  loans_received: z.number().nullable().exactOptional(),
  loans_received_from_candidate: z.number().nullable().exactOptional(),
  net_contributions: z.number().nullable().exactOptional(),
  net_operating_expenditures: z.number().nullable().exactOptional(),
  non_allocated_fed_election_activity: z.number().nullable().exactOptional(),
  offsets_to_fundraising_expenditures: z.number().nullable().exactOptional(),
  offsets_to_legal_accounting: z.number().nullable().exactOptional(),
  offsets_to_operating_expenditures: z.number().nullable().exactOptional(),
  operating_expenditures: z.number().nullable().exactOptional(),
  operating_expenditures_percent: z.number().exactOptional(),
  organization_type: z
    .string()
    .max(1)
    .nullable()
    .meta({
      description:
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    })
    .exactOptional(),
  organization_type_full: z
    .string()
    .max(100)
    .nullable()
    .meta({
      description:
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    })
    .exactOptional(),
  other_disbursements: z.number().nullable().exactOptional(),
  other_fed_operating_expenditures: z.number().nullable().exactOptional(),
  other_fed_receipts: z.number().nullable().exactOptional(),
  other_loans_received: z.number().nullable().exactOptional(),
  other_political_committee_contributions: z.number().nullable().exactOptional(),
  other_receipts: z.number().nullable().exactOptional(),
  other_refunds: z.number().nullable().exactOptional(),
  party_and_other_committee_contributions_percent: z.number().exactOptional(),
  party_full: z
    .string()
    .nullable()
    .meta({ description: 'Party affiliated with a candidate or committee' })
    .exactOptional(),
  pdf_url: z.string().exactOptional(),
  political_party_committee_contributions: z.number().nullable().exactOptional(),
  receipts: z.number().nullable().exactOptional(),
  refunded_individual_contributions: z.number().nullable().exactOptional(),
  refunded_other_political_committee_contributions: z.number().nullable().exactOptional(),
  refunded_political_party_committee_contributions: z.number().nullable().exactOptional(),
  refunds_relating_convention_exp: z.number().nullable().exactOptional(),
  repayments_loans_made_by_candidate: z.number().nullable().exactOptional(),
  repayments_other_loans: z.number().nullable().exactOptional(),
  report_form: z.string().exactOptional(),
  shared_fed_activity: z.number().nullable().exactOptional(),
  shared_fed_activity_nonfed: z.number().nullable().exactOptional(),
  shared_fed_operating_expenditures: z.number().nullable().exactOptional(),
  shared_nonfed_operating_expenditures: z.number().nullable().exactOptional(),
  total_exp_subject_limits: z.number().nullable().exactOptional(),
  total_independent_contributions: z.number().nullable().exactOptional(),
  total_independent_expenditures: z.number().nullable().exactOptional(),
  total_offsets_to_operating_expenditures: z.number().nullable().exactOptional(),
  total_transfers: z.number().nullable().exactOptional(),
  transaction_coverage_date: z.iso.date().exactOptional(),
  transfers_from_affiliated_committee: z.number().nullable().exactOptional(),
  transfers_from_affiliated_party: z.number().nullable().exactOptional(),
  transfers_from_nonfed_account: z.number().nullable().exactOptional(),
  transfers_from_nonfed_levin: z.number().nullable().exactOptional(),
  transfers_from_other_authorized_committee: z.number().nullable().exactOptional(),
  transfers_to_affiliated_committee: z.number().nullable().exactOptional(),
  transfers_to_other_authorized_committee: z.number().nullable().exactOptional(),
  treasurer_name: z
    .string()
    .max(100)
    .nullable()
    .meta({
      description:
        "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
    })
    .exactOptional(),
  unitemized_convention_exp: z.number().nullable().exactOptional(),
  unitemized_other_disb: z.number().nullable().exactOptional(),
  unitemized_other_income: z.number().nullable().exactOptional(),
  unitemized_other_refunds: z.number().nullable().exactOptional(),
  unitemized_refunds_relating_convention_exp: z.number().nullable().exactOptional(),
})

export type CommitteeTotals = z.infer<typeof CommitteeTotalsSchema>

export const CommitteeTotalsHouseSenateSchema = z.object({
  all_other_loans: z.number().nullable().exactOptional(),
  candidate_contribution: z.number().nullable().exactOptional(),
  cash_on_hand_beginning_period: z.number().nullable().exactOptional(),
  committee_designation: z
    .string()
    .nullable()
    .meta({
      description:
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
    })
    .exactOptional(),
  committee_designation_full: z
    .string()
    .nullable()
    .meta({
      description:
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
    })
    .exactOptional(),
  committee_id: z
    .string()
    .nullable()
    .meta({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    })
    .exactOptional(),
  committee_name: z
    .string()
    .nullable()
    .meta({
      description:
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
    })
    .exactOptional(),
  committee_state: z
    .string()
    .max(2)
    .nullable()
    .meta({ description: "\nState of the committee's address as filed on the Form 1\n" })
    .exactOptional(),
  committee_type: z
    .string()
    .nullable()
    .meta({
      description:
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    })
    .exactOptional(),
  committee_type_full: z
    .string()
    .nullable()
    .meta({
      description:
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    })
    .exactOptional(),
  contribution_refunds: z.number().nullable().exactOptional(),
  contributions: z.number().nullable().meta({ description: 'Contribution' }).exactOptional(),
  contributions_ie_and_party_expenditures_made_percent: z.number().exactOptional(),
  coverage_end_date: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  coverage_start_date: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  cycle: z
    .int32()
    .meta({
      description:
        '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
    }),
  disbursements: z.number().nullable().meta({ description: 'Disbursements' }).exactOptional(),
  filing_frequency: z
    .string()
    .max(1)
    .nullable()
    .meta({
      description:
        'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
    })
    .exactOptional(),
  filing_frequency_full: z
    .string()
    .nullable()
    .meta({
      description:
        'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
    })
    .exactOptional(),
  first_f1_date: z.iso
    .date()
    .nullable()
    .meta({ description: "The day the FEC received the committee's first Form 1" })
    .exactOptional(),
  first_file_date: z.iso
    .date()
    .nullable()
    .meta({
      description:
        "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
    })
    .exactOptional(),
  individual_contributions: z.number().nullable().exactOptional(),
  individual_contributions_percent: z.number().exactOptional(),
  individual_itemized_contributions: z
    .number()
    .nullable()
    .meta({
      description:
        'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less.',
    })
    .exactOptional(),
  individual_unitemized_contributions: z
    .number()
    .nullable()
    .meta({
      description:
        'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total.',
    })
    .exactOptional(),
  last_beginning_image_number: z.string().exactOptional(),
  last_cash_on_hand_end_period: z.number().exactOptional(),
  last_debts_owed_by_committee: z.number().nullable().exactOptional(),
  last_debts_owed_to_committee: z.number().nullable().exactOptional(),
  last_report_type_full: z.string().nullable().exactOptional(),
  last_report_year: z.int32().nullable().exactOptional(),
  loan_repayments: z.number().nullable().exactOptional(),
  loan_repayments_candidate_loans: z.number().nullable().exactOptional(),
  loan_repayments_other_loans: z.number().nullable().exactOptional(),
  loans: z.number().nullable().exactOptional(),
  loans_made_by_candidate: z.number().nullable().exactOptional(),
  net_contributions: z.number().nullable().exactOptional(),
  net_operating_expenditures: z.number().nullable().exactOptional(),
  offsets_to_operating_expenditures: z.number().nullable().exactOptional(),
  operating_expenditures: z.number().nullable().exactOptional(),
  operating_expenditures_percent: z.number().exactOptional(),
  organization_type: z
    .string()
    .max(1)
    .nullable()
    .meta({
      description:
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    })
    .exactOptional(),
  organization_type_full: z
    .string()
    .max(100)
    .nullable()
    .meta({
      description:
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    })
    .exactOptional(),
  other_disbursements: z.number().nullable().exactOptional(),
  other_political_committee_contributions: z.number().nullable().exactOptional(),
  other_receipts: z.number().nullable().exactOptional(),
  party_and_other_committee_contributions_percent: z.number().exactOptional(),
  party_full: z
    .string()
    .nullable()
    .meta({ description: 'Party affiliated with a candidate or committee' })
    .exactOptional(),
  pdf_url: z.string().exactOptional(),
  political_party_committee_contributions: z.number().nullable().exactOptional(),
  receipts: z.number().nullable().exactOptional(),
  refunded_individual_contributions: z.number().nullable().exactOptional(),
  refunded_other_political_committee_contributions: z.number().nullable().exactOptional(),
  refunded_political_party_committee_contributions: z.number().nullable().exactOptional(),
  report_form: z.string().exactOptional(),
  transaction_coverage_date: z.iso.date().exactOptional(),
  transfers_from_other_authorized_committee: z.number().nullable().exactOptional(),
  transfers_to_other_authorized_committee: z.number().nullable().exactOptional(),
  treasurer_name: z
    .string()
    .max(100)
    .nullable()
    .meta({
      description:
        "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
    })
    .exactOptional(),
})

export type CommitteeTotalsHouseSenate = z.infer<typeof CommitteeTotalsHouseSenateSchema>

export const CommitteeTotalsHouseSenatePageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(CommitteeTotalsHouseSenateSchema).exactOptional(),
})

export type CommitteeTotalsHouseSenatePage = z.infer<typeof CommitteeTotalsHouseSenatePageSchema>

export const CommitteeTotalsIEOnlySchema = z.object({
  committee_id: z
    .string()
    .nullable()
    .meta({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    })
    .exactOptional(),
  committee_state: z
    .string()
    .max(2)
    .nullable()
    .meta({ description: "\nState of the committee's address as filed on the Form 1\n" })
    .exactOptional(),
  contributions_ie_and_party_expenditures_made_percent: z.number().exactOptional(),
  coverage_end_date: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'Ending date of the reporting period' })
    .exactOptional(),
  coverage_start_date: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'Beginning date of the reporting period' })
    .exactOptional(),
  cycle: z
    .int32()
    .nullable()
    .meta({
      description:
        '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
    })
    .exactOptional(),
  filing_frequency: z
    .string()
    .max(1)
    .nullable()
    .meta({
      description:
        'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
    })
    .exactOptional(),
  filing_frequency_full: z
    .string()
    .nullable()
    .meta({
      description:
        'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
    })
    .exactOptional(),
  first_file_date: z.iso
    .date()
    .nullable()
    .meta({
      description:
        "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
    })
    .exactOptional(),
  individual_contributions_percent: z.number().exactOptional(),
  last_beginning_image_number: z.string().exactOptional(),
  last_cash_on_hand_end_period: z.number().exactOptional(),
  operating_expenditures_percent: z.number().exactOptional(),
  party_and_other_committee_contributions_percent: z.number().exactOptional(),
  pdf_url: z.string().exactOptional(),
  report_form: z.string().exactOptional(),
  total_independent_contributions: z.number().nullable().exactOptional(),
  total_independent_expenditures: z.number().nullable().exactOptional(),
  transaction_coverage_date: z.iso.date().exactOptional(),
})

export type CommitteeTotalsIEOnly = z.infer<typeof CommitteeTotalsIEOnlySchema>

export const CommitteeTotalsIEOnlyPageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(CommitteeTotalsIEOnlySchema).exactOptional(),
})

export type CommitteeTotalsIEOnlyPage = z.infer<typeof CommitteeTotalsIEOnlyPageSchema>

export const CommitteeTotalsPacPartySchema = z.object({
  all_loans_received: z.number().nullable().exactOptional(),
  allocated_federal_election_levin_share: z.number().nullable().exactOptional(),
  cash_on_hand_beginning_period: z.number().nullable().exactOptional(),
  committee_designation: z
    .string()
    .nullable()
    .meta({
      description:
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
    })
    .exactOptional(),
  committee_designation_full: z
    .string()
    .nullable()
    .meta({
      description:
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
    })
    .exactOptional(),
  committee_id: z
    .string()
    .nullable()
    .meta({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    })
    .exactOptional(),
  committee_name: z
    .string()
    .nullable()
    .meta({
      description:
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
    })
    .exactOptional(),
  committee_state: z
    .string()
    .max(2)
    .nullable()
    .meta({ description: "\nState of the committee's address as filed on the Form 1\n" })
    .exactOptional(),
  committee_type: z
    .string()
    .nullable()
    .meta({
      description:
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    })
    .exactOptional(),
  committee_type_full: z
    .string()
    .nullable()
    .meta({
      description:
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    })
    .exactOptional(),
  contribution_refunds: z.number().nullable().exactOptional(),
  contributions: z.number().nullable().meta({ description: 'Contribution' }).exactOptional(),
  contributions_ie_and_party_expenditures_made_percent: z.number().exactOptional(),
  convention_exp: z.number().nullable().exactOptional(),
  coordinated_expenditures_by_party_committee: z.number().nullable().exactOptional(),
  coverage_end_date: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  coverage_start_date: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  cycle: z
    .int32()
    .meta({
      description:
        '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
    }),
  disbursements: z.number().nullable().meta({ description: 'Disbursements' }).exactOptional(),
  exp_prior_years_subject_limits: z.number().nullable().exactOptional(),
  exp_subject_limits: z.number().nullable().exactOptional(),
  fed_candidate_committee_contributions: z.number().nullable().exactOptional(),
  fed_candidate_contribution_refunds: z.number().nullable().exactOptional(),
  fed_disbursements: z.number().nullable().exactOptional(),
  fed_election_activity: z.number().nullable().exactOptional(),
  fed_operating_expenditures: z.number().nullable().exactOptional(),
  fed_receipts: z.number().nullable().exactOptional(),
  federal_funds: z.number().nullable().exactOptional(),
  filing_frequency: z
    .string()
    .max(1)
    .nullable()
    .meta({
      description:
        'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
    })
    .exactOptional(),
  filing_frequency_full: z
    .string()
    .nullable()
    .meta({
      description:
        'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
    })
    .exactOptional(),
  first_f1_date: z.iso
    .date()
    .nullable()
    .meta({ description: "The day the FEC received the committee's first Form 1" })
    .exactOptional(),
  first_file_date: z.iso
    .date()
    .nullable()
    .meta({
      description:
        "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
    })
    .exactOptional(),
  independent_expenditures: z.number().nullable().exactOptional(),
  individual_contributions: z.number().nullable().exactOptional(),
  individual_contributions_percent: z.number().exactOptional(),
  individual_itemized_contributions: z
    .number()
    .nullable()
    .meta({
      description:
        'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less.',
    })
    .exactOptional(),
  individual_unitemized_contributions: z
    .number()
    .nullable()
    .meta({
      description:
        'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total.',
    })
    .exactOptional(),
  itemized_convention_exp: z.number().nullable().exactOptional(),
  itemized_other_disb: z.number().nullable().exactOptional(),
  itemized_other_income: z.number().nullable().exactOptional(),
  itemized_other_refunds: z.number().nullable().exactOptional(),
  itemized_refunds_relating_convention_exp: z.number().nullable().exactOptional(),
  last_beginning_image_number: z.string().exactOptional(),
  last_cash_on_hand_end_period: z.number().exactOptional(),
  last_debts_owed_by_committee: z.number().nullable().exactOptional(),
  last_debts_owed_to_committee: z.number().nullable().exactOptional(),
  last_report_type_full: z.string().nullable().exactOptional(),
  last_report_year: z.int32().nullable().exactOptional(),
  loan_repayments_made: z.number().nullable().exactOptional(),
  loan_repayments_received: z.number().nullable().exactOptional(),
  loans_and_loan_repayments_made: z.number().nullable().exactOptional(),
  loans_and_loan_repayments_received: z.number().nullable().exactOptional(),
  loans_made: z.number().nullable().exactOptional(),
  net_contributions: z.number().nullable().exactOptional(),
  net_operating_expenditures: z.number().nullable().exactOptional(),
  non_allocated_fed_election_activity: z.number().nullable().exactOptional(),
  offsets_to_operating_expenditures: z.number().nullable().exactOptional(),
  operating_expenditures: z.number().nullable().exactOptional(),
  operating_expenditures_percent: z.number().exactOptional(),
  organization_type: z
    .string()
    .max(1)
    .nullable()
    .meta({
      description:
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    })
    .exactOptional(),
  organization_type_full: z
    .string()
    .max(100)
    .nullable()
    .meta({
      description:
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    })
    .exactOptional(),
  other_disbursements: z.number().nullable().exactOptional(),
  other_fed_operating_expenditures: z.number().nullable().exactOptional(),
  other_fed_receipts: z.number().nullable().exactOptional(),
  other_political_committee_contributions: z.number().nullable().exactOptional(),
  other_refunds: z.number().nullable().exactOptional(),
  party_and_other_committee_contributions_percent: z.number().exactOptional(),
  party_full: z
    .string()
    .nullable()
    .meta({ description: 'Party affiliated with a candidate or committee' })
    .exactOptional(),
  pdf_url: z.string().exactOptional(),
  political_party_committee_contributions: z.number().nullable().exactOptional(),
  receipts: z.number().nullable().exactOptional(),
  refunded_individual_contributions: z.number().nullable().exactOptional(),
  refunded_other_political_committee_contributions: z.number().nullable().exactOptional(),
  refunded_political_party_committee_contributions: z.number().nullable().exactOptional(),
  refunds_relating_convention_exp: z.number().nullable().exactOptional(),
  report_form: z.string().exactOptional(),
  shared_fed_activity: z.number().nullable().exactOptional(),
  shared_fed_activity_nonfed: z.number().nullable().exactOptional(),
  shared_fed_operating_expenditures: z.number().nullable().exactOptional(),
  shared_nonfed_operating_expenditures: z.number().nullable().exactOptional(),
  sponsor_candidate_ids: z
    .array(z.string())
    .nullable()
    .meta({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office. This is a filter for Leadership PAC sponsor.\n',
    })
    .exactOptional(),
  sponsor_candidate_list: z
    .array(
      z.object({
        sponsor_candidate_id: z
          .string()
          .nullable()
          .meta({
            description:
              '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
          })
          .exactOptional(),
        sponsor_candidate_name: z
          .string()
          .max(100)
          .nullable()
          .meta({ description: 'Name of candidate running for office' })
          .exactOptional(),
      }),
    )
    .exactOptional(),
  total_exp_subject_limits: z.number().nullable().exactOptional(),
  total_transfers: z.number().nullable().exactOptional(),
  transaction_coverage_date: z.iso.date().exactOptional(),
  transfers_from_affiliated_party: z.number().nullable().exactOptional(),
  transfers_from_nonfed_account: z.number().nullable().exactOptional(),
  transfers_from_nonfed_levin: z.number().nullable().exactOptional(),
  transfers_to_affiliated_committee: z.number().nullable().exactOptional(),
  treasurer_name: z
    .string()
    .max(100)
    .nullable()
    .meta({
      description:
        "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
    })
    .exactOptional(),
  unitemized_convention_exp: z.number().nullable().exactOptional(),
  unitemized_other_disb: z.number().nullable().exactOptional(),
  unitemized_other_income: z.number().nullable().exactOptional(),
  unitemized_other_refunds: z.number().nullable().exactOptional(),
  unitemized_refunds_relating_convention_exp: z.number().nullable().exactOptional(),
})

export type CommitteeTotalsPacParty = z.infer<typeof CommitteeTotalsPacPartySchema>

export const CommitteeTotalsPacPartyPageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(CommitteeTotalsPacPartySchema).exactOptional(),
})

export type CommitteeTotalsPacPartyPage = z.infer<typeof CommitteeTotalsPacPartyPageSchema>

export const CommitteeTotalsPageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(CommitteeTotalsSchema).exactOptional(),
})

export type CommitteeTotalsPage = z.infer<typeof CommitteeTotalsPageSchema>

export const CommitteeTotalsPerCycleSchema = z.object({
  candidate_contribution: z.number().nullable().exactOptional(),
  cash_on_hand_beginning_period: z.number().nullable().exactOptional(),
  committee_designation: z
    .string()
    .nullable()
    .meta({
      description:
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
    })
    .exactOptional(),
  committee_designation_full: z
    .string()
    .nullable()
    .meta({
      description:
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
    })
    .exactOptional(),
  committee_id: z
    .string()
    .nullable()
    .meta({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    })
    .exactOptional(),
  committee_name: z
    .string()
    .nullable()
    .meta({
      description:
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
    })
    .exactOptional(),
  committee_state: z
    .string()
    .max(2)
    .nullable()
    .meta({ description: "\nState of the committee's address as filed on the Form 1\n" })
    .exactOptional(),
  committee_type: z
    .string()
    .nullable()
    .meta({
      description:
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    })
    .exactOptional(),
  committee_type_full: z
    .string()
    .nullable()
    .meta({
      description:
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    })
    .exactOptional(),
  contribution_refunds: z.number().nullable().exactOptional(),
  contributions: z.number().nullable().meta({ description: 'Contribution' }).exactOptional(),
  contributions_ie_and_party_expenditures_made_percent: z.number().exactOptional(),
  coverage_end_date: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  coverage_start_date: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  cycle: z
    .int32()
    .meta({
      description:
        '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
    }),
  disbursements: z.number().nullable().meta({ description: 'Disbursements' }).exactOptional(),
  exempt_legal_accounting_disbursement: z.number().nullable().exactOptional(),
  federal_funds: z.number().nullable().exactOptional(),
  filing_frequency: z
    .string()
    .max(1)
    .nullable()
    .meta({
      description:
        'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
    })
    .exactOptional(),
  filing_frequency_full: z
    .string()
    .nullable()
    .meta({
      description:
        'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
    })
    .exactOptional(),
  first_f1_date: z.iso
    .date()
    .nullable()
    .meta({ description: "The day the FEC received the committee's first Form 1" })
    .exactOptional(),
  first_file_date: z.iso
    .date()
    .nullable()
    .meta({
      description:
        "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
    })
    .exactOptional(),
  fundraising_disbursements: z.number().nullable().exactOptional(),
  individual_contributions: z.number().nullable().exactOptional(),
  individual_contributions_percent: z.number().exactOptional(),
  individual_itemized_contributions: z
    .number()
    .nullable()
    .meta({
      description:
        'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less.',
    })
    .exactOptional(),
  individual_unitemized_contributions: z
    .number()
    .nullable()
    .meta({
      description:
        'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total.',
    })
    .exactOptional(),
  last_beginning_image_number: z.string().exactOptional(),
  last_cash_on_hand_end_period: z.number().exactOptional(),
  last_debts_owed_by_committee: z.number().nullable().exactOptional(),
  last_debts_owed_to_committee: z.number().nullable().exactOptional(),
  last_report_type_full: z.string().nullable().exactOptional(),
  last_report_year: z.int32().nullable().exactOptional(),
  loan_repayments_made: z.number().nullable().exactOptional(),
  loans_received: z.number().nullable().exactOptional(),
  loans_received_from_candidate: z.number().nullable().exactOptional(),
  net_contributions: z.number().nullable().exactOptional(),
  net_operating_expenditures: z.number().nullable().exactOptional(),
  offsets_to_fundraising_expenditures: z.number().nullable().exactOptional(),
  offsets_to_legal_accounting: z.number().nullable().exactOptional(),
  offsets_to_operating_expenditures: z.number().nullable().exactOptional(),
  operating_expenditures: z.number().nullable().exactOptional(),
  operating_expenditures_percent: z.number().exactOptional(),
  organization_type: z
    .string()
    .max(1)
    .nullable()
    .meta({
      description:
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    })
    .exactOptional(),
  organization_type_full: z
    .string()
    .max(100)
    .nullable()
    .meta({
      description:
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    })
    .exactOptional(),
  other_disbursements: z.number().nullable().exactOptional(),
  other_loans_received: z.number().nullable().exactOptional(),
  other_political_committee_contributions: z.number().nullable().exactOptional(),
  other_receipts: z.number().nullable().exactOptional(),
  party_and_other_committee_contributions_percent: z.number().exactOptional(),
  party_full: z
    .string()
    .nullable()
    .meta({ description: 'Party affiliated with a candidate or committee' })
    .exactOptional(),
  pdf_url: z.string().exactOptional(),
  political_party_committee_contributions: z.number().nullable().exactOptional(),
  receipts: z.number().nullable().exactOptional(),
  refunded_individual_contributions: z.number().nullable().exactOptional(),
  refunded_other_political_committee_contributions: z.number().nullable().exactOptional(),
  refunded_political_party_committee_contributions: z.number().nullable().exactOptional(),
  repayments_loans_made_by_candidate: z.number().nullable().exactOptional(),
  repayments_other_loans: z.number().nullable().exactOptional(),
  report_form: z.string().exactOptional(),
  total_offsets_to_operating_expenditures: z.number().nullable().exactOptional(),
  transaction_coverage_date: z.iso.date().exactOptional(),
  transfers_from_affiliated_committee: z.number().nullable().exactOptional(),
  transfers_to_other_authorized_committee: z.number().nullable().exactOptional(),
  treasurer_name: z
    .string()
    .max(100)
    .nullable()
    .meta({
      description:
        "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
    })
    .exactOptional(),
})

export type CommitteeTotalsPerCycle = z.infer<typeof CommitteeTotalsPerCycleSchema>

export const CommitteeTotalsPerCyclePageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(CommitteeTotalsPerCycleSchema).exactOptional(),
})

export type CommitteeTotalsPerCyclePage = z.infer<typeof CommitteeTotalsPerCyclePageSchema>

export const CommunicationCostSchema = z.object({
  action_code: z.string().nullable().exactOptional(),
  action_code_full: z.string().nullable().exactOptional(),
  candidate_first_name: z.string().nullable().exactOptional(),
  candidate_id: z.string().nullable().exactOptional(),
  candidate_last_name: z.string().nullable().exactOptional(),
  candidate_middle_name: z.string().nullable().exactOptional(),
  candidate_name: z.string().nullable().exactOptional(),
  candidate_office: z.string().nullable().exactOptional(),
  candidate_office_district: z.string().nullable().exactOptional(),
  candidate_office_full: z.string().nullable().exactOptional(),
  candidate_office_state: z.string().nullable().exactOptional(),
  committee_id: z.string().nullable().exactOptional(),
  committee_name: z.string().nullable().exactOptional(),
  communication_class: z.string().nullable().exactOptional(),
  communication_type: z.string().nullable().exactOptional(),
  communication_type_full: z.string().nullable().exactOptional(),
  cycle: z.int32().nullable().exactOptional(),
  file_number: z.int32().nullable().exactOptional(),
  form_type_code: z.string().nullable().exactOptional(),
  image_number: z.string().nullable().exactOptional(),
  original_sub_id: z.int32().nullable().exactOptional(),
  pdf_url: z.string().nullable().exactOptional(),
  primary_general_indicator: z.string().nullable().exactOptional(),
  primary_general_indicator_description: z.string().nullable().exactOptional(),
  purpose: z.string().nullable().exactOptional(),
  report_type: z.string().nullable().exactOptional(),
  report_year: z.int32().nullable().exactOptional(),
  schedule_type: z.string().nullable().exactOptional(),
  schedule_type_full: z.string().nullable().exactOptional(),
  state_full: z.string().nullable().exactOptional(),
  sub_id: z.int32().exactOptional(),
  support_oppose_indicator: z.string().nullable().exactOptional(),
  tran_id: z.string().nullable().exactOptional(),
  transaction_amount: z.number().nullable().exactOptional(),
  transaction_date: z.iso.date().nullable().exactOptional(),
  transaction_type: z.string().nullable().exactOptional(),
})

export type CommunicationCost = z.infer<typeof CommunicationCostSchema>

export const CommunicationCostByCandidateSchema = z.object({
  candidate: z.string().nullable().exactOptional(),
  candidate_id: z.string().exactOptional(),
  candidate_name: z.string().exactOptional(),
  committee: z.string().nullable().exactOptional(),
  committee_id: z.string().exactOptional(),
  committee_name: z.string().exactOptional(),
  count: z.int32().exactOptional(),
  cycle: z.int32().exactOptional(),
  support_oppose_indicator: z
    .string()
    .meta({
      description:
        'Explains if the money was spent in order to support or oppose a candidate or candidates. (Coded S or O for support or oppose.) This indicator applies to independent expenditures and communication costs.',
    }),
  total: z.number().exactOptional(),
})

export type CommunicationCostByCandidate = z.infer<typeof CommunicationCostByCandidateSchema>

export const CommunicationCostByCandidatePageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(CommunicationCostByCandidateSchema).exactOptional(),
})

export type CommunicationCostByCandidatePage = z.infer<
  typeof CommunicationCostByCandidatePageSchema
>

export const CommunicationCostPageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(CommunicationCostSchema).exactOptional(),
})

export type CommunicationCostPage = z.infer<typeof CommunicationCostPageSchema>

export const ECTotalsByCandidateSchema = z.object({
  candidate_id: z.string().exactOptional(),
  cycle: z.int32().exactOptional(),
  total: z.number().exactOptional(),
})

export type ECTotalsByCandidate = z.infer<typeof ECTotalsByCandidateSchema>

export const ECTotalsByCandidatePageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(ECTotalsByCandidateSchema).exactOptional(),
})

export type ECTotalsByCandidatePage = z.infer<typeof ECTotalsByCandidatePageSchema>

export const EFilingsSchema = z.object({
  amended_by: z.int32().exactOptional(),
  amendment_chain: z.array(z.int32()).exactOptional(),
  amendment_number: z
    .int32()
    .nullable()
    .meta({ description: '\nNumber of times the report has been amended.\n' })
    .exactOptional(),
  amends_file: z
    .int32()
    .nullable()
    .meta({
      description:
        '\nFor amendments, this file_number is the file_number of the previous report that is being amended. Refer to the amended_by for the most recent version of the report.\n',
    })
    .exactOptional(),
  beginning_image_number: z.string().exactOptional(),
  committee_id: z
    .string()
    .nullable()
    .meta({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    })
    .exactOptional(),
  committee_name: z
    .string()
    .nullable()
    .meta({
      description:
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
    })
    .exactOptional(),
  coverage_end_date: z.iso
    .date()
    .nullable()
    .meta({ description: 'Ending date of the reporting period' })
    .exactOptional(),
  coverage_start_date: z.iso
    .date()
    .nullable()
    .meta({ description: 'Beginning date of the reporting period' })
    .exactOptional(),
  csv_url: z.string().exactOptional(),
  document_description: z.string().exactOptional(),
  ending_image_number: z.string().exactOptional(),
  fec_file_id: z.string().exactOptional(),
  fec_url: z.string().exactOptional(),
  file_number: z.int32().meta({ description: 'Filing ID number' }).exactOptional(),
  filed_date: z.iso
    .date()
    .nullable()
    .meta({ description: 'Timestamp of electronic or paper record that FEC received' })
    .exactOptional(),
  form_type: z
    .string()
    .nullable()
    .meta({
      description:
        'The form where the underlying data comes from, for example, Form 1 would appear as F1:\n    - F1   Statement of Organization\n    - F1M  Notification of Multicandidate Status\n    - F2   Statement of Candidacy\n    - F3   Report of Receipts and Disbursements for an Authorized Committee\n    - F3P  Report of Receipts and Disbursements by an Authorized Committee of a Candidate for     The Office of President or Vice President\n    - F3L  Report of Contributions Bundled by Lobbyists/Registrants and Lobbyist/Registrant PACs\n    - F3X  Report of Receipts and Disbursements for other than an Authorized Committee\n    - F4   Report of Receipts and Disbursements for a Committee or Organization Supporting a Nomination Convention\n    - F5   Report of Independent Expenditures Made and Contributions Received\n    - F6   48 Hour Notice of Contributions/Loans Received\n    - F7   Report of Communication Costs by Corporations and Membership Organizations\n    - F8   Debt Settlement Plan\n    - F9   24 Hour Notice of Disbursements for Electioneering Communications\n    - F13  Report of Donations Accepted for Inaugural Committee\n    - F99  Miscellaneous Text\n    - FRQ  Request for Additional Information\n',
    })
    .exactOptional(),
  html_url: z.string().exactOptional(),
  is_amended: z.boolean().exactOptional(),
  load_timestamp: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'Date the information was loaded into the FEC systems. This can be affected by reseting systems and other factors, refer to receipt_date for the day that the FEC received the paper or electronic document. Keep in mind that paper filings take more time to process and there can be a lag between load_date and receipt_date. This field can be helpful to identify paper records that have been processed recently.',
    })
    .exactOptional(),
  most_recent: z.boolean().exactOptional(),
  most_recent_filing: z.int32().exactOptional(),
  pdf_url: z.string().exactOptional(),
  receipt_date: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'Date the FEC received the electronic or paper record' })
    .exactOptional(),
})

export type EFilings = z.infer<typeof EFilingsSchema>

export const EFilingsPageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(EFilingsSchema).exactOptional(),
})

export type EFilingsPage = z.infer<typeof EFilingsPageSchema>

export const EfilingsAmendmentsSchema = z.object({
  amendment_chain: z
    .array(z.number())
    .nullable()
    .meta({
      description:
        '\nThe first value in the chain is the original filing.  The ordering in the chain reflects the order the\namendments were filed up to the amendment being inspected.\n',
    })
    .exactOptional(),
  depth: z.number().nullable().exactOptional(),
  file_number: z.int32().meta({ description: 'Filing ID number' }).exactOptional(),
  last: z.number().nullable().exactOptional(),
  longest_chain: z.array(z.number()).nullable().exactOptional(),
  most_recent_filing: z.number().nullable().exactOptional(),
  previous_file_number: z
    .number()
    .nullable()
    .meta({ description: '\nPrevious filing ID number\n' })
    .exactOptional(),
})

export type EfilingsAmendments = z.infer<typeof EfilingsAmendmentsSchema>

export const EfilingsAmendmentsPageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(EfilingsAmendmentsSchema).exactOptional(),
})

export type EfilingsAmendmentsPage = z.infer<typeof EfilingsAmendmentsPageSchema>

export const ElectionSchema = z.object({
  candidate_election_year: z.int32().exactOptional(),
  candidate_id: z.string().exactOptional(),
  candidate_name: z.string().exactOptional(),
  candidate_pcc_id: z.string().exactOptional(),
  candidate_pcc_name: z.string().exactOptional(),
  cash_on_hand_end_period: z.number().exactOptional(),
  committee_ids: z.array(z.string()).exactOptional(),
  coverage_end_date: z.iso.date().exactOptional(),
  incumbent_challenge_full: z.string().exactOptional(),
  party_full: z.string().exactOptional(),
  total_disbursements: z.number().exactOptional(),
  total_receipts: z.number().exactOptional(),
})

export type Election = z.infer<typeof ElectionSchema>

export const ElectionDateSchema = z.object({
  active_election: z.boolean().exactOptional(),
  create_date: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'Date the record was created' })
    .exactOptional(),
  election_date: z.iso.date().nullable().meta({ description: 'Date of election' }).exactOptional(),
  election_district: z
    .int32()
    .nullable()
    .meta({
      description:
        'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
    })
    .exactOptional(),
  election_notes: z.string().nullable().exactOptional(),
  election_party: z
    .string()
    .nullable()
    .meta({
      description:
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    })
    .exactOptional(),
  election_state: z
    .string()
    .nullable()
    .meta({ description: 'US state or territory where a candidate runs for office' })
    .exactOptional(),
  election_type_full: z.string().exactOptional(),
  election_type_id: z
    .string()
    .nullable()
    .meta({ description: 'Election type \nConvention, Primary,\nGeneral, Special,\nRunoff etc.\n' })
    .exactOptional(),
  election_year: z.int32().nullable().meta({ description: 'Year of election' }).exactOptional(),
  office_sought: z
    .string()
    .nullable()
    .meta({ description: 'Federal office candidate runs for: H, S or P' })
    .exactOptional(),
  primary_general_date: z.iso.date().nullable().exactOptional(),
  update_date: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'Date the record was updated' })
    .exactOptional(),
})

export type ElectionDate = z.infer<typeof ElectionDateSchema>

export const ElectionDatePageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(ElectionDateSchema).exactOptional(),
})

export type ElectionDatePage = z.infer<typeof ElectionDatePageSchema>

export const ElectionPageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(ElectionSchema).exactOptional(),
})

export type ElectionPage = z.infer<typeof ElectionPageSchema>

export const ElectionSearchSchema = z.object({
  candidate_status: z.string().exactOptional(),
  cycle: z.int32().exactOptional(),
  district: z.string().exactOptional(),
  incumbent_id: z.string().exactOptional(),
  incumbent_name: z.string().exactOptional(),
  office: z.string().exactOptional(),
  state: z.string().exactOptional(),
})

export type ElectionSearch = z.infer<typeof ElectionSearchSchema>

export const ElectionSearchPageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(ElectionSearchSchema).exactOptional(),
})

export type ElectionSearchPage = z.infer<typeof ElectionSearchPageSchema>

export const ElectionSummarySchema = z.object({
  count: z.int32().exactOptional(),
  disbursements: z.number().exactOptional(),
  independent_expenditures: z.number().exactOptional(),
  receipts: z.number().exactOptional(),
})

export type ElectionSummary = z.infer<typeof ElectionSummarySchema>

export const ElectioneeringSchema = z.object({
  amendment_indicator: z.string().nullable().exactOptional(),
  beginning_image_number: z.string().nullable().exactOptional(),
  calculated_candidate_share: z
    .number()
    .nullable()
    .meta({
      description:
        '\n"If an electioneering cost targets several candidates, the total cost is\ndivided by the number of candidates. If it only mentions one candidate\nthe full cost of the communication is listed."\n',
    })
    .exactOptional(),
  candidate_district: z.string().nullable().exactOptional(),
  candidate_id: z.string().nullable().exactOptional(),
  candidate_name: z.string().nullable().exactOptional(),
  candidate_office: z.string().nullable().exactOptional(),
  candidate_state: z.string().nullable().exactOptional(),
  committee_id: z.string().nullable().exactOptional(),
  committee_name: z.string().nullable().exactOptional(),
  communication_date: z.iso
    .date()
    .nullable()
    .meta({
      description:
        '\nIt is the airing, broadcast, cablecast or other dissemination of the communication.\n',
    })
    .exactOptional(),
  disbursement_amount: z.number().nullable().exactOptional(),
  disbursement_date: z.iso
    .date()
    .nullable()
    .meta({
      description:
        '\nDisbursement date includes actual disbursements and execution of contracts creating\nan obligation to make disbursements (SB date of disbursement).\n',
    })
    .exactOptional(),
  election_type: z.string().exactOptional(),
  file_number: z.int32().nullable().exactOptional(),
  link_id: z.int32().nullable().exactOptional(),
  number_of_candidates: z.number().nullable().exactOptional(),
  payee_name: z
    .string()
    .nullable()
    .meta({ description: '\nName of the entity that received the payment.\n' })
    .exactOptional(),
  payee_state: z.string().nullable().exactOptional(),
  pdf_url: z.string().nullable().exactOptional(),
  public_distribution_date: z.iso
    .date()
    .nullable()
    .meta({
      description:
        '\nThe pubic distribution date is the date that triggers disclosure of the\nelectioneering communication (date reported on page 1 of Form 9).\n',
    })
    .exactOptional(),
  purpose_description: z.string().nullable().exactOptional(),
  receipt_date: z.iso.date().nullable().exactOptional(),
  report_year: z.int32().nullable().exactOptional(),
  sb_image_num: z.string().nullable().exactOptional(),
  sb_link_id: z.string().nullable().exactOptional(),
  sub_id: z
    .int32()
    .nullable()
    .meta({ description: '\nThe identifier for each electioneering record.\n' })
    .exactOptional(),
})

export type Electioneering = z.infer<typeof ElectioneeringSchema>

export const ElectioneeringByCandidateSchema = z.object({
  candidate: z.string().nullable().exactOptional(),
  candidate_id: z.string().exactOptional(),
  candidate_name: z.string().exactOptional(),
  committee: z.string().nullable().exactOptional(),
  committee_id: z.string().exactOptional(),
  committee_name: z.string().exactOptional(),
  count: z.int32().exactOptional(),
  cycle: z.int32().exactOptional(),
  total: z.number().exactOptional(),
})

export type ElectioneeringByCandidate = z.infer<typeof ElectioneeringByCandidateSchema>

export const ElectioneeringByCandidatePageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(ElectioneeringByCandidateSchema).exactOptional(),
})

export type ElectioneeringByCandidatePage = z.infer<typeof ElectioneeringByCandidatePageSchema>

export const SeekInfoSchema = z.object({
  count: z.int32().exactOptional(),
  last_indexes: z.string().exactOptional(),
  pages: z.int32().exactOptional(),
  per_page: z.int32().exactOptional(),
})

export type SeekInfo = z.infer<typeof SeekInfoSchema>

export const ElectioneeringPageSchema = z.object({
  pagination: SeekInfoSchema.exactOptional(),
  results: z.array(ElectioneeringSchema).exactOptional(),
})

export type ElectioneeringPage = z.infer<typeof ElectioneeringPageSchema>

export const ElectionsListSchema = z.object({
  cycle: z.int32().nullable().exactOptional(),
  district: z
    .string()
    .nullable()
    .meta({
      description:
        'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
    })
    .exactOptional(),
  office: z
    .string()
    .nullable()
    .meta({ description: 'Federal office candidate runs for: H, S or P' })
    .exactOptional(),
  state: z.string().nullable().meta({ description: 'US state or territory' }).exactOptional(),
})

export type ElectionsList = z.infer<typeof ElectionsListSchema>

export const ElectionsListPageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(ElectionsListSchema).exactOptional(),
})

export type ElectionsListPage = z.infer<typeof ElectionsListPageSchema>

export const EntityReceiptDisbursementTotalsSchema = z.object({
  cumulative_candidate_disbursements: z
    .float32()
    .nullable()
    .meta({
      description:
        'Cumulative candidate disbursements in a two year period, adjusted to avoid double counting.',
    })
    .exactOptional(),
  cumulative_candidate_receipts: z
    .float32()
    .nullable()
    .meta({
      description:
        'Cumulative candidate receipts in a two year period, adjusted to avoid double counting.',
    })
    .exactOptional(),
  cumulative_pac_disbursements: z
    .float32()
    .nullable()
    .meta({
      description:
        'Cumulative PAC disbursements in a two year period, adjusted to avoid double counting.',
    })
    .exactOptional(),
  cumulative_pac_receipts: z
    .float32()
    .nullable()
    .meta({
      description:
        'Cumulative PAC recipts in a two year period, adjusted to avoid double counting.',
    })
    .exactOptional(),
  cumulative_party_disbursements: z
    .float32()
    .nullable()
    .meta({
      description:
        'Cumulative party disbursements in a two year period, adjusted to avoid double counting.',
    })
    .exactOptional(),
  cumulative_party_receipts: z
    .float32()
    .nullable()
    .meta({
      description:
        'Cumulative party receipts in a two year period, adjusted to avoid double counting.',
    })
    .exactOptional(),
  cycle: z
    .int32()
    .nullable()
    .meta({
      description:
        '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
    })
    .exactOptional(),
  end_date: z.iso.date().exactOptional(),
})

export type EntityReceiptDisbursementTotals = z.infer<typeof EntityReceiptDisbursementTotalsSchema>

export const EntityReceiptDisbursementTotalsPageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(EntityReceiptDisbursementTotalsSchema).exactOptional(),
})

export type EntityReceiptDisbursementTotalsPage = z.infer<
  typeof EntityReceiptDisbursementTotalsPageSchema
>

export const FilingsSchema = z.object({
  additional_bank_names: z
    .array(z.string())
    .nullable()
    .meta({
      description:
        '\nAdditional banks or depositories in which the committee deposits funds, holds accounts, rents safety deposit boxes or maintains funds.\n',
    })
    .exactOptional(),
  amendment_chain: z
    .array(z.number())
    .nullable()
    .meta({
      description:
        '\nThe first value in the chain is the original filing.  The ordering in the chain reflects the order the\namendments were filed up to the amendment being inspected.\n',
    })
    .exactOptional(),
  amendment_indicator: z
    .string()
    .nullable()
    .meta({
      description:
        '\nThe first value in the chain is the original filing.  The ordering in the chain reflects the order the\namendments were filed up to the amendment being inspected.\n',
    })
    .exactOptional(),
  amendment_version: z
    .int32()
    .nullable()
    .meta({ description: '\nAmendment version\n' })
    .exactOptional(),
  bank_depository_city: z
    .string()
    .nullable()
    .meta({ description: '\nCity of bank or depository as reported on the Form 1\n' })
    .exactOptional(),
  bank_depository_name: z
    .string()
    .nullable()
    .meta({
      description:
        '\nPrimary bank or depository in which the committee deposits funds, holds accounts, rents safety deposit boxes or maintains funds.\n',
    })
    .exactOptional(),
  bank_depository_state: z
    .string()
    .nullable()
    .meta({ description: '\nState of bank or depository as reported on the Form 1\n' })
    .exactOptional(),
  bank_depository_street_1: z
    .string()
    .nullable()
    .meta({ description: '\nStreet of bank or depository as reported on their Form 1.\n' })
    .exactOptional(),
  bank_depository_street_2: z
    .string()
    .nullable()
    .meta({
      description: '\nSecond line of the street of bank or depository as reported on the Form 1\n',
    })
    .exactOptional(),
  bank_depository_zip: z
    .string()
    .nullable()
    .meta({ description: '\nZip code of bank or depository as reported on the Form 1\n' })
    .exactOptional(),
  beginning_image_number: z.string().exactOptional(),
  candidate_id: z
    .string()
    .nullable()
    .meta({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
    })
    .exactOptional(),
  candidate_name: z
    .string()
    .nullable()
    .meta({ description: 'Name of candidate running for office' })
    .exactOptional(),
  cash_on_hand_beginning_period: z
    .number()
    .nullable()
    .meta({ description: 'Balance for the committee at the start of the two-year period' })
    .exactOptional(),
  cash_on_hand_end_period: z
    .number()
    .nullable()
    .meta({ description: 'Ending cash balance on the most recent filing' })
    .exactOptional(),
  committee_id: z
    .string()
    .nullable()
    .meta({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    })
    .exactOptional(),
  committee_name: z
    .string()
    .nullable()
    .meta({
      description:
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
    })
    .exactOptional(),
  committee_type: z
    .string()
    .nullable()
    .meta({
      description:
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    })
    .exactOptional(),
  coverage_end_date: z.iso
    .date()
    .nullable()
    .meta({ description: 'Ending date of the reporting period' })
    .exactOptional(),
  coverage_start_date: z.iso
    .date()
    .nullable()
    .meta({ description: 'Beginning date of the reporting period' })
    .exactOptional(),
  csv_url: z.string().exactOptional(),
  cycle: z
    .int32()
    .nullable()
    .meta({
      description:
        '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
    })
    .exactOptional(),
  debts_owed_by_committee: z
    .number()
    .nullable()
    .meta({ description: 'Debts owed by the committee' })
    .exactOptional(),
  debts_owed_to_committee: z
    .number()
    .nullable()
    .meta({ description: 'Debts owed to the committee' })
    .exactOptional(),
  document_description: z.string().exactOptional(),
  document_type: z
    .string()
    .nullable()
    .meta({
      description:
        '\nThe type of document for documents other than reports:\n    - 2 24 Hour Contribution Notice\n    - 4 48 Hour Contribution Notice\n    - A Debt Settlement Statement\n    - B Acknowledgment of Receipt of Debt Settlement Statement\n    - C RFAI: Debt Settlement First Notice\n    - D Commission Debt Settlement Review\n    - E Commission Response TO Debt Settlement Request\n    - F Administrative Termination\n    - G Debt Settlement Plan Amendment\n    - H Disavowal Notice\n    - I Disavowal Response\n    - J Conduit Report\n    - K Termination Approval\n    - L Repeat Non-Filer Notice\n    - M Filing Frequency Change Notice\n    - N Paper Amendment to Electronic Report\n    - O Acknowledgment of Filing Frequency Change\n    - S RFAI: Debt Settlement Second\n    - T Miscellaneous Report TO FEC\n    - V Repeat Violation Notice (441A OR 441B)\n    - P Notice of Paper Filing\n    - R F3L Filing Frequency Change Notice\n    - Q Acknowledgment of F3L Filing Frequency Change\n    - U Unregistered Committee Notice\n',
    })
    .exactOptional(),
  document_type_full: z
    .string()
    .nullable()
    .meta({
      description:
        '\nThe type of document for documents other than reports:\n    - 2 24 Hour Contribution Notice\n    - 4 48 Hour Contribution Notice\n    - A Debt Settlement Statement\n    - B Acknowledgment of Receipt of Debt Settlement Statement\n    - C RFAI: Debt Settlement First Notice\n    - D Commission Debt Settlement Review\n    - E Commission Response TO Debt Settlement Request\n    - F Administrative Termination\n    - G Debt Settlement Plan Amendment\n    - H Disavowal Notice\n    - I Disavowal Response\n    - J Conduit Report\n    - K Termination Approval\n    - L Repeat Non-Filer Notice\n    - M Filing Frequency Change Notice\n    - N Paper Amendment to Electronic Report\n    - O Acknowledgment of Filing Frequency Change\n    - S RFAI: Debt Settlement Second\n    - T Miscellaneous Report TO FEC\n    - V Repeat Violation Notice (441A OR 441B)\n    - P Notice of Paper Filing\n    - R F3L Filing Frequency Change Notice\n    - Q Acknowledgment of F3L Filing Frequency Change\n    - U Unregistered Committee Notice\n',
    })
    .exactOptional(),
  election_year: z.int32().nullable().meta({ description: 'Year of election' }).exactOptional(),
  ending_image_number: z.string().exactOptional(),
  fec_file_id: z.string().exactOptional(),
  fec_url: z.string().exactOptional(),
  file_number: z.int32().nullable().meta({ description: 'Filing ID number' }).exactOptional(),
  form_category: z
    .string()
    .nullable()
    .meta({
      description:
        '\nThe forms filed are categorized based on the nature of the filing:\n    - REPORT F3, F3X, F3P, F3L, F4, F5, F7, F13\n    - NOTICE F5, F24, F6, F9, F10, F11\n    - STATEMENT F1, F2\n    - OTHER F1M, F8, F99, F12, FRQ\n',
    })
    .exactOptional(),
  form_type: z
    .string()
    .nullable()
    .meta({
      description:
        'The form where the underlying data comes from, for example, Form 1 would appear as F1:\n    - F1   Statement of Organization\n    - F1M  Notification of Multicandidate Status\n    - F2   Statement of Candidacy\n    - F3   Report of Receipts and Disbursements for an Authorized Committee\n    - F3P  Report of Receipts and Disbursements by an Authorized Committee of a Candidate for     The Office of President or Vice President\n    - F3L  Report of Contributions Bundled by Lobbyists/Registrants and Lobbyist/Registrant PACs\n    - F3X  Report of Receipts and Disbursements for other than an Authorized Committee\n    - F4   Report of Receipts and Disbursements for a Committee or Organization Supporting a Nomination Convention\n    - F5   Report of Independent Expenditures Made and Contributions Received\n    - F6   48 Hour Notice of Contributions/Loans Received\n    - F7   Report of Communication Costs by Corporations and Membership Organizations\n    - F8   Debt Settlement Plan\n    - F9   24 Hour Notice of Disbursements for Electioneering Communications\n    - F13  Report of Donations Accepted for Inaugural Committee\n    - F99  Miscellaneous Text\n    - FRQ  Request for Additional Information\n',
    })
    .exactOptional(),
  house_personal_funds: z
    .number()
    .nullable()
    .meta({ description: 'House personal funds' })
    .exactOptional(),
  html_url: z
    .string()
    .nullable()
    .meta({ description: '\nHTML link to the filing.\n' })
    .exactOptional(),
  is_amended: z
    .boolean()
    .nullable()
    .meta({
      description:
        '\nFalse indicates that a report is the most recent. True indicates that the report has been superseded by an amendment.\n',
    })
    .exactOptional(),
  means_filed: z
    .string()
    .nullable()
    .meta({ description: 'The method used to file with the FEC, either electronic or on paper.' })
    .exactOptional(),
  most_recent: z
    .boolean()
    .nullable()
    .meta({ description: '\nReport is either new or is the most-recently filed amendment\n' })
    .exactOptional(),
  most_recent_file_number: z.int32().nullable().exactOptional(),
  net_donations: z.number().nullable().meta({ description: 'Net donations' }).exactOptional(),
  office: z
    .string()
    .nullable()
    .meta({ description: 'Federal office candidate runs for: H, S or P' })
    .exactOptional(),
  opposition_personal_funds: z
    .number()
    .nullable()
    .meta({ description: 'Opposition personal funds' })
    .exactOptional(),
  pages: z
    .int32()
    .nullable()
    .meta({ description: '\nNumber of pages in the document\n' })
    .exactOptional(),
  party: z
    .string()
    .nullable()
    .meta({
      description:
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    })
    .exactOptional(),
  pdf_url: z
    .string()
    .nullable()
    .meta({ description: '\npdf link to the filing\n' })
    .exactOptional(),
  previous_file_number: z
    .int32()
    .nullable()
    .meta({ description: '\nPrevious filing ID number\n' })
    .exactOptional(),
  primary_general_indicator: z
    .string()
    .nullable()
    .meta({ description: '\nPrimary general indicator\n' })
    .exactOptional(),
  receipt_date: z.iso
    .date()
    .nullable()
    .meta({ description: 'Date the FEC received the electronic or paper record' })
    .exactOptional(),
  report_type: z
    .string()
    .nullable()
    .meta({
      description:
        'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
    })
    .exactOptional(),
  report_type_full: z.string().exactOptional(),
  report_year: z
    .int32()
    .nullable()
    .meta({
      description:
        '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
    })
    .exactOptional(),
  request_type: z
    .string()
    .nullable()
    .meta({
      description:
        'Requests for additional information (RFAIs) sent to filers. The request type is based on the type of document filed:\n    - 1 Statement of Organization\n    - 2 Report of Receipts and Expenditures (Form 3 and 3X)\n    - 3 Second Notice - Reports\n    - 4 Request for Additional Information\n    - 5 Informational - Reports\n    - 6 Second Notice - Statement of Organization\n    - 7 Failure to File\n    - 8 From Public Disclosure\n    - 9 From Multi Candidate Status\n',
    })
    .exactOptional(),
  senate_personal_funds: z
    .number()
    .nullable()
    .meta({ description: 'Senate personal funds' })
    .exactOptional(),
  state: z
    .string()
    .nullable()
    .meta({ description: 'US state or territory where a candidate runs for office' })
    .exactOptional(),
  sub_id: z.string().exactOptional(),
  total_communication_cost: z
    .number()
    .nullable()
    .meta({ description: 'Total communications cost' })
    .exactOptional(),
  total_disbursements: z
    .number()
    .nullable()
    .meta({ description: 'Total disbursements' })
    .exactOptional(),
  total_independent_expenditures: z
    .number()
    .nullable()
    .meta({ description: 'Total independent expenditures' })
    .exactOptional(),
  total_individual_contributions: z
    .number()
    .nullable()
    .meta({ description: 'Total individual contributions' })
    .exactOptional(),
  total_receipts: z.number().nullable().meta({ description: 'Total receipts' }).exactOptional(),
  treasurer_name: z
    .string()
    .nullable()
    .meta({
      description:
        "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
    })
    .exactOptional(),
  update_date: z.iso
    .date()
    .nullable()
    .meta({ description: 'Date the record was updated' })
    .exactOptional(),
})

export type Filings = z.infer<typeof FilingsSchema>

export const FilingsPageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(FilingsSchema).exactOptional(),
})

export type FilingsPage = z.infer<typeof FilingsPageSchema>

export const IETotalsByCandidateSchema = z.object({
  candidate_id: z.string().exactOptional(),
  cycle: z.int32().exactOptional(),
  support_oppose_indicator: z.string().exactOptional(),
  total: z.number().exactOptional(),
})

export type IETotalsByCandidate = z.infer<typeof IETotalsByCandidateSchema>

export const IETotalsByCandidatePageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(IETotalsByCandidateSchema).exactOptional(),
})

export type IETotalsByCandidatePage = z.infer<typeof IETotalsByCandidatePageSchema>

export const OperationsLogSchema = z.object({
  amendment_indicator: z
    .string()
    .nullable()
    .meta({
      description:
        'Amendent types:\n    -N   new\n    -A   amendment\n    -T   terminated\n    -C   consolidated\n    -M   multi-candidate\n    -S   secondary\n\nNULL might be new or amendment. If amendment indicator is null and the filings is the first or first in a chain treat it as if it was a new. If it is not the first or first in a chain then treat the filing as an amendment.\n',
    })
    .exactOptional(),
  beginning_image_number: z
    .string()
    .nullable()
    .meta({
      description:
        '\nUnique identifier for the electronic or paper report. This number is used to construct\nPDF URLs to the original document.\n',
    })
    .exactOptional(),
  candidate_committee_id: z
    .string()
    .nullable()
    .meta({ description: '\nA unique identifier of the registered filer.\n' })
    .exactOptional(),
  coverage_end_date: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'Ending date of the reporting period' })
    .exactOptional(),
  coverage_start_date: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'Beginning date of the reporting period' })
    .exactOptional(),
  ending_image_number: z
    .string()
    .nullable()
    .meta({
      description:
        'Image number is an unique identifier for each page the electronic or paper report. The last image number corresponds to the image number for the last page of the document.',
    })
    .exactOptional(),
  form_type: z
    .string()
    .nullable()
    .meta({
      description:
        'The form where the underlying data comes from, for example, Form 1 would appear as F1:\n    - F1   Statement of Organization\n    - F1M  Notification of Multicandidate Status\n    - F2   Statement of Candidacy\n    - F3   Report of Receipts and Disbursements for an Authorized Committee\n    - F3P  Report of Receipts and Disbursements by an Authorized Committee of a Candidate for     The Office of President or Vice President\n    - F3L  Report of Contributions Bundled by Lobbyists/Registrants and Lobbyist/Registrant PACs\n    - F3X  Report of Receipts and Disbursements for other than an Authorized Committee\n    - F4   Report of Receipts and Disbursements for a Committee or Organization Supporting a Nomination Convention\n    - F5   Report of Independent Expenditures Made and Contributions Received\n    - F6   48 Hour Notice of Contributions/Loans Received\n    - F7   Report of Communication Costs by Corporations and Membership Organizations\n    - F8   Debt Settlement Plan\n    - F9   24 Hour Notice of Disbursements for Electioneering Communications\n    - F13  Report of Donations Accepted for Inaugural Committee\n    - F99  Miscellaneous Text\n    - FRQ  Request for Additional Information\n',
    })
    .exactOptional(),
  receipt_date: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'Date the FEC received the electronic or paper record' })
    .exactOptional(),
  report_type: z
    .string()
    .nullable()
    .meta({
      description:
        'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
    })
    .exactOptional(),
  report_year: z
    .int32()
    .nullable()
    .meta({
      description:
        '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
    })
    .exactOptional(),
  status_num: z
    .int32()
    .nullable()
    .meta({
      description:
        '\nStatus of the transactional report.\n    -0- Transaction is entered \n          into the system.\n          But not verified.\n    -1- Transaction is verified.\n',
    })
    .exactOptional(),
  sub_id: z
    .int32()
    .meta({ description: '\nA unique identifier of the transactional report.\n' })
    .exactOptional(),
  summary_data_complete_date: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: '\nDate when the report is entered into the database\n' })
    .exactOptional(),
  summary_data_verification_date: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: '\nSame day or a day after the report is loaded in the database\n' })
    .exactOptional(),
  transaction_data_complete_date: z.iso
    .date()
    .nullable()
    .meta({ description: '\nDate when the report is processed completely\n' })
    .exactOptional(),
})

export type OperationsLog = z.infer<typeof OperationsLogSchema>

export const OperationsLogPageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(OperationsLogSchema).exactOptional(),
})

export type OperationsLogPage = z.infer<typeof OperationsLogPageSchema>

export const PresidentialByCandidateSchema = z.object({
  candidate_id: z
    .string()
    .nullable()
    .meta({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n  -P00000001    All candidates\n  -P00000002    Democrasts\n  -P00000003    Republicans\n',
    })
    .exactOptional(),
  candidate_last_name: z
    .string()
    .nullable()
    .meta({ description: '\nCandidate last name\n' })
    .exactOptional(),
  candidate_party_affiliation: z
    .string()
    .nullable()
    .meta({
      description:
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    })
    .exactOptional(),
  contributor_state: z
    .string()
    .max(2)
    .nullable()
    .meta({ description: 'State of contributor' })
    .exactOptional(),
  election_year: z.int32().nullable().meta({ description: 'Year of election' }).exactOptional(),
  net_receipts: z.number().nullable().meta({ description: 'Net contributions' }).exactOptional(),
  rounded_net_receipts: z
    .number()
    .nullable()
    .meta({ description: '\nNet receipts, in millions\n' })
    .exactOptional(),
})

export type PresidentialByCandidate = z.infer<typeof PresidentialByCandidateSchema>

export const PresidentialByCandidatePageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(PresidentialByCandidateSchema).exactOptional(),
})

export type PresidentialByCandidatePage = z.infer<typeof PresidentialByCandidatePageSchema>

export const PresidentialBySizeSchema = z.object({
  candidate_id: z
    .string()
    .max(0)
    .nullable()
    .meta({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n  -P00000001    All candidates\n  -P00000002    Democrasts\n  -P00000003    Republicans\n',
    })
    .exactOptional(),
  contribution_receipt_amount: z
    .number()
    .nullable()
    .meta({ description: '\nContributions received\n' })
    .exactOptional(),
  election_year: z.int32().nullable().meta({ description: 'Year of election' }).exactOptional(),
  size: z
    .int32()
    .nullable()
    .meta({
      description:
        '\nThe total all contributions in the following ranges:\n```\n  -0    $200 and under\n  -200  $200.01 - $499.99\n  -500  $500 - $999.99\n  -1000 $1000 - $1999.99\n  -2000 $2000 +\n```\nUnitemized contributions are included in the `0` category.\n',
    })
    .exactOptional(),
  size_range_id: z
    .int32()
    .nullable()
    .meta({ description: '\nThe total all contributions range id.\n' })
    .exactOptional(),
})

export type PresidentialBySize = z.infer<typeof PresidentialBySizeSchema>

export const PresidentialBySizePageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(PresidentialBySizeSchema).exactOptional(),
})

export type PresidentialBySizePage = z.infer<typeof PresidentialBySizePageSchema>

export const PresidentialByStateSchema = z.object({
  candidate_id: z
    .string()
    .max(0)
    .nullable()
    .meta({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n  -P00000001    All candidates\n  -P00000002    Democrasts\n  -P00000003    Republicans\n',
    })
    .exactOptional(),
  contribution_receipt_amount: z
    .number()
    .nullable()
    .meta({ description: '\nContributions received\n' })
    .exactOptional(),
  contribution_state: z
    .string()
    .max(2)
    .nullable()
    .meta({ description: 'State of contributor' })
    .exactOptional(),
  election_year: z.int32().nullable().meta({ description: 'Year of election' }).exactOptional(),
})

export type PresidentialByState = z.infer<typeof PresidentialByStateSchema>

export const PresidentialByStatePageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(PresidentialByStateSchema).exactOptional(),
})

export type PresidentialByStatePage = z.infer<typeof PresidentialByStatePageSchema>

export const PresidentialCoverageSchema = z.object({
  candidate_id: z
    .string()
    .nullable()
    .meta({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n  -P00000001    All candidates\n  -P00000002    Democrasts\n  -P00000003    Republicans\n',
    })
    .exactOptional(),
  coverage_end_date: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'Ending date of the reporting period' })
    .exactOptional(),
  election_year: z.int32().nullable().meta({ description: 'Year of election' }).exactOptional(),
})

export type PresidentialCoverage = z.infer<typeof PresidentialCoverageSchema>

export const PresidentialCoveragePageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(PresidentialCoverageSchema).exactOptional(),
})

export type PresidentialCoveragePage = z.infer<typeof PresidentialCoveragePageSchema>

export const PresidentialSummarySchema = z.object({
  candidate_contributions_less_repayments: z
    .number()
    .nullable()
    .meta({ description: '\ncandidate contributions less repayments\n' })
    .exactOptional(),
  candidate_id: z
    .string()
    .nullable()
    .meta({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n  -P00000001    All candidates\n  -P00000002    Democrasts\n  -P00000003    Republicans\n',
    })
    .exactOptional(),
  candidate_last_name: z
    .string()
    .nullable()
    .meta({ description: '\nCandidate last name\n' })
    .exactOptional(),
  candidate_name: z
    .string()
    .nullable()
    .meta({ description: 'Name of candidate running for office' })
    .exactOptional(),
  candidate_party_affiliation: z
    .string()
    .nullable()
    .meta({
      description:
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    })
    .exactOptional(),
  cash_on_hand_end: z
    .number()
    .nullable()
    .meta({ description: 'Ending cash balance on the most recent filing' })
    .exactOptional(),
  committee_designation: z
    .string()
    .nullable()
    .meta({
      description:
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
    })
    .exactOptional(),
  committee_id: z
    .string()
    .nullable()
    .meta({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
    })
    .exactOptional(),
  committee_name: z
    .string()
    .nullable()
    .meta({
      description:
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
    })
    .exactOptional(),
  committee_type: z
    .string()
    .nullable()
    .meta({
      description:
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    })
    .exactOptional(),
  debts_owed_by_committee: z
    .number()
    .nullable()
    .meta({ description: 'Debts owed by the committee' })
    .exactOptional(),
  disbursements_less_offsets: z
    .number()
    .nullable()
    .meta({ description: '\ndisbursements less offsets\n' })
    .exactOptional(),
  election_year: z.int32().nullable().meta({ description: 'Year of election' }).exactOptional(),
  exempt_legal_accounting_disbursement: z
    .number()
    .nullable()
    .meta({ description: '\nexempt legal accounting disbursement\n' })
    .exactOptional(),
  federal_funds: z
    .number()
    .nullable()
    .meta({
      description:
        'Federal funds: Public funding of presidential elections means that qualified presidential candidates                 receive federal government funds to pay for the valid expenses of their political campaigns                 in both the primary and general elections.',
    })
    .exactOptional(),
  fundraising_disbursements: z
    .number()
    .nullable()
    .meta({ description: '\nfundraising disbursements\n' })
    .exactOptional(),
  individual_contributions_less_refunds: z
    .number()
    .nullable()
    .meta({ description: '\nindividual contributions less refunds\n' })
    .exactOptional(),
  net_receipts: z
    .number()
    .nullable()
    .meta({ description: '\nContributions received\n' })
    .exactOptional(),
  offsets_to_operating_expenditures: z
    .number()
    .nullable()
    .meta({ description: 'Offsets to operating expenditures' })
    .exactOptional(),
  operating_expenditures: z
    .number()
    .nullable()
    .meta({ description: 'Total operating expenditures' })
    .exactOptional(),
  other_disbursements: z
    .number()
    .nullable()
    .meta({ description: 'Other disbursements' })
    .exactOptional(),
  pac_contributions_less_refunds: z
    .number()
    .nullable()
    .meta({ description: '\npac contributions less refunds\n' })
    .exactOptional(),
  party_contributions_less_refunds: z
    .number()
    .nullable()
    .meta({ description: '\nparty contributions less refunds\n' })
    .exactOptional(),
  repayments_loans_made_by_candidate: z
    .number()
    .nullable()
    .meta({ description: '\nrepayments loans made by candidate\n' })
    .exactOptional(),
  repayments_other_loans: z
    .number()
    .nullable()
    .meta({ description: '\nrepayments other loans\n' })
    .exactOptional(),
  rounded_net_receipts: z
    .number()
    .nullable()
    .meta({ description: '\nNet receipts, in millions\n' })
    .exactOptional(),
  total_contribution_refunds: z
    .number()
    .nullable()
    .meta({ description: '\ntotal contribution refunds\n' })
    .exactOptional(),
  total_loan_repayments_made: z
    .number()
    .nullable()
    .meta({ description: '\ntotal loan repayments made\n' })
    .exactOptional(),
  transfers_from_affiliated_committees: z
    .number()
    .nullable()
    .meta({ description: '\ntransfers from affiliated committees\n' })
    .exactOptional(),
  transfers_to_other_authorized_committees: z
    .number()
    .nullable()
    .meta({ description: '\ntransfers to other authorized committees\n' })
    .exactOptional(),
})

export type PresidentialSummary = z.infer<typeof PresidentialSummarySchema>

export const PresidentialSummaryPageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(PresidentialSummarySchema).exactOptional(),
})

export type PresidentialSummaryPage = z.infer<typeof PresidentialSummaryPageSchema>

export const RadAnalystSchema = z.object({
  analyst_id: z.number().nullable().meta({ description: 'ID of RAD analyst.' }).exactOptional(),
  analyst_short_id: z
    .number()
    .nullable()
    .meta({ description: 'Short ID of RAD analyst.' })
    .exactOptional(),
  assignment_update_date: z.iso
    .date()
    .nullable()
    .meta({ description: 'Date of most recent RAD analyst assignment change' })
    .exactOptional(),
  committee_id: z
    .string()
    .meta({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    }),
  committee_name: z
    .string()
    .max(100)
    .nullable()
    .meta({
      description:
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
    })
    .exactOptional(),
  email: z
    .string()
    .max(100)
    .nullable()
    .meta({ description: 'Email of RAD analyst' })
    .exactOptional(),
  first_name: z
    .string()
    .max(255)
    .nullable()
    .meta({ description: 'Fist name of RAD analyst' })
    .exactOptional(),
  last_name: z
    .string()
    .max(100)
    .nullable()
    .meta({ description: 'Last name of RAD analyst' })
    .exactOptional(),
  rad_branch: z
    .string()
    .max(100)
    .nullable()
    .meta({ description: 'Branch of RAD analyst' })
    .exactOptional(),
  telephone_ext: z
    .number()
    .nullable()
    .meta({ description: 'Telephone extension of RAD analyst' })
    .exactOptional(),
  title: z
    .string()
    .max(100)
    .nullable()
    .meta({ description: 'Title of RAD analyst' })
    .exactOptional(),
})

export type RadAnalyst = z.infer<typeof RadAnalystSchema>

export const RadAnalystPageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(RadAnalystSchema).exactOptional(),
})

export type RadAnalystPage = z.infer<typeof RadAnalystPageSchema>

export const ReportDateSchema = z.object({
  create_date: z.iso
    .date()
    .nullable()
    .meta({ description: 'Date the record was created' })
    .exactOptional(),
  due_date: z.iso.date().nullable().meta({ description: 'Date the report is due' }).exactOptional(),
  report_type: z.string().exactOptional(),
  report_type_full: z.string().exactOptional(),
  report_year: z
    .int32()
    .nullable()
    .meta({
      description:
        '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
    })
    .exactOptional(),
  update_date: z.iso
    .date()
    .nullable()
    .meta({ description: 'Date the record was updated' })
    .exactOptional(),
})

export type ReportDate = z.infer<typeof ReportDateSchema>

export const ReportDatePageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(ReportDateSchema).exactOptional(),
})

export type ReportDatePage = z.infer<typeof ReportDatePageSchema>

export const ReportTypeSchema = z.object({
  report_type: z
    .string()
    .meta({
      description:
        'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
    }),
  report_type_full: z
    .string()
    .nullable()
    .meta({
      description:
        'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
    })
    .exactOptional(),
})

export type ReportType = z.infer<typeof ReportTypeSchema>

export const ScheduleASchema = z.object({
  amendment_indicator: z.string().nullable().exactOptional(),
  amendment_indicator_desc: z.string().nullable().exactOptional(),
  back_reference_schedule_name: z.string().nullable().exactOptional(),
  back_reference_transaction_id: z.string().nullable().exactOptional(),
  candidate_first_name: z.string().nullable().exactOptional(),
  candidate_id: z
    .string()
    .nullable()
    .meta({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
    })
    .exactOptional(),
  candidate_last_name: z.string().nullable().exactOptional(),
  candidate_middle_name: z.string().nullable().exactOptional(),
  candidate_name: z
    .string()
    .nullable()
    .meta({ description: 'Name of candidate running for office' })
    .exactOptional(),
  candidate_office: z.string().nullable().exactOptional(),
  candidate_office_district: z
    .string()
    .nullable()
    .meta({
      description:
        'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
    })
    .exactOptional(),
  candidate_office_full: z.string().nullable().exactOptional(),
  candidate_office_state: z.string().nullable().exactOptional(),
  candidate_office_state_full: z.string().nullable().exactOptional(),
  candidate_prefix: z.string().nullable().exactOptional(),
  candidate_suffix: z.string().nullable().exactOptional(),
  committee: CommitteeHistorySchema.exactOptional(),
  committee_id: z
    .string()
    .nullable()
    .meta({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    })
    .exactOptional(),
  committee_name: z
    .string()
    .nullable()
    .meta({
      description:
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
    })
    .exactOptional(),
  conduit_committee_city: z.string().nullable().exactOptional(),
  conduit_committee_id: z.string().nullable().exactOptional(),
  conduit_committee_name: z.string().nullable().exactOptional(),
  conduit_committee_state: z.string().nullable().exactOptional(),
  conduit_committee_street1: z.string().nullable().exactOptional(),
  conduit_committee_street2: z.string().nullable().exactOptional(),
  conduit_committee_zip: z.int32().nullable().exactOptional(),
  contribution_receipt_amount: z.number().exactOptional(),
  contribution_receipt_date: z.iso.date().nullable().exactOptional(),
  contributor: CommitteeHistorySchema.exactOptional(),
  contributor_aggregate_ytd: z.number().exactOptional(),
  contributor_city: z
    .string()
    .nullable()
    .meta({ description: 'City of contributor' })
    .exactOptional(),
  contributor_employer: z
    .string()
    .nullable()
    .meta({
      description:
        'Employer of contributor, filers need to make an effort to gather this information',
    })
    .exactOptional(),
  contributor_first_name: z.string().nullable().exactOptional(),
  contributor_id: z
    .string()
    .nullable()
    .meta({
      description:
        'The FEC identifier should be represented here if the contributor is registered with the FEC.',
    })
    .exactOptional(),
  contributor_last_name: z.string().nullable().exactOptional(),
  contributor_middle_name: z.string().nullable().exactOptional(),
  contributor_name: z
    .string()
    .nullable()
    .meta({ description: 'Name of contributor' })
    .exactOptional(),
  contributor_occupation: z
    .string()
    .nullable()
    .meta({
      description:
        'Occupation of contributor, filers need to make an effort to gather this information',
    })
    .exactOptional(),
  contributor_prefix: z.string().nullable().exactOptional(),
  contributor_state: z
    .string()
    .nullable()
    .meta({ description: 'State of contributor' })
    .exactOptional(),
  contributor_street_1: z.string().nullable().exactOptional(),
  contributor_street_2: z.string().nullable().exactOptional(),
  contributor_suffix: z.string().nullable().exactOptional(),
  contributor_zip: z
    .string()
    .nullable()
    .meta({ description: 'Zip code of contributor' })
    .exactOptional(),
  donor_committee_name: z.string().nullable().exactOptional(),
  election_type: z.string().nullable().exactOptional(),
  election_type_full: z.string().nullable().exactOptional(),
  entity_type: z.string().nullable().exactOptional(),
  entity_type_desc: z.string().nullable().exactOptional(),
  fec_election_type_desc: z.string().nullable().exactOptional(),
  fec_election_year: z.string().nullable().exactOptional(),
  file_number: z.int32().nullable().exactOptional(),
  filing_form: z.string().nullable().exactOptional(),
  image_number: z.string().exactOptional(),
  increased_limit: z.string().nullable().exactOptional(),
  is_individual: z.boolean().nullable().exactOptional(),
  line_number: z.string().nullable().exactOptional(),
  line_number_label: z.string().nullable().exactOptional(),
  link_id: z.int32().nullable().exactOptional(),
  load_date: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  memo_code: z.string().nullable().exactOptional(),
  memo_code_full: z.string().nullable().exactOptional(),
  memo_text: z.string().nullable().exactOptional(),
  memoed_subtotal: z.boolean().exactOptional(),
  national_committee_nonfederal_account: z.string().nullable().exactOptional(),
  original_sub_id: z.string().exactOptional(),
  pdf_url: z.string().nullable().exactOptional(),
  receipt_type: z.string().nullable().exactOptional(),
  receipt_type_desc: z.string().nullable().exactOptional(),
  receipt_type_full: z.string().nullable().exactOptional(),
  recipient_committee_designation: z.string().max(1).nullable().exactOptional(),
  recipient_committee_org_type: z.string().max(1).nullable().exactOptional(),
  recipient_committee_type: z.string().max(1).nullable().exactOptional(),
  report_type: z
    .string()
    .nullable()
    .meta({
      description:
        'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
    })
    .exactOptional(),
  report_year: z
    .int32()
    .nullable()
    .meta({
      description:
        '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
    })
    .exactOptional(),
  schedule_type: z.string().nullable().exactOptional(),
  schedule_type_full: z.string().nullable().exactOptional(),
  sub_id: z.string().exactOptional(),
  transaction_id: z.string().nullable().exactOptional(),
  two_year_transaction_period: z
    .int32()
    .nullable()
    .meta({
      description:
        '\nThis is a two-year period that is derived from the year a transaction took place in the\nItemized Schedule A and Schedule B tables. In cases where we have the date of the transaction\n(contribution_receipt_date in schedules/schedule_a, disbursement_date in schedules/schedule_b)\nthe two_year_transaction_period is named after the ending, even-numbered year. If we do not\nhave the date  of the transaction, we fall back to using the report year (report_year in both\ntables) instead,  making the same cycle adjustment as necessary. If no transaction year is\nspecified, the results default to the most current cycle.\n',
    })
    .exactOptional(),
  unused_contbr_id: z.string().nullable().exactOptional(),
})

export type ScheduleA = z.infer<typeof ScheduleASchema>

export const ScheduleAByEmployerSchema = z.object({
  committee_id: z
    .string()
    .meta({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    }),
  count: z
    .int32()
    .nullable()
    .meta({ description: '\nNumber of records making up the total.\n' })
    .exactOptional(),
  cycle: z
    .int32()
    .meta({
      description:
        '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
    }),
  employer: z
    .string()
    .meta({ description: "Employer of contributor as reported on the committee's filing" }),
  total: z.number().nullable().meta({ description: 'Sum of transactions' }).exactOptional(),
})

export type ScheduleAByEmployer = z.infer<typeof ScheduleAByEmployerSchema>

export const ScheduleAByEmployerPageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(ScheduleAByEmployerSchema).exactOptional(),
})

export type ScheduleAByEmployerPage = z.infer<typeof ScheduleAByEmployerPageSchema>

export const ScheduleAByOccupationSchema = z.object({
  committee_id: z
    .string()
    .meta({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    }),
  count: z
    .int32()
    .nullable()
    .meta({ description: '\nNumber of records making up the total.\n' })
    .exactOptional(),
  cycle: z
    .int32()
    .meta({
      description:
        '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
    }),
  occupation: z
    .string()
    .meta({ description: "Occupation of contributor as reported on the committee's filing" }),
  total: z.number().nullable().meta({ description: 'Sum of transactions' }).exactOptional(),
})

export type ScheduleAByOccupation = z.infer<typeof ScheduleAByOccupationSchema>

export const ScheduleAByOccupationPageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(ScheduleAByOccupationSchema).exactOptional(),
})

export type ScheduleAByOccupationPage = z.infer<typeof ScheduleAByOccupationPageSchema>

export const ScheduleABySizeSchema = z.object({
  committee_id: z
    .string()
    .meta({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    }),
  count: z
    .int32()
    .nullable()
    .meta({ description: '\nNumber of records making up the total.\n' })
    .exactOptional(),
  cycle: z
    .int32()
    .meta({
      description:
        '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
    }),
  size: z.int32(),
  total: z.number().nullable().meta({ description: 'Sum of transactions' }).exactOptional(),
})

export type ScheduleABySize = z.infer<typeof ScheduleABySizeSchema>

export const ScheduleABySizeCandidateSchema = z.object({
  candidate_id: z.string().exactOptional(),
  count: z.int32().exactOptional(),
  cycle: z.int32().exactOptional(),
  size: z.int32().exactOptional(),
  total: z.number().exactOptional(),
})

export type ScheduleABySizeCandidate = z.infer<typeof ScheduleABySizeCandidateSchema>

export const ScheduleABySizeCandidatePageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(ScheduleABySizeCandidateSchema).exactOptional(),
})

export type ScheduleABySizeCandidatePage = z.infer<typeof ScheduleABySizeCandidatePageSchema>

export const ScheduleABySizePageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(ScheduleABySizeSchema).exactOptional(),
})

export type ScheduleABySizePage = z.infer<typeof ScheduleABySizePageSchema>

export const ScheduleAByStateSchema = z.object({
  committee_id: z
    .string()
    .meta({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    }),
  count: z
    .int32()
    .nullable()
    .meta({ description: '\nNumber of records making up the total.\n' })
    .exactOptional(),
  cycle: z
    .int32()
    .meta({
      description:
        '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
    }),
  state: z.string().meta({ description: 'US state or territory' }),
  state_full: z.string().meta({ description: 'US state or territory' }),
  total: z.number().nullable().meta({ description: 'Sum of transactions' }).exactOptional(),
})

export type ScheduleAByState = z.infer<typeof ScheduleAByStateSchema>

export const ScheduleAByStateCandidateSchema = z.object({
  candidate_id: z.string().exactOptional(),
  count: z.int32().exactOptional(),
  cycle: z.int32().exactOptional(),
  state: z.string().exactOptional(),
  state_full: z.string().exactOptional(),
  total: z.number().exactOptional(),
})

export type ScheduleAByStateCandidate = z.infer<typeof ScheduleAByStateCandidateSchema>

export const ScheduleAByStateCandidatePageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(ScheduleAByStateCandidateSchema).exactOptional(),
})

export type ScheduleAByStateCandidatePage = z.infer<typeof ScheduleAByStateCandidatePageSchema>

export const ScheduleAByStatePageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(ScheduleAByStateSchema).exactOptional(),
})

export type ScheduleAByStatePage = z.infer<typeof ScheduleAByStatePageSchema>

export const ScheduleAByStateRecipientTotalsSchema = z.object({
  committee_type: z
    .string()
    .nullable()
    .meta({
      description:
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    })
    .exactOptional(),
  committee_type_full: z
    .string()
    .nullable()
    .meta({
      description:
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    })
    .exactOptional(),
  count: z
    .int32()
    .nullable()
    .meta({ description: 'Number of records making up the total.' })
    .exactOptional(),
  cycle: z
    .int32()
    .nullable()
    .meta({
      description:
        '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
    })
    .exactOptional(),
  state: z.string().nullable().meta({ description: 'US state or territory' }).exactOptional(),
  state_full: z.string().nullable().meta({ description: 'US state or territory' }).exactOptional(),
  total: z.number().nullable().meta({ description: 'The calculated total.' }).exactOptional(),
})

export type ScheduleAByStateRecipientTotals = z.infer<typeof ScheduleAByStateRecipientTotalsSchema>

export const ScheduleAByStateRecipientTotalsPageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(ScheduleAByStateRecipientTotalsSchema).exactOptional(),
})

export type ScheduleAByStateRecipientTotalsPage = z.infer<
  typeof ScheduleAByStateRecipientTotalsPageSchema
>

export const ScheduleAByZipSchema = z.object({
  committee_id: z
    .string()
    .meta({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    }),
  count: z
    .int32()
    .nullable()
    .meta({ description: '\nNumber of records making up the total.\n' })
    .exactOptional(),
  cycle: z
    .int32()
    .meta({
      description:
        '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
    }),
  state: z.string().nullable().meta({ description: 'US state or territory' }).exactOptional(),
  state_full: z.string().nullable().meta({ description: 'US state or territory' }).exactOptional(),
  total: z.number().nullable().meta({ description: 'Sum of transactions' }).exactOptional(),
  zip: z.string(),
})

export type ScheduleAByZip = z.infer<typeof ScheduleAByZipSchema>

export const ScheduleAByZipPageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(ScheduleAByZipSchema).exactOptional(),
})

export type ScheduleAByZipPage = z.infer<typeof ScheduleAByZipPageSchema>

export const ScheduleAEfileSchema = z.object({
  amendment_indicator: z.string().nullable().exactOptional(),
  back_reference_schedule_name: z.string().nullable().exactOptional(),
  back_reference_transaction_id: z.string().nullable().exactOptional(),
  beginning_image_number: z.string().exactOptional(),
  committee: CommitteeHistorySchema.exactOptional(),
  committee_id: z
    .string()
    .nullable()
    .meta({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    })
    .exactOptional(),
  conduit_committee_city: z.string().nullable().exactOptional(),
  conduit_committee_id: z.string().nullable().exactOptional(),
  conduit_committee_name: z.string().nullable().exactOptional(),
  conduit_committee_state: z.string().nullable().exactOptional(),
  conduit_committee_street1: z.string().nullable().exactOptional(),
  conduit_committee_street2: z.string().nullable().exactOptional(),
  conduit_committee_zip: z.int32().nullable().exactOptional(),
  contribution_receipt_amount: z.number().nullable().exactOptional(),
  contribution_receipt_date: z.iso.date().nullable().exactOptional(),
  contributor_aggregate_ytd: z.number().nullable().exactOptional(),
  contributor_city: z
    .string()
    .nullable()
    .meta({ description: 'City of contributor' })
    .exactOptional(),
  contributor_employer: z
    .string()
    .nullable()
    .meta({
      description:
        'Employer of contributor, filers need to make an effort to gather this information',
    })
    .exactOptional(),
  contributor_first_name: z.string().nullable().exactOptional(),
  contributor_last_name: z.string().nullable().exactOptional(),
  contributor_middle_name: z.string().nullable().exactOptional(),
  contributor_name: z.string().exactOptional(),
  contributor_occupation: z
    .string()
    .nullable()
    .meta({
      description:
        'Occupation of contributor, filers need to make an effort to gather this information',
    })
    .exactOptional(),
  contributor_prefix: z.string().nullable().exactOptional(),
  contributor_state: z
    .string()
    .nullable()
    .meta({ description: 'State of contributor' })
    .exactOptional(),
  contributor_suffix: z.string().nullable().exactOptional(),
  contributor_zip: z
    .string()
    .nullable()
    .meta({ description: 'Zip code of contributor' })
    .exactOptional(),
  csv_url: z.string().exactOptional(),
  cycle: z.int32().exactOptional(),
  entity_type: z.string().nullable().exactOptional(),
  fec_election_type_desc: z.string().exactOptional(),
  fec_url: z.string().exactOptional(),
  file_number: z.int32(),
  filing: EFilingsSchema.exactOptional(),
  image_number: z
    .string()
    .nullable()
    .meta({
      description:
        '\nAn unique identifier for each page where the electronic or paper filing is reported.\n',
    })
    .exactOptional(),
  line_number: z.string().nullable().exactOptional(),
  load_timestamp: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  memo_code: z.string().nullable().exactOptional(),
  memo_text: z.string().nullable().exactOptional(),
  pdf_url: z.string().exactOptional(),
  pgo: z.string().nullable().exactOptional(),
  related_line_number: z.int32(),
  report_type: z.string().exactOptional(),
  transaction_id: z.string().nullable().exactOptional(),
})

export type ScheduleAEfile = z.infer<typeof ScheduleAEfileSchema>

export const ScheduleAEfilePageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(ScheduleAEfileSchema).exactOptional(),
})

export type ScheduleAEfilePage = z.infer<typeof ScheduleAEfilePageSchema>

export const ScheduleAPageSchema = z.object({
  pagination: SeekInfoSchema.exactOptional(),
  results: z.array(ScheduleASchema).exactOptional(),
})

export type ScheduleAPage = z.infer<typeof ScheduleAPageSchema>

export const ScheduleBSchema = z.object({
  amendment_indicator: z.string().nullable().exactOptional(),
  amendment_indicator_desc: z.string().nullable().exactOptional(),
  back_reference_schedule_id: z.string().nullable().exactOptional(),
  back_reference_transaction_id: z.string().nullable().exactOptional(),
  beneficiary_committee_name: z.string().nullable().exactOptional(),
  candidate_first_name: z.string().nullable().exactOptional(),
  candidate_id: z
    .string()
    .nullable()
    .meta({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
    })
    .exactOptional(),
  candidate_last_name: z.string().nullable().exactOptional(),
  candidate_middle_name: z.string().nullable().exactOptional(),
  candidate_name: z
    .string()
    .nullable()
    .meta({ description: 'Name of candidate running for office' })
    .exactOptional(),
  candidate_office: z.string().nullable().exactOptional(),
  candidate_office_description: z.string().nullable().exactOptional(),
  candidate_office_district: z.string().nullable().exactOptional(),
  candidate_office_state: z.string().nullable().exactOptional(),
  candidate_office_state_full: z.string().nullable().exactOptional(),
  candidate_prefix: z.string().nullable().exactOptional(),
  candidate_suffix: z.string().nullable().exactOptional(),
  category_code: z.string().nullable().exactOptional(),
  category_code_full: z.string().nullable().exactOptional(),
  comm_dt: z.iso.date().nullable().exactOptional(),
  committee: CommitteeHistorySchema.exactOptional(),
  committee_id: z
    .string()
    .nullable()
    .meta({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    })
    .exactOptional(),
  conduit_committee_city: z.string().nullable().exactOptional(),
  conduit_committee_name: z.string().nullable().exactOptional(),
  conduit_committee_state: z.string().nullable().exactOptional(),
  conduit_committee_street1: z.string().nullable().exactOptional(),
  conduit_committee_street2: z.string().nullable().exactOptional(),
  conduit_committee_zip: z.int32().nullable().exactOptional(),
  disbursement_amount: z.number().nullable().exactOptional(),
  disbursement_date: z.iso.date().nullable().exactOptional(),
  disbursement_description: z.string().nullable().exactOptional(),
  disbursement_purpose_category: z.string().nullable().exactOptional(),
  disbursement_type: z.string().nullable().exactOptional(),
  disbursement_type_description: z.string().nullable().exactOptional(),
  election_type: z.string().nullable().exactOptional(),
  election_type_full: z.string().nullable().exactOptional(),
  entity_type: z.string().nullable().exactOptional(),
  entity_type_desc: z.string().nullable().exactOptional(),
  fec_election_type_desc: z.string().nullable().exactOptional(),
  fec_election_year: z.string().nullable().exactOptional(),
  file_number: z.int32().nullable().exactOptional(),
  filing_form: z.string().nullable().exactOptional(),
  image_number: z.string().exactOptional(),
  line_number: z.string().nullable().exactOptional(),
  line_number_label: z.string().nullable().exactOptional(),
  link_id: z.int32().nullable().exactOptional(),
  load_date: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  memo_code: z.string().nullable().exactOptional(),
  memo_code_full: z.string().nullable().exactOptional(),
  memo_text: z.string().nullable().exactOptional(),
  memoed_subtotal: z.boolean().exactOptional(),
  national_committee_nonfederal_account: z.string().nullable().exactOptional(),
  original_sub_id: z.string().exactOptional(),
  payee_employer: z.string().nullable().exactOptional(),
  payee_first_name: z.string().nullable().exactOptional(),
  payee_last_name: z.string().nullable().exactOptional(),
  payee_middle_name: z.string().nullable().exactOptional(),
  payee_occupation: z.string().nullable().exactOptional(),
  payee_prefix: z.string().nullable().exactOptional(),
  payee_suffix: z.string().nullable().exactOptional(),
  pdf_url: z.string().nullable().exactOptional(),
  recipient_city: z.string().nullable().exactOptional(),
  recipient_committee: CommitteeHistorySchema.exactOptional(),
  recipient_committee_id: z.string().nullable().exactOptional(),
  recipient_name: z.string().nullable().exactOptional(),
  recipient_state: z.string().nullable().exactOptional(),
  recipient_zip: z.string().nullable().exactOptional(),
  ref_disp_excess_flg: z.string().nullable().exactOptional(),
  report_type: z
    .string()
    .nullable()
    .meta({
      description:
        'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
    })
    .exactOptional(),
  report_year: z
    .int32()
    .nullable()
    .meta({
      description:
        '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
    })
    .exactOptional(),
  schedule_type: z.string().nullable().exactOptional(),
  schedule_type_full: z.string().nullable().exactOptional(),
  semi_annual_bundled_refund: z.number().nullable().exactOptional(),
  spender_committee_designation: z.string().max(1).nullable().exactOptional(),
  spender_committee_org_type: z.string().max(1).nullable().exactOptional(),
  spender_committee_type: z.string().max(1).nullable().exactOptional(),
  sub_id: z.string().exactOptional(),
  transaction_id: z.string().nullable().exactOptional(),
  two_year_transaction_period: z
    .int32()
    .nullable()
    .meta({
      description:
        '\nThis is a two-year period that is derived from the year a transaction took place in the\nItemized Schedule A and Schedule B tables. In cases where we have the date of the transaction\n(contribution_receipt_date in schedules/schedule_a, disbursement_date in schedules/schedule_b)\nthe two_year_transaction_period is named after the ending, even-numbered year. If we do not\nhave the date  of the transaction, we fall back to using the report year (report_year in both\ntables) instead,  making the same cycle adjustment as necessary. If no transaction year is\nspecified, the results default to the most current cycle.\n',
    })
    .exactOptional(),
  unused_recipient_committee_id: z.string().nullable().exactOptional(),
})

export type ScheduleB = z.infer<typeof ScheduleBSchema>

export const ScheduleBByPurposeSchema = z.object({
  committee_id: z
    .string()
    .meta({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    }),
  count: z
    .int32()
    .nullable()
    .meta({ description: '\nNumber of records making up the total.\n' })
    .exactOptional(),
  cycle: z
    .int32()
    .meta({
      description:
        '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
    }),
  memo_count: z
    .int32()
    .nullable()
    .meta({ description: '\nNumber of records making up the total.\n' })
    .exactOptional(),
  memo_total: z
    .number()
    .nullable()
    .meta({ description: '\nSchedule B disbursements aggregated by memoed items only\n' })
    .exactOptional(),
  purpose: z.string().meta({ description: 'Purpose of the expenditure' }),
  total: z
    .number()
    .nullable()
    .meta({ description: '\nSchedule B disbursements aggregated by non-memoed items only\n' })
    .exactOptional(),
})

export type ScheduleBByPurpose = z.infer<typeof ScheduleBByPurposeSchema>

export const ScheduleBByPurposePageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(ScheduleBByPurposeSchema).exactOptional(),
})

export type ScheduleBByPurposePage = z.infer<typeof ScheduleBByPurposePageSchema>

export const ScheduleBByRecipientSchema = z.object({
  committee_id: z
    .string()
    .meta({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    }),
  committee_total_disbursements: z
    .number()
    .nullable()
    .meta({ description: 'Disbursements' })
    .exactOptional(),
  count: z
    .int32()
    .nullable()
    .meta({ description: '\nNumber of records making up the total.\n' })
    .exactOptional(),
  cycle: z
    .int32()
    .meta({
      description:
        '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
    }),
  memo_count: z
    .int32()
    .nullable()
    .meta({ description: '\nNumber of records making up the total.\n' })
    .exactOptional(),
  memo_total: z
    .number()
    .nullable()
    .meta({ description: '\nSchedule B disbursements aggregated by memoed items only\n' })
    .exactOptional(),
  recipient_disbursement_percent: z.number().exactOptional(),
  recipient_name: z.string().meta({ description: 'Name of the entity receiving the disbursement' }),
  total: z
    .number()
    .nullable()
    .meta({ description: '\nSchedule B disbursements aggregated by non-memoed items only\n' })
    .exactOptional(),
})

export type ScheduleBByRecipient = z.infer<typeof ScheduleBByRecipientSchema>

export const ScheduleBByRecipientIDSchema = z.object({
  committee_id: z
    .string()
    .meta({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    }),
  committee_name: z.string().exactOptional(),
  count: z
    .int32()
    .nullable()
    .meta({ description: '\nNumber of records making up the total.\n' })
    .exactOptional(),
  cycle: z
    .int32()
    .meta({
      description:
        '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
    }),
  memo_count: z
    .int32()
    .nullable()
    .meta({ description: '\nNumber of records making up the total.\n' })
    .exactOptional(),
  memo_total: z
    .number()
    .nullable()
    .meta({ description: '\nSchedule B disbursements aggregated by memoed items only\n' })
    .exactOptional(),
  recipient_id: z
    .string()
    .meta({
      description:
        'The FEC identifier should be represented here if the entity receiving the disbursement is registered with the FEC.',
    }),
  recipient_name: z.string().exactOptional(),
  total: z
    .number()
    .nullable()
    .meta({ description: '\nSchedule B disbursements aggregated by non-memoed items only\n' })
    .exactOptional(),
})

export type ScheduleBByRecipientID = z.infer<typeof ScheduleBByRecipientIDSchema>

export const ScheduleBByRecipientIDPageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(ScheduleBByRecipientIDSchema).exactOptional(),
})

export type ScheduleBByRecipientIDPage = z.infer<typeof ScheduleBByRecipientIDPageSchema>

export const ScheduleBByRecipientPageSchema = z.object({
  pagination: SeekInfoSchema.exactOptional(),
  results: z.array(ScheduleBByRecipientSchema).exactOptional(),
})

export type ScheduleBByRecipientPage = z.infer<typeof ScheduleBByRecipientPageSchema>

export const ScheduleBEfileSchema = z.object({
  amendment_indicator: z.string().nullable().exactOptional(),
  back_reference_schedule_name: z.string().nullable().exactOptional(),
  back_reference_transaction_id: z.string().nullable().exactOptional(),
  beginning_image_number: z.string().exactOptional(),
  beneficiary_committee_name: z.string().nullable().exactOptional(),
  candidate_office: z.string().nullable().exactOptional(),
  candidate_office_district: z.string().nullable().exactOptional(),
  committee: CommitteeHistorySchema.exactOptional(),
  committee_id: z
    .string()
    .nullable()
    .meta({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    })
    .exactOptional(),
  csv_url: z.string().exactOptional(),
  disbursement_amount: z.number().nullable().exactOptional(),
  disbursement_date: z.iso.date().nullable().exactOptional(),
  disbursement_description: z.string().nullable().exactOptional(),
  disbursement_type: z.string().nullable().exactOptional(),
  entity_type: z.string().nullable().exactOptional(),
  fec_url: z.string().exactOptional(),
  file_number: z.int32(),
  filing: EFilingsSchema.exactOptional(),
  image_number: z
    .string()
    .nullable()
    .meta({
      description:
        '\nAn unique identifier for each page where the electronic or paper filing is reported.\n',
    })
    .exactOptional(),
  is_notice: z.boolean().exactOptional(),
  line_number: z.string().nullable().exactOptional(),
  load_timestamp: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  memo_code: z.string().nullable().exactOptional(),
  memo_text: z.string().nullable().exactOptional(),
  payee_name: z.string().exactOptional(),
  pdf_url: z.string().exactOptional(),
  recipient_city: z.string().nullable().exactOptional(),
  recipient_name: z.string().nullable().exactOptional(),
  recipient_prefix: z.string().nullable().exactOptional(),
  recipient_state: z.string().nullable().exactOptional(),
  recipient_suffix: z.string().nullable().exactOptional(),
  recipient_zip: z.string().nullable().exactOptional(),
  related_line_number: z.int32(),
  report_type: z.string().exactOptional(),
  semi_annual_bundled_refund: z.int32().nullable().exactOptional(),
  transaction_id: z.string().nullable().exactOptional(),
})

export type ScheduleBEfile = z.infer<typeof ScheduleBEfileSchema>

export const ScheduleBEfilePageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(ScheduleBEfileSchema).exactOptional(),
})

export type ScheduleBEfilePage = z.infer<typeof ScheduleBEfilePageSchema>

export const ScheduleBPageSchema = z.object({
  pagination: SeekInfoSchema.exactOptional(),
  results: z.array(ScheduleBSchema).exactOptional(),
})

export type ScheduleBPage = z.infer<typeof ScheduleBPageSchema>

export const ScheduleESchema = z.object({
  action_code: z.string().nullable().exactOptional(),
  action_code_full: z.string().nullable().exactOptional(),
  amendment_indicator: z
    .string()
    .nullable()
    .meta({
      description:
        'Amendent types:\n    -N   new\n    -A   amendment\n    -T   terminated\n    -C   consolidated\n    -M   multi-candidate\n    -S   secondary\n\nNULL might be new or amendment. If amendment indicator is null and the filings is the first or first in a chain treat it as if it was a new. If it is not the first or first in a chain then treat the filing as an amendment.\n',
    })
    .exactOptional(),
  amendment_number: z
    .int32()
    .nullable()
    .meta({ description: '\nNumber of times the report has been amended.\n' })
    .exactOptional(),
  back_reference_schedule_name: z.string().nullable().exactOptional(),
  back_reference_transaction_id: z.string().nullable().exactOptional(),
  candidate: z.string().nullable().exactOptional(),
  candidate_first_name: z.string().nullable().exactOptional(),
  candidate_id: z.string().nullable().exactOptional(),
  candidate_last_name: z.string().nullable().exactOptional(),
  candidate_middle_name: z.string().nullable().exactOptional(),
  candidate_name: z
    .string()
    .nullable()
    .meta({ description: 'Name of candidate running for office' })
    .exactOptional(),
  candidate_office: z
    .string()
    .nullable()
    .meta({ description: 'Federal office candidate runs for: H, S or P' })
    .exactOptional(),
  candidate_office_district: z
    .string()
    .nullable()
    .meta({
      description:
        'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
    })
    .exactOptional(),
  candidate_office_state: z
    .string()
    .nullable()
    .meta({ description: 'US state or territory' })
    .exactOptional(),
  candidate_party: z
    .string()
    .nullable()
    .meta({
      description:
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    })
    .exactOptional(),
  candidate_prefix: z.string().nullable().exactOptional(),
  candidate_suffix: z.string().nullable().exactOptional(),
  category_code: z.string().nullable().exactOptional(),
  category_code_full: z.string().nullable().exactOptional(),
  committee: CommitteeHistorySchema.exactOptional(),
  committee_id: z
    .string()
    .nullable()
    .meta({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    })
    .exactOptional(),
  conduit_committee_city: z.string().nullable().exactOptional(),
  conduit_committee_id: z.string().nullable().exactOptional(),
  conduit_committee_name: z.string().nullable().exactOptional(),
  conduit_committee_state: z.string().nullable().exactOptional(),
  conduit_committee_street1: z.string().nullable().exactOptional(),
  conduit_committee_street2: z.string().nullable().exactOptional(),
  conduit_committee_zip: z.int32().nullable().exactOptional(),
  dissemination_date: z.iso.date().nullable().exactOptional(),
  election_type: z
    .string()
    .nullable()
    .meta({ description: 'Election type \nConvention, Primary,\nGeneral, Special,\nRunoff etc.\n' })
    .exactOptional(),
  election_type_full: z
    .string()
    .nullable()
    .meta({ description: 'Election type \nConvention, Primary,\nGeneral, Special,\nRunoff etc.\n' })
    .exactOptional(),
  expenditure_amount: z.number().exactOptional(),
  expenditure_date: z.iso.date().nullable().exactOptional(),
  expenditure_description: z.string().nullable().exactOptional(),
  file_number: z.int32().nullable().exactOptional(),
  filer_first_name: z.string().nullable().exactOptional(),
  filer_last_name: z.string().nullable().exactOptional(),
  filer_middle_name: z.string().nullable().exactOptional(),
  filer_prefix: z.string().nullable().exactOptional(),
  filer_suffix: z.string().nullable().exactOptional(),
  filing_date: z.iso.date().nullable().exactOptional(),
  filing_form: z.string().nullable().exactOptional(),
  image_number: z.string().exactOptional(),
  independent_sign_date: z.iso.date().nullable().exactOptional(),
  independent_sign_name: z.string().nullable().exactOptional(),
  is_notice: z.boolean().nullable().exactOptional(),
  line_number: z.string().nullable().exactOptional(),
  link_id: z.int32().nullable().exactOptional(),
  memo_code: z.string().nullable().exactOptional(),
  memo_code_full: z.string().nullable().exactOptional(),
  memo_text: z.string().nullable().exactOptional(),
  memoed_subtotal: z.boolean().exactOptional(),
  most_recent: z
    .boolean()
    .nullable()
    .meta({ description: '\nReport is either new or is the most-recently filed amendment\n' })
    .exactOptional(),
  notary_commission_expiration_date: z.iso.date().nullable().exactOptional(),
  notary_sign_date: z.iso.date().nullable().exactOptional(),
  notary_sign_name: z.string().nullable().exactOptional(),
  office_total_ytd: z.number().exactOptional(),
  original_sub_id: z.string().exactOptional(),
  payee_city: z.string().nullable().exactOptional(),
  payee_first_name: z.string().nullable().exactOptional(),
  payee_last_name: z.string().nullable().exactOptional(),
  payee_middle_name: z.string().nullable().exactOptional(),
  payee_name: z.string().nullable().exactOptional(),
  payee_prefix: z.string().nullable().exactOptional(),
  payee_state: z.string().nullable().exactOptional(),
  payee_street_1: z.string().nullable().exactOptional(),
  payee_street_2: z.string().nullable().exactOptional(),
  payee_suffix: z.string().nullable().exactOptional(),
  payee_zip: z.string().nullable().exactOptional(),
  pdf_url: z.string().nullable().exactOptional(),
  previous_file_number: z.int32().nullable().exactOptional(),
  report_type: z
    .string()
    .nullable()
    .meta({
      description:
        'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
    })
    .exactOptional(),
  report_year: z
    .int32()
    .nullable()
    .meta({
      description:
        '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
    })
    .exactOptional(),
  schedule_type: z.string().nullable().exactOptional(),
  schedule_type_full: z.string().nullable().exactOptional(),
  sub_id: z.string().exactOptional(),
  support_oppose_indicator: z.string().nullable().exactOptional(),
  transaction_id: z.string().nullable().exactOptional(),
})

export type ScheduleE = z.infer<typeof ScheduleESchema>

export const ScheduleEByCandidateSchema = z.object({
  candidate_id: z.string().exactOptional(),
  candidate_name: z.string().exactOptional(),
  committee_id: z.string().exactOptional(),
  committee_name: z.string().exactOptional(),
  count: z
    .int32()
    .nullable()
    .meta({ description: '\nNumber of records making up the total.\n' })
    .exactOptional(),
  cycle: z
    .int32()
    .meta({
      description:
        '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
    }),
  support_oppose_indicator: z
    .string()
    .meta({
      description:
        'Explains if the money was spent in order to support or oppose a candidate or candidates. (Coded S or O for support or oppose.) This indicator applies to independent expenditures and communication costs.',
    }),
  total: z.number().nullable().meta({ description: 'Sum of transactions' }).exactOptional(),
})

export type ScheduleEByCandidate = z.infer<typeof ScheduleEByCandidateSchema>

export const ScheduleEByCandidatePageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(ScheduleEByCandidateSchema).exactOptional(),
})

export type ScheduleEByCandidatePage = z.infer<typeof ScheduleEByCandidatePageSchema>

export const ScheduleEEfileSchema = z.object({
  amendment_indicator: z.string().nullable().exactOptional(),
  back_reference_schedule_name: z.string().nullable().exactOptional(),
  back_reference_transaction_id: z.string().nullable().exactOptional(),
  beginning_image_number: z.string().exactOptional(),
  candidate_first_name: z.string().nullable().exactOptional(),
  candidate_id: z.string().nullable().exactOptional(),
  candidate_middle_name: z.string().nullable().exactOptional(),
  candidate_name: z
    .string()
    .nullable()
    .meta({ description: 'Name of candidate running for office' })
    .exactOptional(),
  candidate_office: z
    .string()
    .nullable()
    .meta({ description: 'Federal office candidate runs for: H, S or P' })
    .exactOptional(),
  candidate_office_district: z
    .string()
    .nullable()
    .meta({
      description:
        'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
    })
    .exactOptional(),
  candidate_office_state: z
    .string()
    .nullable()
    .meta({ description: 'US state or territory' })
    .exactOptional(),
  candidate_party: z
    .string()
    .nullable()
    .meta({
      description:
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    })
    .exactOptional(),
  candidate_prefix: z.string().nullable().exactOptional(),
  candidate_suffix: z.string().nullable().exactOptional(),
  category_code: z.string().nullable().exactOptional(),
  committee: CommitteeHistorySchema.exactOptional(),
  committee_id: z
    .string()
    .nullable()
    .meta({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    })
    .exactOptional(),
  csv_url: z.string().exactOptional(),
  dissemination_date: z.iso
    .date()
    .nullable()
    .meta({
      description:
        '\nDate when a PAC distrubutes or disseminates an independent expenditure\nand pays for it in the same reporting period\n',
    })
    .exactOptional(),
  entity_type: z.string().nullable().exactOptional(),
  expenditure_amount: z.int32().nullable().exactOptional(),
  expenditure_date: z.iso.date().nullable().exactOptional(),
  expenditure_description: z.string().nullable().exactOptional(),
  fec_url: z.string().exactOptional(),
  file_number: z.int32(),
  filer_first_name: z.string().nullable().exactOptional(),
  filer_last_name: z.string().nullable().exactOptional(),
  filer_middle_name: z.string().nullable().exactOptional(),
  filer_prefix: z.string().nullable().exactOptional(),
  filer_suffix: z.string().nullable().exactOptional(),
  filing: EFilingsSchema.exactOptional(),
  filing_form: z.string().nullable().exactOptional(),
  image_number: z
    .string()
    .nullable()
    .meta({
      description:
        '\nAn unique identifier for each page where the electronic or paper filing is reported.\n',
    })
    .exactOptional(),
  is_notice: z.boolean().exactOptional(),
  line_number: z.string().nullable().exactOptional(),
  load_timestamp: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  memo_code: z.string().nullable().exactOptional(),
  memo_text: z.string().nullable().exactOptional(),
  most_recent: z
    .boolean()
    .nullable()
    .meta({ description: '\nReport is either new or is the most-recently filed amendment\n' })
    .exactOptional(),
  notary_sign_date: z.iso.date().nullable().exactOptional(),
  office_total_ytd: z.float32().nullable().exactOptional(),
  payee_city: z.string().nullable().exactOptional(),
  payee_first_name: z.string().nullable().exactOptional(),
  payee_last_name: z.string().nullable().exactOptional(),
  payee_middle_name: z.string().nullable().exactOptional(),
  payee_name: z.string().exactOptional(),
  payee_prefix: z.string().nullable().exactOptional(),
  payee_state: z.string().nullable().exactOptional(),
  payee_street_1: z.string().nullable().exactOptional(),
  payee_street_2: z.string().nullable().exactOptional(),
  payee_suffix: z.string().nullable().exactOptional(),
  payee_zip: z.string().nullable().exactOptional(),
  pdf_url: z.string().exactOptional(),
  related_line_number: z.int32(),
  report_type: z.string().exactOptional(),
  support_oppose_indicator: z
    .string()
    .nullable()
    .meta({
      description:
        'Explains if the money was spent in order to support or oppose a candidate or candidates. (Coded S or O for support or oppose.) This indicator applies to independent expenditures and communication costs.',
    })
    .exactOptional(),
  transaction_id: z.string().nullable().exactOptional(),
})

export type ScheduleEEfile = z.infer<typeof ScheduleEEfileSchema>

export const ScheduleEEfilePageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(ScheduleEEfileSchema).exactOptional(),
})

export type ScheduleEEfilePage = z.infer<typeof ScheduleEEfilePageSchema>

export const ScheduleEPageSchema = z.object({
  pagination: SeekInfoSchema.exactOptional(),
  results: z.array(ScheduleESchema).exactOptional(),
})

export type ScheduleEPage = z.infer<typeof ScheduleEPageSchema>

export const ScheduleH4Schema = z.object({
  additional_description: z.string().nullable().exactOptional(),
  administrative_activity_inidcator: z.string().nullable().exactOptional(),
  administrative_voter_drive_activity_indicator: z.string().nullable().exactOptional(),
  amendment_indicator: z.string().nullable().exactOptional(),
  amendment_indicator_desc: z.string().nullable().exactOptional(),
  back_reference_schedule_id: z.string().nullable().exactOptional(),
  back_reference_transaction_id: z.string().nullable().exactOptional(),
  candidate_first_name: z.string().nullable().exactOptional(),
  candidate_id: z
    .string()
    .nullable()
    .meta({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
    })
    .exactOptional(),
  candidate_last_name: z.string().nullable().exactOptional(),
  candidate_name: z
    .string()
    .nullable()
    .meta({ description: 'Name of candidate running for office' })
    .exactOptional(),
  candidate_office: z.string().nullable().exactOptional(),
  candidate_office_description: z.string().nullable().exactOptional(),
  candidate_office_district: z.string().nullable().exactOptional(),
  candidate_office_state: z.string().nullable().exactOptional(),
  candidate_office_state_full: z.string().nullable().exactOptional(),
  category_code: z.string().nullable().exactOptional(),
  category_code_full: z.string().nullable().exactOptional(),
  committee: CommitteeHistorySchema.exactOptional(),
  committee_id: z.string().nullable().exactOptional(),
  conduit_committee_city: z.string().nullable().exactOptional(),
  conduit_committee_id: z.string().nullable().exactOptional(),
  conduit_committee_name: z.string().nullable().exactOptional(),
  conduit_committee_state: z.string().nullable().exactOptional(),
  conduit_committee_street1: z.string().nullable().exactOptional(),
  conduit_committee_street2: z.string().nullable().exactOptional(),
  conduit_committee_zip: z.int32().nullable().exactOptional(),
  cycle: z.number().nullable().exactOptional(),
  direct_candidate_support_activity_indicator: z.string().nullable().exactOptional(),
  disbursement_amount: z.number().nullable().exactOptional(),
  disbursement_type: z.string().nullable().exactOptional(),
  disbursement_type_full: z.string().nullable().exactOptional(),
  entity_type: z.string().nullable().exactOptional(),
  entity_type_desc: z.string().nullable().exactOptional(),
  event_amount_year_to_date: z.number().nullable().exactOptional(),
  event_purpose_category_type: z.string().nullable().exactOptional(),
  event_purpose_category_type_full: z.string().nullable().exactOptional(),
  event_purpose_date: z.iso.date().nullable().exactOptional(),
  event_purpose_description: z.string().nullable().exactOptional(),
  event_purpose_name: z.string().nullable().exactOptional(),
  exempt_activity_indicator: z.string().nullable().exactOptional(),
  federal_share: z.number().nullable().exactOptional(),
  file_number: z.int32().nullable().exactOptional(),
  filer_committee_name: z.string().nullable().exactOptional(),
  filing_form: z.string().nullable().exactOptional(),
  fundraising_activity_indicator: z.string().nullable().exactOptional(),
  general_voter_drive_activity_indicator: z.string().nullable().exactOptional(),
  image_number: z.string().exactOptional(),
  line_number: z.string().nullable().exactOptional(),
  link_id: z.int32().nullable().exactOptional(),
  load_date: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  memo_code: z.string().nullable().exactOptional(),
  memo_code_description: z.string().nullable().exactOptional(),
  memo_text: z.string().nullable().exactOptional(),
  nonfederal_share: z.number().nullable().exactOptional(),
  original_sub_id: z.string().exactOptional(),
  payee_city: z.string().nullable().exactOptional(),
  payee_first_name: z.string().nullable().exactOptional(),
  payee_last_name: z.string().nullable().exactOptional(),
  payee_middle_name: z.string().nullable().exactOptional(),
  payee_name: z.string().nullable().exactOptional(),
  payee_prefix: z.string().nullable().exactOptional(),
  payee_state: z.string().nullable().exactOptional(),
  payee_suffix: z.string().nullable().exactOptional(),
  payee_zip: z.string().nullable().exactOptional(),
  published_committee_reference_parity_check: z.string().nullable().exactOptional(),
  report_type: z.string().nullable().exactOptional(),
  report_year: z.number().nullable().exactOptional(),
  schedule_type: z.string().nullable().exactOptional(),
  schedule_type_full: z.string().nullable().exactOptional(),
  sub_id: z.string().exactOptional(),
  transaction_id: z.string().nullable().exactOptional(),
})

export type ScheduleH4 = z.infer<typeof ScheduleH4Schema>

export const ScheduleH4PageSchema = z.object({
  pagination: SeekInfoSchema.exactOptional(),
  results: z.array(ScheduleH4Schema).exactOptional(),
})

export type ScheduleH4Page = z.infer<typeof ScheduleH4PageSchema>

export const StateElectionOfficeInfoSchema = z.object({
  address_line1: z.string().nullable().exactOptional(),
  address_line2: z.string().nullable().exactOptional(),
  city: z.string().nullable().exactOptional(),
  email: z.string().nullable().exactOptional(),
  fax_number: z.string().nullable().exactOptional(),
  mailing_address1: z.string().nullable().exactOptional(),
  mailing_address2: z.string().nullable().exactOptional(),
  mailing_city: z.string().nullable().exactOptional(),
  mailing_state: z.string().nullable().exactOptional(),
  mailing_zipcode: z.string().nullable().exactOptional(),
  office_name: z.string().nullable().exactOptional(),
  office_type: z.string(),
  primary_phone_number: z.string().nullable().exactOptional(),
  secondary_phone_number: z.string().nullable().exactOptional(),
  state: z.string(),
  state_full_name: z.string().nullable().exactOptional(),
  website_url1: z.string().nullable().exactOptional(),
  website_url2: z.string().nullable().exactOptional(),
  zip_code: z.string().nullable().exactOptional(),
})

export type StateElectionOfficeInfo = z.infer<typeof StateElectionOfficeInfoSchema>

export const StateElectionOfficeInfoPageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(StateElectionOfficeInfoSchema).exactOptional(),
})

export type StateElectionOfficeInfoPage = z.infer<typeof StateElectionOfficeInfoPageSchema>

export const TotalByOfficeSchema = z.object({
  election_year: z.int32().exactOptional(),
  office: z.string().exactOptional(),
  total_disbursements: z.number().exactOptional(),
  total_individual_itemized_contributions: z.number().exactOptional(),
  total_other_political_committee_contributions: z.number().exactOptional(),
  total_receipts: z.number().exactOptional(),
  total_transfers_from_other_authorized_committee: z.number().exactOptional(),
})

export type TotalByOffice = z.infer<typeof TotalByOfficeSchema>

export const TotalByOfficeByPartySchema = z.object({
  election_year: z.int32().exactOptional(),
  office: z.string().exactOptional(),
  party: z.string().exactOptional(),
  total_disbursements: z.number().exactOptional(),
  total_receipts: z.number().exactOptional(),
})

export type TotalByOfficeByParty = z.infer<typeof TotalByOfficeByPartySchema>

export const TotalByOfficeByPartyPageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(TotalByOfficeByPartySchema).exactOptional(),
})

export type TotalByOfficeByPartyPage = z.infer<typeof TotalByOfficeByPartyPageSchema>

export const TotalByOfficePageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(TotalByOfficeSchema).exactOptional(),
})

export type TotalByOfficePage = z.infer<typeof TotalByOfficePageSchema>

export const TotalsCommitteeSchema = z.object({
  affiliated_committee_name: z
    .string()
    .max(100)
    .nullable()
    .meta({ description: '\nAffiliated committee or connected organization\n' })
    .exactOptional(),
  candidate_ids: z
    .array(z.string())
    .nullable()
    .meta({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
    })
    .exactOptional(),
  cash_on_hand_end_period: z.number().exactOptional(),
  city: z
    .string()
    .max(50)
    .nullable()
    .meta({ description: '\nCity of committee as reported on the Form 1\n' })
    .exactOptional(),
  committee_id: z
    .string()
    .meta({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    }),
  committee_type: z
    .string()
    .max(1)
    .nullable()
    .meta({
      description:
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    })
    .exactOptional(),
  committee_type_full: z
    .string()
    .max(50)
    .nullable()
    .meta({
      description:
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    })
    .exactOptional(),
  cycle: z
    .int32()
    .meta({
      description:
        '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
    }),
  cycles: z
    .array(z.int32())
    .nullable()
    .meta({
      description:
        '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
    })
    .exactOptional(),
  cycles_has_activity: z
    .array(z.int32())
    .nullable()
    .meta({
      description:
        '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1), and the committee has filling activity during the cycle\n',
    })
    .exactOptional(),
  cycles_has_financial: z
    .array(z.int32())
    .nullable()
    .meta({
      description:
        "\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s), and the committee files the financial reports\n('F3', 'F3X', 'F3P', 'F3L', 'F4', 'F5', 'F7', 'F13') during this cycle.\n",
    })
    .exactOptional(),
  debts_owed_by_committee: z.number().exactOptional(),
  designation: z
    .string()
    .max(1)
    .nullable()
    .meta({
      description:
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
    })
    .exactOptional(),
  designation_full: z
    .string()
    .max(25)
    .nullable()
    .meta({
      description:
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
    })
    .exactOptional(),
  disbursements: z.number().exactOptional(),
  filing_frequency: z
    .string()
    .max(1)
    .nullable()
    .meta({
      description:
        'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
    })
    .exactOptional(),
  first_f1_date: z.iso
    .date()
    .nullable()
    .meta({ description: "The day the FEC received the committee's first Form 1" })
    .exactOptional(),
  first_file_date: z.iso
    .date()
    .nullable()
    .meta({
      description:
        "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
    })
    .exactOptional(),
  independent_expenditures: z.number().exactOptional(),
  is_active: z
    .boolean()
    .nullable()
    .meta({ description: '\nTrue indicates that a committee is active.\n' })
    .exactOptional(),
  jfc_committee: z
    .array(
      z.object({
        joint_committee_id: z
          .string()
          .nullable()
          .meta({
            description:
              "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
          })
          .exactOptional(),
        joint_committee_name: z
          .string()
          .max(100)
          .nullable()
          .meta({
            description:
              'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
          })
          .exactOptional(),
      }),
    )
    .exactOptional(),
  last_cycle_has_activity: z
    .int32()
    .nullable()
    .meta({ description: '\nThe latest two year election cycle that the committee has filings\n' })
    .exactOptional(),
  last_cycle_has_financial: z
    .int32()
    .nullable()
    .meta({
      description:
        "\nThe latest two year election cycle that the committee files the financial reports\n('F3', 'F3X', 'F3P', 'F3L', 'F4', 'F5', 'F7', 'F13').\n",
    })
    .exactOptional(),
  last_f1_date: z.iso
    .date()
    .nullable()
    .meta({ description: "The day the FEC received the committee's most recent Form 1" })
    .exactOptional(),
  last_file_date: z.iso
    .date()
    .nullable()
    .meta({ description: "The day the FEC received the committee's most recent filing" })
    .exactOptional(),
  name: z
    .string()
    .max(100)
    .nullable()
    .meta({
      description:
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
    })
    .exactOptional(),
  organization_type: z
    .string()
    .max(1)
    .nullable()
    .meta({
      description:
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    })
    .exactOptional(),
  organization_type_full: z
    .string()
    .max(100)
    .nullable()
    .meta({
      description:
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    })
    .exactOptional(),
  party: z
    .string()
    .max(3)
    .nullable()
    .meta({
      description:
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    })
    .exactOptional(),
  party_full: z
    .string()
    .max(50)
    .nullable()
    .meta({
      description:
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    })
    .exactOptional(),
  receipts: z.number().exactOptional(),
  state: z
    .string()
    .max(2)
    .nullable()
    .meta({ description: "\nState of the committee's address as filed on the Form 1\n" })
    .exactOptional(),
  state_full: z
    .string()
    .max(50)
    .nullable()
    .meta({ description: '\nState of committee as reported on the Form 1\n' })
    .exactOptional(),
  street_1: z
    .string()
    .max(50)
    .nullable()
    .meta({ description: '\nStreet address of committee as reported on the Form 1\n' })
    .exactOptional(),
  street_2: z
    .string()
    .max(50)
    .nullable()
    .meta({
      description: '\nSecond line of street address of committee as reported on the Form 1\n',
    })
    .exactOptional(),
  treasurer_name: z
    .string()
    .max(100)
    .nullable()
    .meta({
      description:
        "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
    })
    .exactOptional(),
  zip: z
    .string()
    .max(9)
    .nullable()
    .meta({ description: '\nZip code of committee as reported on the Form 1\n' })
    .exactOptional(),
})

export type TotalsCommittee = z.infer<typeof TotalsCommitteeSchema>

export const TotalsCommitteePageSchema = z.object({
  pagination: OffsetInfoSchema.exactOptional(),
  results: z.array(TotalsCommitteeSchema).exactOptional(),
})

export type TotalsCommitteePage = z.infer<typeof TotalsCommitteePageSchema>

export const ApiKeyHeaderAuthSecurityScheme = { in: 'header', name: 'X-Api-Key', type: 'apiKey' }
export const ApiKeyQueryAuthSecurityScheme = { in: 'query', name: 'api_key', type: 'apiKey' }
export const ApiKeySecurityScheme = { in: 'query', name: 'api_key', type: 'apiKey' }

export const getAuditCaseIndexHandler = defineHandler({
  query: z.object({
    audit_case_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    cycle: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    sub_category_id: z.string().default('all').exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    min_election_cycle: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    audit_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    q: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    max_election_cycle: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    candidate_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    committee_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    qq: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    committee_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    committee_designation: z.string().exactOptional(),
    primary_category_id: z.string().default('all').exactOptional(),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default(['-cycle', 'committee_name'])
      .exactOptional(),
  }),
})

export const getAuditCategoryIndexHandler = defineHandler({
  query: z.object({
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    primary_category_name: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    primary_category_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    sort: z.string().default('primary_category_name').exactOptional(),
  }),
})

export const getAuditPrimaryCategoryIndexHandler = defineHandler({
  query: z.object({
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    primary_category_name: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    primary_category_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    sort: z.string().default('primary_category_name').exactOptional(),
  }),
})

export const getCalendarDatesIndexHandler = defineHandler({
  query: z.object({
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    min_start_date: z.iso.date().exactOptional(),
    calendar_category_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    min_end_date: z.iso.date().exactOptional(),
    event_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    description: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort: z.string().default('-start_date').exactOptional(),
    max_end_date: z.iso.date().exactOptional(),
    summary: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    max_start_date: z.iso.date().exactOptional(),
  }),
})

export const getCalendarDatesExportIndexHandler = defineHandler({
  query: z.object({
    renderer: z.enum(['ics', 'csv']).default('ics').exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    min_start_date: z.iso.date().exactOptional(),
    calendar_category_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    min_end_date: z.iso.date().exactOptional(),
    event_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    description: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort: z.string().default('-start_date').exactOptional(),
    max_end_date: z.iso.date().exactOptional(),
    summary: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    max_start_date: z.iso.date().exactOptional(),
  }),
})

export const getCandidateCandidateIdIndexHandler = defineHandler({
  param: z.object({ candidate_id: z.string() }),
  query: z.object({
    office: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['', 'H', 'S', 'P'])),
      )
      .exactOptional(),
    candidate_status: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['', 'C', 'F', 'N', 'P'])),
      )
      .exactOptional(),
    cycle: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    state: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    district: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    year: z.string().exactOptional(),
    name: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    federal_funds_flag: z.stringbool().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    sort: z.string().default('name').exactOptional(),
    has_raised_funds: z.stringbool().exactOptional(),
    election_year: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    incumbent_challenge: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['', 'I', 'C', 'O'])),
      )
      .exactOptional(),
    party: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
})

export const getCandidateCandidateIdCommitteesIndexHandler = defineHandler({
  param: z.object({ candidate_id: z.string() }),
  query: z.object({
    designation: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['', 'A', 'J', 'P', 'U', 'B', 'D'])),
      )
      .exactOptional(),
    committee_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    filing_frequency: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['', 'A', 'M', 'N', 'Q', 'T', 'W', '-A', '-T'])),
      )
      .exactOptional(),
    cycle: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    year: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    organization_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['', 'C', 'L', 'M', 'T', 'V', 'W'])),
      )
      .exactOptional(),
    sort: z.string().default('name').exactOptional(),
  }),
})

export const getCandidateCandidateIdCommitteesHistoryIndexHandler = defineHandler({
  param: z.object({ candidate_id: z.string() }),
  query: z.object({
    designation: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['', 'A', 'J', 'P', 'U', 'B', 'D'])),
      )
      .exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    election_full: z.stringbool().default(true).exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    sort: z.string().default('-cycle').exactOptional(),
  }),
})

export const getCandidateCandidateIdCommitteesHistoryCycleIndexHandler = defineHandler({
  param: z.object({
    candidate_id: z.string(),
    cycle: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    designation: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['', 'A', 'J', 'P', 'U', 'B', 'D'])),
      )
      .exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    election_full: z.stringbool().default(true).exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    sort: z.string().default('-cycle').exactOptional(),
  }),
})

export const getCandidateCandidateIdFilingsIndexHandler = defineHandler({
  param: z.object({ candidate_id: z.string() }),
  query: z.object({
    office: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['', 'H', 'S', 'P'])),
      )
      .exactOptional(),
    file_number: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    form_category: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    cycle: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    district: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    document_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    state: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    amendment_indicator: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['', 'N', 'A', 'T', 'C', 'M', 'S'])),
      )
      .exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    is_amended: z.stringbool().exactOptional(),
    filer_type: z.enum(['e-file', 'paper']).exactOptional(),
    max_receipt_date: z.iso.date().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    primary_general_indicator: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    request_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    report_year: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    form_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    committee_type: z.string().exactOptional(),
    beginning_image_number: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default(['-receipt_date'])
      .exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    min_receipt_date: z.iso.date().exactOptional(),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    q_filer: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    report_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    party: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    most_recent: z.stringbool().exactOptional(),
  }),
})

export const getCandidateCandidateIdHistoryIndexHandler = defineHandler({
  param: z.object({ candidate_id: z.string() }),
  query: z.object({
    api_key: z.string().default('DEMO_KEY'),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    sort: z.string().default('-two_year_period').exactOptional(),
    election_full: z.stringbool().default(true).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
  }),
})

export const getCandidateCandidateIdHistoryCycleIndexHandler = defineHandler({
  param: z.object({
    candidate_id: z.string(),
    cycle: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    api_key: z.string().default('DEMO_KEY'),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    sort: z.string().default('-two_year_period').exactOptional(),
    election_full: z.stringbool().default(true).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
  }),
})

export const getCandidateCandidateIdTotalsIndexHandler = defineHandler({
  param: z.object({ candidate_id: z.string() }),
  query: z.object({
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    cycle: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    election_full: z.stringbool().exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    sort: z.string().default('-cycle').exactOptional(),
  }),
})

export const getCandidatesIndexHandler = defineHandler({
  query: z.object({
    office: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['', 'H', 'S', 'P'])),
      )
      .exactOptional(),
    candidate_status: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['', 'C', 'F', 'N', 'P'])),
      )
      .exactOptional(),
    cycle: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    district: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    year: z.string().exactOptional(),
    state: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    name: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    is_active_candidate: z.stringbool().exactOptional(),
    q: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    federal_funds_flag: z.stringbool().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    candidate_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    min_first_file_date: z.iso.date().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    sort: z.string().default('name').exactOptional(),
    has_raised_funds: z.stringbool().exactOptional(),
    election_year: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    incumbent_challenge: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['', 'I', 'C', 'O'])),
      )
      .exactOptional(),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    max_first_file_date: z.iso.date().exactOptional(),
    party: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
})

export const getCandidatesSearchIndexHandler = defineHandler({
  query: z.object({
    office: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['', 'H', 'S', 'P'])),
      )
      .exactOptional(),
    candidate_status: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['', 'C', 'F', 'N', 'P'])),
      )
      .exactOptional(),
    cycle: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    district: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    year: z.string().exactOptional(),
    state: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    name: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    is_active_candidate: z.stringbool().exactOptional(),
    q: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    federal_funds_flag: z.stringbool().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    candidate_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    min_first_file_date: z.iso.date().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    sort: z.string().default('name').exactOptional(),
    has_raised_funds: z.stringbool().exactOptional(),
    election_year: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    incumbent_challenge: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['', 'I', 'C', 'O'])),
      )
      .exactOptional(),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    max_first_file_date: z.iso.date().exactOptional(),
    party: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
})

export const getCandidatesTotalsIndexHandler = defineHandler({
  query: z.object({
    office: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['', 'H', 'S', 'P'])),
      )
      .exactOptional(),
    min_receipts: z.string().exactOptional(),
    cycle: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    district: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    max_receipts: z.string().exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    state: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    max_debts_owed_by_committee: z.string().exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    min_debts_owed_by_committee: z.string().exactOptional(),
    is_active_candidate: z.stringbool().exactOptional(),
    q: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    federal_funds_flag: z.stringbool().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    max_cash_on_hand_end_period: z.string().exactOptional(),
    max_disbursements: z.string().exactOptional(),
    candidate_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    has_raised_funds: z.stringbool().exactOptional(),
    election_full: z.stringbool().default(true).exactOptional(),
    election_year: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    min_cash_on_hand_end_period: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    party: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    min_disbursements: z.string().exactOptional(),
  }),
})

export const getCandidatesTotalsAggregatesIndexHandler = defineHandler({
  query: z.object({
    office: z.enum(['', 'H', 'S', 'P']).exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    district: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    state: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    min_election_cycle: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    is_active_candidate: z.stringbool().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    max_election_cycle: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    aggregate_by: z
      .enum(['office', 'office-state', 'office-state-district', 'office-party'])
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    election_year: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    election_full: z.stringbool().default(true).exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default(['-election_year'])
      .exactOptional(),
    party: z.enum(['', 'DEM', 'REP', 'OTHER']).exactOptional(),
  }),
})

export const getCandidatesTotalsByOfficeIndexHandler = defineHandler({
  query: z.object({
    office: z.enum(['', 'H', 'S', 'P']).exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    min_election_cycle: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    election_year: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    election_full: z.stringbool().default(true).exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    is_active_candidate: z.stringbool().exactOptional(),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    max_election_cycle: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
  }),
})

export const getCandidatesTotalsByOfficeByPartyIndexHandler = defineHandler({
  query: z.object({
    office: z.enum(['', 'H', 'S', 'P']).exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    election_year: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    election_full: z.stringbool().default(true).exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    is_active_candidate: z.stringbool().exactOptional(),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    sort: z.string().exactOptional(),
  }),
})

export const getCommitteeCommitteeIdIndexHandler = defineHandler({
  param: z.object({ committee_id: z.string() }),
  query: z.object({
    designation: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['', 'A', 'J', 'P', 'U', 'B', 'D'])),
      )
      .exactOptional(),
    committee_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    filing_frequency: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['', 'A', 'M', 'N', 'Q', 'T', 'W', '-A', '-T'])),
      )
      .exactOptional(),
    cycle: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    year: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    organization_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['', 'C', 'L', 'M', 'T', 'V', 'W'])),
      )
      .exactOptional(),
    sort: z.string().default('name').exactOptional(),
  }),
})

export const getCommitteeCommitteeIdCandidatesIndexHandler = defineHandler({
  param: z.object({ committee_id: z.string() }),
  query: z.object({
    office: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['', 'H', 'S', 'P'])),
      )
      .exactOptional(),
    candidate_status: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['', 'C', 'F', 'N', 'P'])),
      )
      .exactOptional(),
    cycle: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    state: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    district: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    year: z.string().exactOptional(),
    name: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    federal_funds_flag: z.stringbool().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    sort: z.string().default('name').exactOptional(),
    has_raised_funds: z.stringbool().exactOptional(),
    election_year: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    incumbent_challenge: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['', 'I', 'C', 'O'])),
      )
      .exactOptional(),
    party: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
})

export const getCommitteeCommitteeIdCandidatesHistoryIndexHandler = defineHandler({
  param: z.object({ committee_id: z.string() }),
  query: z.object({
    api_key: z.string().default('DEMO_KEY'),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    sort: z.string().default('-two_year_period').exactOptional(),
    election_full: z.stringbool().default(true).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
  }),
})

export const getCommitteeCommitteeIdCandidatesHistoryCycleIndexHandler = defineHandler({
  param: z.object({
    committee_id: z.string(),
    cycle: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    api_key: z.string().default('DEMO_KEY'),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    sort: z.string().default('-two_year_period').exactOptional(),
    election_full: z.stringbool().default(true).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
  }),
})

export const getCommitteeCommitteeIdFilingsIndexHandler = defineHandler({
  param: z.object({ committee_id: z.string() }),
  query: z.object({
    office: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['', 'H', 'S', 'P'])),
      )
      .exactOptional(),
    file_number: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    form_category: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    cycle: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    district: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    document_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    state: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    amendment_indicator: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['', 'N', 'A', 'T', 'C', 'M', 'S'])),
      )
      .exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    is_amended: z.stringbool().exactOptional(),
    filer_type: z.enum(['e-file', 'paper']).exactOptional(),
    max_receipt_date: z.iso.date().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    primary_general_indicator: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    request_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    report_year: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    form_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    committee_type: z.string().exactOptional(),
    beginning_image_number: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default(['-receipt_date'])
      .exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    min_receipt_date: z.iso.date().exactOptional(),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    q_filer: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    report_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    party: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    most_recent: z.stringbool().exactOptional(),
  }),
})

export const getCommitteeCommitteeIdHistoryIndexHandler = defineHandler({
  param: z.object({ committee_id: z.string() }),
  query: z.object({
    designation: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['', 'A', 'J', 'P', 'U', 'B', 'D'])),
      )
      .exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    election_full: z.stringbool().default(true).exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    sort: z.string().default('-cycle').exactOptional(),
  }),
})

export const getCommitteeCommitteeIdHistoryCycleIndexHandler = defineHandler({
  param: z.object({
    committee_id: z.string(),
    cycle: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    designation: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['', 'A', 'J', 'P', 'U', 'B', 'D'])),
      )
      .exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    election_full: z.stringbool().default(true).exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    sort: z.string().default('-cycle').exactOptional(),
  }),
})

export const getCommitteeCommitteeIdReportsIndexHandler = defineHandler({
  param: z.object({ committee_id: z.string() }),
  query: z.object({
    min_debts_owed_amount: z.string().exactOptional(),
    max_disbursements_amount: z.string().exactOptional(),
    max_total_contributions: z.string().exactOptional(),
    max_debts_owed_expenditures: z.string().exactOptional(),
    cycle: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    year: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    max_receipts_amount: z.string().exactOptional(),
    max_cash_on_hand_end_period_amount: z.string().exactOptional(),
    is_amended: z.stringbool().exactOptional(),
    min_disbursements_amount: z.string().exactOptional(),
    max_party_coordinated_expenditures: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    max_independent_expenditures: z.string().exactOptional(),
    min_receipts_amount: z.string().exactOptional(),
    min_party_coordinated_expenditures: z.string().exactOptional(),
    candidate_id: z.string().exactOptional(),
    beginning_image_number: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default(['-coverage_end_date'])
      .exactOptional(),
    min_total_contributions: z.string().exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    min_cash_on_hand_end_period_amount: z.string().exactOptional(),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    min_independent_expenditures: z.string().exactOptional(),
    report_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
})

export const getCommitteeCommitteeIdTotalsIndexHandler = defineHandler({
  param: z.object({ committee_id: z.string() }),
  query: z.object({
    cycle: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    sort: z.string().default('-cycle').exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
  }),
})

export const getCommitteesIndexHandler = defineHandler({
  query: z.object({
    designation: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['', 'A', 'J', 'P', 'U', 'B', 'D'])),
      )
      .exactOptional(),
    max_first_f1_date: z.iso.date().exactOptional(),
    min_first_f1_date: z.iso.date().exactOptional(),
    cycle: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    filing_frequency: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['', 'A', 'M', 'N', 'Q', 'T', 'W', '-A', '-T'])),
      )
      .exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    year: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    state: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sponsor_candidate_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    q: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    min_last_f1_date: z.iso.date().exactOptional(),
    candidate_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    committee_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    min_first_file_date: z.iso.date().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    sort: z.string().default('name').exactOptional(),
    committee_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    max_last_f1_date: z.iso.date().exactOptional(),
    treasurer_name: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    organization_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['', 'C', 'L', 'M', 'T', 'V', 'W'])),
      )
      .exactOptional(),
    max_first_file_date: z.iso.date().exactOptional(),
    party: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
})

export const getCommunicationCostsIndexHandler = defineHandler({
  query: z.object({
    max_amount: z.string().exactOptional(),
    max_image_number: z.string().exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    support_oppose_indicator: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['S', 'O'])),
      )
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    line_number: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    candidate_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    min_date: z.iso.date().exactOptional(),
    committee_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    min_amount: z.string().exactOptional(),
    min_image_number: z.string().exactOptional(),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    image_number: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    max_date: z.iso.date().exactOptional(),
  }),
})

export const getCommunicationCostsAggregatesIndexHandler = defineHandler({
  query: z.object({
    candidate_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    cycle: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    support_oppose_indicator: z.enum(['S', 'O']).exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    committee_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    sort: z.string().exactOptional(),
  }),
})

export const getCommunicationCostsByCandidateIndexHandler = defineHandler({
  query: z.object({
    office: z.enum(['house', 'senate', 'president']).exactOptional(),
    candidate_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    cycle: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    district: z.string().exactOptional(),
    state: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    support_oppose: z.enum(['S', 'O']).exactOptional(),
    election_full: z.stringbool().default(true).exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    sort: z.string().exactOptional(),
  }),
})

export const getCommunicationCostsTotalsByCandidateIndexHandler = defineHandler({
  query: z.object({
    candidate_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    cycle: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    election_full: z.stringbool().default(true).exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    sort: z.string().exactOptional(),
  }),
})

export const getEfileFilingsIndexHandler = defineHandler({
  query: z.object({
    file_number: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    committee_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    min_receipt_date: z.iso.date().exactOptional(),
    max_receipt_date: z.iso.date().exactOptional(),
    q_filer: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    sort: z.string().default('-receipt_date').exactOptional(),
  }),
})

export const getEfileReportsHouseSenateIndexHandler = defineHandler({
  query: z.object({
    file_number: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    committee_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    min_receipt_date: z.iso.date().exactOptional(),
    max_receipt_date: z.iso.date().exactOptional(),
    q_filer: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    sort: z.string().default('-receipt_date').exactOptional(),
  }),
})

export const getEfileReportsPacPartyIndexHandler = defineHandler({
  query: z.object({
    file_number: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    committee_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    min_receipt_date: z.iso.date().exactOptional(),
    max_receipt_date: z.iso.date().exactOptional(),
    q_filer: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    sort: z.string().default('-receipt_date').exactOptional(),
  }),
})

export const getEfileReportsPresidentialIndexHandler = defineHandler({
  query: z.object({
    file_number: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    committee_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    min_receipt_date: z.iso.date().exactOptional(),
    max_receipt_date: z.iso.date().exactOptional(),
    q_filer: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    sort: z.string().default('-receipt_date').exactOptional(),
  }),
})

export const getElectionDatesIndexHandler = defineHandler({
  query: z.object({
    max_update_date: z.iso.date().exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    max_primary_general_date: z.iso.date().exactOptional(),
    min_update_date: z.iso.date().exactOptional(),
    max_create_date: z.iso.date().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    min_election_date: z.iso.date().exactOptional(),
    election_party: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    election_type_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    min_create_date: z.iso.date().exactOptional(),
    min_primary_general_date: z.iso.date().exactOptional(),
    election_year: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    election_district: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    office_sought: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['H', 'S', 'P'])),
      )
      .exactOptional(),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    max_election_date: z.iso.date().exactOptional(),
    sort: z.string().default('-election_date').exactOptional(),
    election_state: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
})

export const getElectioneeringIndexHandler = defineHandler({
  query: z.object({
    candidate_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    max_amount: z.string().exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    committee_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    min_date: z.iso.date().exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    min_amount: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    description: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    report_year: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    last_index: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    max_date: z.iso.date().exactOptional(),
  }),
})

export const getElectioneeringAggregatesIndexHandler = defineHandler({
  query: z.object({
    candidate_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    cycle: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    committee_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    sort: z.string().exactOptional(),
  }),
})

export const getElectioneeringByCandidateIndexHandler = defineHandler({
  query: z.object({
    office: z.enum(['house', 'senate', 'president']).exactOptional(),
    candidate_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    cycle: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    district: z.string().exactOptional(),
    state: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    election_full: z.stringbool().default(true).exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    sort: z.string().exactOptional(),
  }),
})

export const getElectioneeringTotalsByCandidateIndexHandler = defineHandler({
  query: z.object({
    candidate_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    cycle: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    election_full: z.stringbool().default(true).exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    sort: z.string().exactOptional(),
  }),
})

export const getElectionsIndexHandler = defineHandler({
  query: z.object({
    office: z.enum(['house', 'senate', 'president']),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    district: z.string().exactOptional(),
    state: z.string().exactOptional(),
    cycle: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    election_full: z.stringbool().default(true).exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    sort: z.string().default('-total_receipts').exactOptional(),
  }),
})

export const getElectionsSearchIndexHandler = defineHandler({
  query: z.object({
    office: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['house', 'senate', 'president'])),
      )
      .exactOptional(),
    cycle: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    district: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    zip: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    state: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default(['sort_order', 'district'])
      .exactOptional(),
  }),
})

export const getElectionsSummaryIndexHandler = defineHandler({
  query: z.object({
    office: z.enum(['house', 'senate', 'president']),
    cycle: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    district: z.string().exactOptional(),
    state: z.string().exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    election_full: z.stringbool().default(true).exactOptional(),
  }),
})

export const getFilingsIndexHandler = defineHandler({
  query: z.object({
    office: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['', 'H', 'S', 'P'])),
      )
      .exactOptional(),
    file_number: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    form_category: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    cycle: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    district: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    document_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    state: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    amendment_indicator: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['', 'N', 'A', 'T', 'C', 'M', 'S'])),
      )
      .exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    is_amended: z.stringbool().exactOptional(),
    filer_type: z.enum(['e-file', 'paper']).exactOptional(),
    max_receipt_date: z.iso.date().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    primary_general_indicator: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    request_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    report_year: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    form_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    candidate_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    committee_type: z.string().exactOptional(),
    beginning_image_number: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default(['-receipt_date'])
      .exactOptional(),
    committee_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    min_receipt_date: z.iso.date().exactOptional(),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    q_filer: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    report_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    party: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    most_recent: z.stringbool().exactOptional(),
  }),
})

export const getLegalSearchIndexHandler = defineHandler({
  query: z.object({
    hits_returned: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    af_report_year: z.string().exactOptional(),
    case_max_open_date: z.iso.date().exactOptional(),
    ao_max_issue_date: z.iso.date().exactOptional(),
    case_statutory_citation: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    case_respondents: z.string().exactOptional(),
    q: z.string().exactOptional(),
    ao_min_issue_date: z.iso.date().exactOptional(),
    af_max_fd_date: z.iso.date().exactOptional(),
    from_hit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    af_fd_fine_amount: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    type: z.string().exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    af_name: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    ao_requestor_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(1),
              z.literal(2),
              z.literal(3),
              z.literal(4),
              z.literal(5),
              z.literal(6),
              z.literal(7),
              z.literal(8),
              z.literal(9),
              z.literal(10),
              z.literal(11),
              z.literal(12),
              z.literal(13),
              z.literal(14),
              z.literal(15),
              z.literal(16),
            ]),
          ),
        ),
      )
      .exactOptional(),
    ao_statutory_citation: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    ao_entity_name: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    mur_type: z.string().exactOptional(),
    ao_regulatory_citation: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    af_committee_id: z.string().exactOptional(),
    ao_requestor: z.string().exactOptional(),
    case_citation_require_all: z.stringbool().exactOptional(),
    af_min_fd_date: z.iso.date().exactOptional(),
    ao_is_pending: z.stringbool().exactOptional(),
    af_rtb_fine_amount: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    case_election_cycles: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    ao_category: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['F', 'V', 'D', 'R', 'W', 'C', 'S'])),
      )
      .exactOptional(),
    ao_citation_require_all: z.stringbool().exactOptional(),
    case_dispositions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    af_max_rtb_date: z.iso.date().exactOptional(),
    case_min_open_date: z.iso.date().exactOptional(),
    case_max_close_date: z.iso.date().exactOptional(),
    ao_min_request_date: z.iso.date().exactOptional(),
    ao_status: z.string().exactOptional(),
    case_doc_category_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['1', '2', '3', '4', '5', '6'])),
      )
      .exactOptional(),
    af_min_rtb_date: z.iso.date().exactOptional(),
    ao_name: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    case_regulatory_citation: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    ao_no: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    case_min_close_date: z.iso.date().exactOptional(),
    sort: z.string().exactOptional(),
    ao_max_request_date: z.iso.date().exactOptional(),
    case_no: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
})

export const getNamesAuditCandidatesIndexHandler = defineHandler({
  query: z.object({
    api_key: z.string().default('DEMO_KEY'),
    q: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
})

export const getNamesAuditCommitteesIndexHandler = defineHandler({
  query: z.object({
    api_key: z.string().default('DEMO_KEY'),
    q: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
})

export const getNamesCandidatesIndexHandler = defineHandler({
  query: z.object({
    api_key: z.string().default('DEMO_KEY'),
    q: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
})

export const getNamesCommitteesIndexHandler = defineHandler({
  query: z.object({
    api_key: z.string().default('DEMO_KEY'),
    q: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
})

export const getOperationsLogIndexHandler = defineHandler({
  query: z.object({
    max_coverage_end_date: z.iso.date().exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    amendment_indicator: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    max_receipt_date: z.iso.date().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    min_transaction_data_complete_date: z.iso.date().exactOptional(),
    form_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    max_transaction_data_complete_date: z.iso.date().exactOptional(),
    beginning_image_number: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    min_coverage_end_date: z.iso.date().exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default(['-report_year'])
      .exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    min_receipt_date: z.iso.date().exactOptional(),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    candidate_committee_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    report_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    report_year: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    status_num: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['0', '1'])),
      )
      .exactOptional(),
  }),
})

export const getPresidentialContributionsByCandidateIndexHandler = defineHandler({
  query: z.object({
    contributor_state: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    election_year: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    sort: z.string().default('-net_receipts').exactOptional(),
  }),
})

export const getPresidentialContributionsBySizeIndexHandler = defineHandler({
  query: z.object({
    candidate_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    election_year: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    size: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(0),
              z.literal(200),
              z.literal(500),
              z.literal(1000),
              z.literal(2000),
            ]),
          ),
        ),
      )
      .exactOptional(),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    sort: z.string().default('size').exactOptional(),
  }),
})

export const getPresidentialContributionsByStateIndexHandler = defineHandler({
  query: z.object({
    candidate_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    election_year: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    sort: z.string().default('-contribution_receipt_amount').exactOptional(),
  }),
})

export const getPresidentialCoverageEndDateIndexHandler = defineHandler({
  query: z.object({
    candidate_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    election_year: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    sort: z.string().default('candidate_id').exactOptional(),
  }),
})

export const getPresidentialFinancialSummaryIndexHandler = defineHandler({
  query: z.object({
    candidate_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    election_year: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    sort: z.string().default('-net_receipts').exactOptional(),
  }),
})

export const getRadAnalystIndexHandler = defineHandler({
  query: z.object({
    min_assignment_update_date: z.iso.date().exactOptional(),
    max_assignment_update_date: z.iso.date().exactOptional(),
    analyst_short_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    email: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    title: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    committee_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    name: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    telephone_ext: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    analyst_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    sort: z.string().exactOptional(),
  }),
})

export const getReportingDatesIndexHandler = defineHandler({
  query: z.object({
    max_update_date: z.iso.date().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    max_due_date: z.iso.date().exactOptional(),
    min_create_date: z.iso.date().exactOptional(),
    min_due_date: z.iso.date().exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    min_update_date: z.iso.date().exactOptional(),
    max_create_date: z.iso.date().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    sort: z.string().default('-due_date').exactOptional(),
    report_year: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    report_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
})

export const getReportsEntityTypeIndexHandler = defineHandler({
  param: z.object({
    entity_type: z.enum(['presidential', 'pac-party', 'house-senate', 'ie-only']),
  }),
  query: z.object({
    min_debts_owed_amount: z.string().exactOptional(),
    max_debts_owed_expenditures: z.string().exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    year: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    max_cash_on_hand_end_period_amount: z.string().exactOptional(),
    filer_type: z.enum(['e-file', 'paper']).exactOptional(),
    max_party_coordinated_expenditures: z.string().exactOptional(),
    q_spender: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    max_receipt_date: z.iso.date().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    max_independent_expenditures: z.string().exactOptional(),
    min_party_coordinated_expenditures: z.string().exactOptional(),
    committee_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    min_total_contributions: z.string().exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    min_cash_on_hand_end_period_amount: z.string().exactOptional(),
    min_receipt_date: z.iso.date().exactOptional(),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    min_independent_expenditures: z.string().exactOptional(),
    q_filer: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    max_disbursements_amount: z.string().exactOptional(),
    max_total_contributions: z.string().exactOptional(),
    cycle: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    amendment_indicator: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['', 'N', 'A', 'T', 'C', 'M', 'S'])),
      )
      .exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    max_receipts_amount: z.string().exactOptional(),
    is_amended: z.stringbool().exactOptional(),
    min_disbursements_amount: z.string().exactOptional(),
    min_receipts_amount: z.string().exactOptional(),
    candidate_id: z.string().exactOptional(),
    beginning_image_number: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default(['-coverage_end_date'])
      .exactOptional(),
    committee_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    report_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    most_recent: z.stringbool().exactOptional(),
  }),
})

export const getSchedulesScheduleAIndexHandler = defineHandler({
  query: z.object({
    max_load_date: z.iso.date().exactOptional(),
    max_amount: z.string().exactOptional(),
    max_image_number: z.string().exactOptional(),
    contributor_occupation: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    recipient_committee_designation: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['', 'A', 'J', 'P', 'U', 'B', 'D'])),
      )
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    is_individual: z.stringbool().exactOptional(),
    line_number: z.string().exactOptional(),
    contributor_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['individual', 'committee'])),
      )
      .exactOptional(),
    recipient_committee_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    contributor_zip: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    contributor_city: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    last_index: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    last_contribution_receipt_amount: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    contributor_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    recipient_committee_org_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['', 'C', 'L', 'M', 'T', 'V', 'W'])),
      )
      .exactOptional(),
    contributor_state: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort: z.string().default('-contribution_receipt_date').exactOptional(),
    two_year_transaction_period: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    min_date: z.iso.date().exactOptional(),
    committee_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    contributor_employer: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    min_load_date: z.iso.date().exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    last_contribution_receipt_date: z.iso.date().exactOptional(),
    min_image_number: z.string().exactOptional(),
    contributor_name: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    image_number: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    min_amount: z.string().exactOptional(),
    max_date: z.iso.date().exactOptional(),
  }),
})

export const getSchedulesScheduleAByEmployerIndexHandler = defineHandler({
  query: z.object({
    employer: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    cycle: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    committee_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    sort: z.string().exactOptional(),
  }),
})

export const getSchedulesScheduleAByOccupationIndexHandler = defineHandler({
  query: z.object({
    occupation: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    cycle: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    committee_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    sort: z.string().exactOptional(),
  }),
})

export const getSchedulesScheduleABySizeIndexHandler = defineHandler({
  query: z.object({
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    cycle: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    committee_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    size: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(0),
              z.literal(200),
              z.literal(500),
              z.literal(1000),
              z.literal(2000),
            ]),
          ),
        ),
      )
      .exactOptional(),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    sort: z.string().exactOptional(),
  }),
})

export const getSchedulesScheduleABySizeByCandidateIndexHandler = defineHandler({
  query: z.object({
    candidate_id: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    cycle: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(
        z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      ),
    ),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    election_full: z.stringbool().default(true).exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    sort: z.string().exactOptional(),
  }),
})

export const getSchedulesScheduleAByStateIndexHandler = defineHandler({
  query: z.object({
    hide_null: z.stringbool().default(false).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    cycle: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    state: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    committee_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    sort: z.string().default('-total').exactOptional(),
  }),
})

export const getSchedulesScheduleAByStateByCandidateIndexHandler = defineHandler({
  query: z.object({
    candidate_id: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    cycle: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(
        z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      ),
    ),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    election_full: z.stringbool().default(true).exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    sort: z.string().exactOptional(),
  }),
})

export const getSchedulesScheduleAByStateByCandidateTotalsIndexHandler = defineHandler({
  query: z.object({
    candidate_id: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    cycle: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(
        z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      ),
    ),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    election_full: z.stringbool().default(true).exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    sort: z.string().exactOptional(),
  }),
})

export const getSchedulesScheduleAByStateTotalsIndexHandler = defineHandler({
  query: z.object({
    committee_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    cycle: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    state: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    sort: z.string().default('cycle').exactOptional(),
  }),
})

export const getSchedulesScheduleAByZipIndexHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    cycle: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    zip: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    state: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    committee_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    sort: z.string().exactOptional(),
  }),
})

export const getSchedulesScheduleAEfileIndexHandler = defineHandler({
  query: z.object({
    max_amount: z.string().exactOptional(),
    contributor_occupation: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    max_image_number: z.string().exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    line_number: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    contributor_city: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    contributor_state: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    sort: z.string().default('-contribution_receipt_date').exactOptional(),
    committee_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    min_date: z.iso.date().exactOptional(),
    contributor_employer: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    contributor_name: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    min_image_number: z.string().exactOptional(),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    image_number: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    min_amount: z.string().exactOptional(),
    max_date: z.iso.date().exactOptional(),
  }),
})

export const getSchedulesScheduleASubIdIndexHandler = defineHandler({
  param: z.object({ sub_id: z.string() }),
  query: z.object({
    max_load_date: z.iso.date().exactOptional(),
    max_amount: z.string().exactOptional(),
    max_image_number: z.string().exactOptional(),
    contributor_occupation: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    recipient_committee_designation: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['', 'A', 'J', 'P', 'U', 'B', 'D'])),
      )
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    is_individual: z.stringbool().exactOptional(),
    line_number: z.string().exactOptional(),
    contributor_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['individual', 'committee'])),
      )
      .exactOptional(),
    recipient_committee_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    contributor_zip: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    contributor_city: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    last_index: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    last_contribution_receipt_amount: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    contributor_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    recipient_committee_org_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['', 'C', 'L', 'M', 'T', 'V', 'W'])),
      )
      .exactOptional(),
    contributor_state: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort: z.string().default('-contribution_receipt_date').exactOptional(),
    two_year_transaction_period: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    min_date: z.iso.date().exactOptional(),
    committee_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    contributor_employer: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    min_load_date: z.iso.date().exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    last_contribution_receipt_date: z.iso.date().exactOptional(),
    min_image_number: z.string().exactOptional(),
    contributor_name: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    image_number: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    min_amount: z.string().exactOptional(),
    max_date: z.iso.date().exactOptional(),
  }),
})

export const getSchedulesScheduleBIndexHandler = defineHandler({
  query: z.object({
    disbursement_description: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    max_amount: z.string().exactOptional(),
    max_image_number: z.string().exactOptional(),
    image_number: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    last_disbursement_date: z.iso.date().exactOptional(),
    line_number: z.string().exactOptional(),
    spender_committee_designation: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['', 'A', 'J', 'P', 'U', 'B', 'D'])),
      )
      .exactOptional(),
    last_disbursement_amount: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    last_index: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    spender_committee_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    sort: z.string().default('-disbursement_date').exactOptional(),
    two_year_transaction_period: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    min_date: z.iso.date().exactOptional(),
    committee_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    disbursement_purpose_category: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    recipient_name: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    recipient_state: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    recipient_city: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    min_image_number: z.string().exactOptional(),
    spender_committee_org_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['', 'C', 'L', 'M', 'T', 'V', 'W'])),
      )
      .exactOptional(),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    recipient_committee_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    min_amount: z.string().exactOptional(),
    max_date: z.iso.date().exactOptional(),
  }),
})

export const getSchedulesScheduleBByPurposeIndexHandler = defineHandler({
  query: z.object({
    purpose: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    cycle: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    committee_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    sort: z.string().exactOptional(),
  }),
})

export const getSchedulesScheduleBByRecipientIndexHandler = defineHandler({
  query: z.object({
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    cycle: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    committee_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    recipient_name: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    sort: z.string().exactOptional(),
  }),
})

export const getSchedulesScheduleBByRecipientIdIndexHandler = defineHandler({
  query: z.object({
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    cycle: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    committee_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    recipient_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
  }),
})

export const getSchedulesScheduleBEfileIndexHandler = defineHandler({
  query: z.object({
    disbursement_description: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    max_amount: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    sort: z.string().default('-disbursement_date').exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    committee_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    min_date: z.iso.date().exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    recipient_state: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    recipient_city: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    image_number: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    min_amount: z.string().exactOptional(),
    max_date: z.iso.date().exactOptional(),
  }),
})

export const getSchedulesScheduleBSubIdIndexHandler = defineHandler({
  param: z.object({ sub_id: z.string() }),
  query: z.object({
    disbursement_description: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    max_amount: z.string().exactOptional(),
    max_image_number: z.string().exactOptional(),
    image_number: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    last_disbursement_date: z.iso.date().exactOptional(),
    line_number: z.string().exactOptional(),
    spender_committee_designation: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['', 'A', 'J', 'P', 'U', 'B', 'D'])),
      )
      .exactOptional(),
    last_disbursement_amount: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    last_index: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    spender_committee_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    sort: z.string().default('-disbursement_date').exactOptional(),
    two_year_transaction_period: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    min_date: z.iso.date().exactOptional(),
    committee_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    disbursement_purpose_category: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    recipient_name: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    recipient_state: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    recipient_city: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    min_image_number: z.string().exactOptional(),
    spender_committee_org_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['', 'C', 'L', 'M', 'T', 'V', 'W'])),
      )
      .exactOptional(),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    recipient_committee_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    min_amount: z.string().exactOptional(),
    max_date: z.iso.date().exactOptional(),
  }),
})

export const getSchedulesScheduleCIndexHandler = defineHandler({
  query: z.object({
    min_incurred_date: z.iso.date().exactOptional(),
    candidate_name: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    max_amount: z.string().exactOptional(),
    max_image_number: z.string().exactOptional(),
    sort_nulls_last: z.stringbool().default(true).exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    line_number: z.string().exactOptional(),
    max_incurred_date: z.iso.date().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    last_index: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    loan_source_name: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    sort: z.string().default('-incurred_date').exactOptional(),
    max_payment_to_date: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    min_payment_to_date: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    committee_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    min_image_number: z.string().exactOptional(),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    image_number: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    min_amount: z.string().exactOptional(),
  }),
})

export const getSchedulesScheduleCSubIdIndexHandler = defineHandler({
  param: z.object({ sub_id: z.string() }),
  query: z.object({
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    sort: z.string().exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
  }),
})

export const getSchedulesScheduleDIndexHandler = defineHandler({
  query: z.object({
    creditor_debtor_name: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    max_image_number: z.string().exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    max_amount_outstanding_beginning: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    min_payment_period: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    max_amount_incurred: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    nature_of_debt: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    max_amount_outstanding_close: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    candidate_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    min_date: z.iso.date().exactOptional(),
    committee_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    min_amount_outstanding_close: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    max_payment_period: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    min_image_number: z.string().exactOptional(),
    min_amount_incurred: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    image_number: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort: z.string().default('load_date').exactOptional(),
    min_amount_outstanding_beginning: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    max_date: z.iso.date().exactOptional(),
  }),
})

export const getSchedulesScheduleDSubIdIndexHandler = defineHandler({
  param: z.object({ sub_id: z.string() }),
  query: z.object({
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    sort: z.string().default('load_date').exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
  }),
})

export const getSchedulesScheduleEIndexHandler = defineHandler({
  query: z.object({
    max_dissemination_date: z.iso.date().exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    payee_name: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    q_spender: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    last_index: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    min_dissemination_date: z.iso.date().exactOptional(),
    candidate_office_state: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    filing_form: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    max_amount: z.string().exactOptional(),
    max_image_number: z.string().exactOptional(),
    min_filing_date: z.iso.date().exactOptional(),
    cycle: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    support_oppose_indicator: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['S', 'O'])),
      )
      .exactOptional(),
    candidate_office: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['', 'H', 'S', 'P'])),
      )
      .exactOptional(),
    is_notice: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.stringbool()),
      )
      .exactOptional(),
    line_number: z.string().exactOptional(),
    last_expenditure_amount: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    last_expenditure_date: z.iso.date().exactOptional(),
    candidate_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    last_office_total_ytd: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    last_support_oppose_indicator: z.string().exactOptional(),
    min_date: z.iso.date().exactOptional(),
    candidate_party: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    committee_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    min_image_number: z.string().exactOptional(),
    max_filing_date: z.iso.date().exactOptional(),
    candidate_office_district: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    min_amount: z.string().exactOptional(),
    image_number: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort: z.string().default('-expenditure_date').exactOptional(),
    max_date: z.iso.date().exactOptional(),
    most_recent: z.stringbool().exactOptional(),
  }),
})

export const getSchedulesScheduleEByCandidateIndexHandler = defineHandler({
  query: z.object({
    office: z.enum(['house', 'senate', 'president']).exactOptional(),
    candidate_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    cycle: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    district: z.string().exactOptional(),
    state: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    support_oppose: z.enum(['S', 'O']).exactOptional(),
    election_full: z.stringbool().default(true).exactOptional(),
    committee_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    sort: z.string().exactOptional(),
  }),
})

export const getSchedulesScheduleEEfileIndexHandler = defineHandler({
  query: z.object({
    spender_name: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    min_expenditure_date: z.iso.date().exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    max_dissemination_date: z.iso.date().exactOptional(),
    support_oppose_indicator: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['S', 'O'])),
      )
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    candidate_office: z.enum(['', 'H', 'S', 'P']).exactOptional(),
    is_notice: z.stringbool().exactOptional(),
    payee_name: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    candidate_search: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    max_expenditure_amount: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    min_dissemination_date: z.iso.date().exactOptional(),
    min_filed_date: z.iso.date().exactOptional(),
    candidate_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    candidate_office_state: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    max_filed_date: z.iso.date().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    min_expenditure_amount: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    committee_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    candidate_party: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    max_expenditure_date: z.iso.date().exactOptional(),
    filing_form: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    candidate_office_district: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    image_number: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort: z.string().default('-expenditure_date').exactOptional(),
    most_recent: z.stringbool().exactOptional(),
  }),
})

export const getSchedulesScheduleETotalsByCandidateIndexHandler = defineHandler({
  query: z.object({
    candidate_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    cycle: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    election_full: z.stringbool().default(true).exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    sort: z.string().exactOptional(),
  }),
})

export const getSchedulesScheduleFIndexHandler = defineHandler({
  query: z.object({
    max_amount: z.string().exactOptional(),
    max_image_number: z.string().exactOptional(),
    cycle: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    line_number: z.string().exactOptional(),
    payee_name: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    candidate_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    min_date: z.iso.date().exactOptional(),
    committee_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    min_amount: z.string().exactOptional(),
    min_image_number: z.string().exactOptional(),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    image_number: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort: z.string().default('expenditure_date').exactOptional(),
    max_date: z.iso.date().exactOptional(),
  }),
})

export const getSchedulesScheduleFSubIdIndexHandler = defineHandler({
  param: z.object({ sub_id: z.string() }),
  query: z.object({
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
  }),
})

export const getStateElectionOfficeIndexHandler = defineHandler({
  query: z.object({
    sort_null_only: z.stringbool().default(false).exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    state: z.string(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    sort: z.string().exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
  }),
})

export const getTotalsByEntityIndexHandler = defineHandler({
  query: z.object({
    cycle: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    sort: z.string().default('end_date').exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
  }),
})

export const getTotalsEntityTypeIndexHandler = defineHandler({
  param: z.object({
    entity_type: z.enum(['presidential', 'pac', 'party', 'pac-party', 'house-senate', 'ie-only']),
  }),
  query: z.object({
    max_first_f1_date: z.iso.date().exactOptional(),
    min_receipts: z.string().exactOptional(),
    cycle: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    filing_frequency: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['', 'A', 'M', 'N', 'Q', 'T', 'W', '-A', '-T'])),
      )
      .exactOptional(),
    max_receipts: z.string().exactOptional(),
    sort_hide_null: z.stringbool().default(false).exactOptional(),
    sort_nulls_last: z.stringbool().default(false).exactOptional(),
    min_last_debts_owed_by_committee: z.string().exactOptional(),
    max_last_cash_on_hand_end_period: z.string().exactOptional(),
    treasurer_name: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sponsor_candidate_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
    max_disbursements: z.string().exactOptional(),
    committee_state: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    committee_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    max_last_debts_owed_by_committee: z.string().exactOptional(),
    committee_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    api_key: z.string().default('DEMO_KEY'),
    committee_designation: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort_null_only: z.stringbool().default(false).exactOptional(),
    min_first_f1_date: z.iso.date().exactOptional(),
    organization_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['', 'C', 'L', 'M', 'T', 'V', 'W'])),
      )
      .exactOptional(),
    sort: z.string().default('-cycle').exactOptional(),
    min_disbursements: z.string().exactOptional(),
    min_last_cash_on_hand_end_period: z.string().exactOptional(),
  }),
})
