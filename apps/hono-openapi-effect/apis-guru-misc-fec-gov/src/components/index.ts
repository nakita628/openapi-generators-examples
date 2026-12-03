import { Schema } from 'effect'

export const AuditCandidateSearchSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'AuditCandidateSearch' })

export type AuditCandidateSearch = Schema.Schema.Type<typeof AuditCandidateSearchSchema>

export const AuditCandidateSearchListSchema = Schema.Struct({
  results: Schema.optionalKey(Schema.Array(AuditCandidateSearchSchema)),
}).annotate({ identifier: 'AuditCandidateSearchList' })

export type AuditCandidateSearchList = Schema.Schema.Type<typeof AuditCandidateSearchListSchema>

export const AuditCaseSubCategorySchema = Schema.Struct({
  sub_category_id: Schema.optionalKey(Schema.String),
  sub_category_name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'AuditCaseSubCategory' })

export type AuditCaseSubCategory = Schema.Schema.Type<typeof AuditCaseSubCategorySchema>

export const AuditCaseCategoryRelationSchema = Schema.Struct({
  primary_category_id: Schema.optionalKey(Schema.String),
  primary_category_name: Schema.optionalKey(Schema.String),
  sub_category_list: Schema.optionalKey(Schema.Array(AuditCaseSubCategorySchema)),
}).annotate({ identifier: 'AuditCaseCategoryRelation' })

export type AuditCaseCategoryRelation = Schema.Schema.Type<typeof AuditCaseCategoryRelationSchema>

export const AuditCaseSchema = Schema.Struct({
  audit_case_id: Schema.optionalKey(Schema.String),
  audit_id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  candidate_id: Schema.optionalKey(Schema.String),
  candidate_name: Schema.optionalKey(Schema.String),
  committee_description: Schema.optionalKey(Schema.String),
  committee_designation: Schema.optionalKey(Schema.String),
  committee_id: Schema.optionalKey(Schema.String),
  committee_name: Schema.optionalKey(Schema.String),
  committee_type: Schema.optionalKey(Schema.String),
  cycle: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  far_release_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  link_to_report: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: '\nURL for retrieving the PDF document\n',
    }),
  ),
  primary_category_list: Schema.optionalKey(Schema.Array(AuditCaseCategoryRelationSchema)),
}).annotate({ identifier: 'AuditCase' })

export type AuditCase = Schema.Schema.Type<typeof AuditCaseSchema>

export const OffsetInfoSchema = Schema.Struct({
  count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  pages: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'OffsetInfo' })

export type OffsetInfo = Schema.Schema.Type<typeof OffsetInfoSchema>

export const AuditCaseCategoryRelationPageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(AuditCaseCategoryRelationSchema)),
}).annotate({ identifier: 'AuditCaseCategoryRelationPage' })

export type AuditCaseCategoryRelationPage = Schema.Schema.Type<
  typeof AuditCaseCategoryRelationPageSchema
>

export const AuditCasePageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(AuditCaseSchema)),
}).annotate({ identifier: 'AuditCasePage' })

export type AuditCasePage = Schema.Schema.Type<typeof AuditCasePageSchema>

export const AuditCaseSubCategoryPageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(AuditCaseSubCategorySchema)),
}).annotate({ identifier: 'AuditCaseSubCategoryPage' })

export type AuditCaseSubCategoryPage = Schema.Schema.Type<typeof AuditCaseSubCategoryPageSchema>

export const AuditCategoryRelationSchema = Schema.Struct({
  sub_category_id: Schema.optionalKey(Schema.String),
  sub_category_name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'AuditCategoryRelation' })

export type AuditCategoryRelation = Schema.Schema.Type<typeof AuditCategoryRelationSchema>

export const AuditCategorySchema = Schema.Struct({
  primary_category_id: Schema.optionalKey(Schema.String),
  primary_category_name: Schema.optionalKey(Schema.String),
  sub_category_list: Schema.optionalKey(Schema.Array(AuditCategoryRelationSchema)),
}).annotate({ identifier: 'AuditCategory' })

export type AuditCategory = Schema.Schema.Type<typeof AuditCategorySchema>

export const AuditCategoryPageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(AuditCategorySchema)),
}).annotate({ identifier: 'AuditCategoryPage' })

export type AuditCategoryPage = Schema.Schema.Type<typeof AuditCategoryPageSchema>

export const AuditCategoryRelationPageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(AuditCategoryRelationSchema)),
}).annotate({ identifier: 'AuditCategoryRelationPage' })

export type AuditCategoryRelationPage = Schema.Schema.Type<typeof AuditCategoryRelationPageSchema>

export const AuditCommitteeSearchSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'AuditCommitteeSearch' })

export type AuditCommitteeSearch = Schema.Schema.Type<typeof AuditCommitteeSearchSchema>

export const AuditCommitteeSearchListSchema = Schema.Struct({
  results: Schema.optionalKey(Schema.Array(AuditCommitteeSearchSchema)),
}).annotate({ identifier: 'AuditCommitteeSearchList' })

export type AuditCommitteeSearchList = Schema.Schema.Type<typeof AuditCommitteeSearchListSchema>

export const AuditPrimaryCategorySchema = Schema.Struct({
  primary_category_id: Schema.optionalKey(Schema.String),
  primary_category_name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'AuditPrimaryCategory' })

export type AuditPrimaryCategory = Schema.Schema.Type<typeof AuditPrimaryCategorySchema>

export const AuditPrimaryCategoryPageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(AuditPrimaryCategorySchema)),
}).annotate({ identifier: 'AuditPrimaryCategoryPage' })

export type AuditPrimaryCategoryPage = Schema.Schema.Type<typeof AuditPrimaryCategoryPageSchema>

export const BaseF3FilingSchema = Schema.Struct({
  amended_address: Schema.optionalKey(Schema.NullOr(Schema.String)),
  amended_by: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  amendment: Schema.optionalKey(Schema.NullOr(Schema.String)),
  amendment_chain: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
  beginning_image_number: Schema.optionalKey(Schema.String),
  candidate_first_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_last_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_middle_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_name: Schema.optionalKey(Schema.String),
  candidate_prefix: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_suffix: Schema.optionalKey(Schema.NullOr(Schema.String)),
  cash_on_hand_beginning_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())),
  ),
  city: Schema.optionalKey(Schema.NullOr(Schema.String)),
  committee_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    }),
  ),
  committee_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
    }),
  ),
  coverage_end_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  coverage_start_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  csv_url: Schema.optionalKey(Schema.String),
  district: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  document_description: Schema.optionalKey(Schema.String),
  election_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  election_state: Schema.optionalKey(Schema.NullOr(Schema.String)),
  f3z1: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  fec_file_id: Schema.optionalKey(Schema.String),
  fec_url: Schema.optionalKey(Schema.String),
  file_number: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  general_election: Schema.optionalKey(Schema.NullOr(Schema.String)),
  is_amended: Schema.optionalKey(Schema.Boolean),
  most_recent: Schema.optionalKey(Schema.Boolean),
  most_recent_filing: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  pdf_url: Schema.optionalKey(Schema.String),
  prefix: Schema.optionalKey(Schema.NullOr(Schema.String)),
  primary_election: Schema.optionalKey(Schema.NullOr(Schema.String)),
  receipt_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  report: Schema.optionalKey(Schema.NullOr(Schema.String)),
  report_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  report_year: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  rpt_pgi: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Election type \nConvention, Primary,\nGeneral, Special,\nRunoff etc.\n',
    }),
  ),
  runoff_election: Schema.optionalKey(Schema.NullOr(Schema.String)),
  sign_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  special_election: Schema.optionalKey(Schema.NullOr(Schema.String)),
  state: Schema.optionalKey(Schema.NullOr(Schema.String)),
  street_1: Schema.optionalKey(Schema.NullOr(Schema.String)),
  street_2: Schema.optionalKey(Schema.NullOr(Schema.String)),
  suffix: Schema.optionalKey(Schema.NullOr(Schema.String)),
  summary_lines: Schema.optionalKey(Schema.String),
  treasurer_first_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  treasurer_last_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  treasurer_middle_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  treasurer_name: Schema.optionalKey(Schema.String),
  zip: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'BaseF3Filing' })

export type BaseF3Filing = Schema.Schema.Type<typeof BaseF3FilingSchema>

export const BaseF3FilingPageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(BaseF3FilingSchema)),
}).annotate({ identifier: 'BaseF3FilingPage' })

export type BaseF3FilingPage = Schema.Schema.Type<typeof BaseF3FilingPageSchema>

export const BaseF3PFilingSchema = Schema.Struct({
  amended_by: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  amendment: Schema.optionalKey(Schema.NullOr(Schema.String)),
  amendment_chain: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
  beginning_image_number: Schema.optionalKey(Schema.String),
  cash_on_hand_beginning_period: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
  ),
  cash_on_hand_end_period: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
  ),
  city: Schema.optionalKey(Schema.NullOr(Schema.String)),
  committee_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    }),
  ),
  committee_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
    }),
  ),
  coverage_end_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  coverage_start_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  csv_url: Schema.optionalKey(Schema.String),
  debts_owed_by_committee: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
  ),
  debts_owed_to_committee: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
  ),
  document_description: Schema.optionalKey(Schema.String),
  election_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  election_state: Schema.optionalKey(Schema.NullOr(Schema.String)),
  expenditure_subject_to_limits: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
  ),
  fec_file_id: Schema.optionalKey(Schema.String),
  fec_url: Schema.optionalKey(Schema.String),
  file_number: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  general_election: Schema.optionalKey(Schema.NullOr(Schema.String)),
  is_amended: Schema.optionalKey(Schema.Boolean),
  most_recent: Schema.optionalKey(Schema.Boolean),
  most_recent_filing: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  net_contributions_cycle_to_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
  ),
  net_operating_expenditures_cycle_to_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
  ),
  pdf_url: Schema.optionalKey(Schema.String),
  prefix: Schema.optionalKey(Schema.NullOr(Schema.String)),
  primary_election: Schema.optionalKey(Schema.NullOr(Schema.String)),
  receipt_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  report: Schema.optionalKey(Schema.NullOr(Schema.String)),
  report_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  report_year: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  rpt_pgi: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Election type \nConvention, Primary,\nGeneral, Special,\nRunoff etc.\n',
    }),
  ),
  sign_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  state: Schema.optionalKey(Schema.NullOr(Schema.String)),
  street_1: Schema.optionalKey(Schema.NullOr(Schema.String)),
  street_2: Schema.optionalKey(Schema.NullOr(Schema.String)),
  subtotal_summary_period: Schema.optionalKey(Schema.NullOr(Schema.String)),
  suffix: Schema.optionalKey(Schema.NullOr(Schema.String)),
  summary_lines: Schema.optionalKey(Schema.String),
  treasurer_first_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  treasurer_last_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  treasurer_middle_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  treasurer_name: Schema.optionalKey(Schema.String),
  zip: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'BaseF3PFiling' })

export type BaseF3PFiling = Schema.Schema.Type<typeof BaseF3PFilingSchema>

export const BaseF3PFilingPageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(BaseF3PFilingSchema)),
}).annotate({ identifier: 'BaseF3PFilingPage' })

export type BaseF3PFilingPage = Schema.Schema.Type<typeof BaseF3PFilingPageSchema>

export const BaseF3XFilingSchema = Schema.Struct({
  amend_address: Schema.optionalKey(Schema.NullOr(Schema.String)),
  amended_by: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  amendment: Schema.optionalKey(Schema.NullOr(Schema.String)),
  amendment_chain: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
  beginning_image_number: Schema.optionalKey(Schema.String),
  city: Schema.optionalKey(Schema.NullOr(Schema.String)),
  committee_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    }),
  ),
  committee_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
    }),
  ),
  coverage_end_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  coverage_start_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  csv_url: Schema.optionalKey(Schema.String),
  document_description: Schema.optionalKey(Schema.String),
  election_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  election_state: Schema.optionalKey(Schema.NullOr(Schema.String)),
  fec_file_id: Schema.optionalKey(Schema.String),
  fec_url: Schema.optionalKey(Schema.String),
  file_number: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  is_amended: Schema.optionalKey(Schema.Boolean),
  most_recent: Schema.optionalKey(Schema.Boolean),
  most_recent_filing: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  pdf_url: Schema.optionalKey(Schema.String),
  qualified_multicandidate_committee: Schema.optionalKey(Schema.NullOr(Schema.String)),
  receipt_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  report: Schema.optionalKey(Schema.NullOr(Schema.String)),
  report_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  report_year: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  rpt_pgi: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Election type \nConvention, Primary,\nGeneral, Special,\nRunoff etc.\n',
    }),
  ),
  sign_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  state: Schema.optionalKey(Schema.NullOr(Schema.String)),
  street_1: Schema.optionalKey(Schema.NullOr(Schema.String)),
  street_2: Schema.optionalKey(Schema.NullOr(Schema.String)),
  summary_lines: Schema.optionalKey(Schema.String),
  zip: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'BaseF3XFiling' })

export type BaseF3XFiling = Schema.Schema.Type<typeof BaseF3XFilingSchema>

export const BaseF3XFilingPageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(BaseF3XFilingSchema)),
}).annotate({ identifier: 'BaseF3XFilingPage' })

export type BaseF3XFilingPage = Schema.Schema.Type<typeof BaseF3XFilingPageSchema>

export const CCTotalsByCandidateSchema = Schema.Struct({
  candidate_id: Schema.optionalKey(Schema.String),
  cycle: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  support_oppose_indicator: Schema.optionalKey(Schema.String),
  total: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'CCTotalsByCandidate' })

export type CCTotalsByCandidate = Schema.Schema.Type<typeof CCTotalsByCandidateSchema>

export const CCTotalsByCandidatePageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(CCTotalsByCandidateSchema)),
}).annotate({ identifier: 'CCTotalsByCandidatePage' })

export type CCTotalsByCandidatePage = Schema.Schema.Type<typeof CCTotalsByCandidatePageSchema>

export const CalendarDateSchema = Schema.Struct({
  all_day: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  calendar_category_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        '\nEach type of event has a calendar category with an integer id. Options are: Open Meetings: 32, Executive Sessions: 39, Public Hearings: 40,\nConferences: 33, Roundtables: 34, Election Dates: 36, Federal Holidays: 37, FEA Periods: 38, Commission Meetings: 20,\nReporting Deadlines: 21, Conferences and Outreach: 22, AOs and Rules: 23, Other: 24, Quarterly: 25, Monthly: 26,\nPre and Post-Elections: 27, EC Periods:28, and IE Periods: 29\n',
    }),
  ),
  category: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        '\nEach type of event has a calendar category with an integer id. Options are: Open Meetings: 32, Executive Sessions: 39, Public Hearings: 40,\nConferences: 33, Roundtables: 34, Election Dates: 36, Federal Holidays: 37, FEA Periods: 38, Commission Meetings: 20,\nReporting Deadlines: 21, Conferences and Outreach: 22, AOs and Rules: 23, Other: 24, Quarterly: 25, Monthly: 26,\nPre and Post-Elections: 27, EC Periods:28, and IE Periods: 29\n',
    }),
  ),
  description: Schema.optionalKey(Schema.String),
  end_date: Schema.optionalKey(Schema.String),
  event_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'An unique ID for an event. Useful for downloading a single event to your calendar. This ID is not a permanent, persistent ID.',
    }),
  ),
  location: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '\nCan be state address or room.\n' }),
  ),
  start_date: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description:
        'The state field only applies to election dates and reporting deadlines, reporting periods and all other dates do not have the array of states to filter on',
    }),
  ),
  summary: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '\nA url for that event\n' }),
  ),
}).annotate({ identifier: 'CalendarDate' })

export type CalendarDate = Schema.Schema.Type<typeof CalendarDateSchema>

export const CalendarDatePageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(CalendarDateSchema)),
}).annotate({ identifier: 'CalendarDatePage' })

export type CalendarDatePage = Schema.Schema.Type<typeof CalendarDatePageSchema>

export const CandidateSchema = Schema.Struct({
  active_through: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'Last year a candidate was active. This field is specific to the candidate_id so if the same person runs for another office, there may be a different record for them.',
    }),
  ),
  candidate_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
    }),
  ),
  candidate_inactive: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        ' Candidates who are actively seeking office. If no value is specified, all candidates\nare returned. When True is specified, only active candidates are returned. When False is\nspecified, only inactive candidates are returned.\n',
    }),
  ),
  candidate_status: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1, {
          expected: 'a string of at most 1 character',
        }),
      ),
    ).annotate({
      description:
        'One-letter code explaining if the candidate is:\n        - C present candidate\n        - F future candidate\n        - N not yet a candidate\n        - P prior candidate\n',
    }),
  ),
  cycles: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))).annotate({
      description:
        '\nTwo-year election cycle in which a candidate runs for office.\nCalculated from Form 2. The cycle begins with\nan odd year and is named for its ending, even year. This cycle follows\nthe traditional house election cycle and subdivides the presidential\nand Senate elections into comparable two-year blocks. To retrieve data for\nthe entire four years of a presidential term or six years of a senatorial term,\nyou will need the `election_full` flag.\n',
    }),
  ),
  district: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 2, {
          expected: 'a string of at most 2 characters',
        }),
      ),
    ).annotate({
      description:
        'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
    }),
  ),
  district_number: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'One-letter code explaining if the candidate is:\n        - C present candidate\n        - F future candidate\n        - N not yet a candidate\n        - P prior candidate\n',
    }),
  ),
  election_districts: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description:
        'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
    }),
  ),
  election_years: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))).annotate({
      description: 'Years in which a candidate ran for office.',
    }),
  ),
  federal_funds_flag: Schema.optionalKey(Schema.Boolean),
  first_file_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description:
        "The day the FEC received the candidate's first filing. This is a F2 candidate registration.",
    }),
  ),
  has_raised_funds: Schema.optionalKey(Schema.Boolean),
  inactive_election_years: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))).annotate({
      description: 'inactive years',
    }),
  ),
  incumbent_challenge: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1, {
          expected: 'a string of at most 1 character',
        }),
      ),
    ).annotate({
      description:
        "One-letter code ('I', 'C', 'O') explaining if the candidate is an incumbent, a challenger, or if the seat is open.",
    }),
  ),
  incumbent_challenge_full: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 10, {
          expected: 'a string of at most 10 characters',
        }),
      ),
    ).annotate({
      description:
        'Explains if the candidate is an incumbent, a challenger, or if the seat is open.',
    }),
  ),
  last_f2_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: "The day the FEC received the candidate's most recent Form 2" }),
  ),
  last_file_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: "The day the FEC received the candidate's most recent filing" }),
  ),
  load_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'Date the information was loaded into the FEC systems. This can be affected by reseting systems and other factors, refer to receipt_date for the day that the FEC received the paper or electronic document. Keep in mind that paper filings take more time to process and there can be a lag between load_date and receipt_date. This field can be helpful to identify paper records that have been processed recently.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({ description: 'Name of candidate running for office' }),
  ),
  office: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1, {
          expected: 'a string of at most 1 character',
        }),
      ),
    ).annotate({ description: 'Federal office candidate runs for: H, S or P' }),
  ),
  office_full: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 9, {
          expected: 'a string of at most 9 characters',
        }),
      ),
    ).annotate({ description: 'Federal office candidate runs for: House, Senate or presidential' }),
  ),
  party: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 3, {
          expected: 'a string of at most 3 characters',
        }),
      ),
    ).annotate({
      description:
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    }),
  ),
  party_full: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({ description: 'Party affiliated with a candidate or committee' }),
  ),
  principal_committees: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        affiliated_committee_name: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ).annotate({ description: '\nAffiliated committee or connected organization\n' }),
        ),
        candidate_ids: Schema.optionalKey(
          Schema.NullOr(Schema.Array(Schema.String)).annotate({
            description:
              '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
          }),
        ),
        committee_id: Schema.String.annotate({
          description:
            "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
        }),
        committee_type: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1, {
                expected: 'a string of at most 1 character',
              }),
            ),
          ).annotate({
            description:
              'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
          }),
        ),
        committee_type_full: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ),
          ).annotate({
            description:
              'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
          }),
        ),
        cycles: Schema.optionalKey(
          Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))).annotate({
            description:
              '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
          }),
        ),
        designation: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1, {
                expected: 'a string of at most 1 character',
              }),
            ),
          ).annotate({
            description:
              'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
          }),
        ),
        designation_full: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 25, {
                expected: 'a string of at most 25 characters',
              }),
            ),
          ).annotate({
            description:
              'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
          }),
        ),
        filing_frequency: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1, {
                expected: 'a string of at most 1 character',
              }),
            ),
          ).annotate({
            description:
              'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
          }),
        ),
        first_f1_date: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ).annotate({ description: "The day the FEC received the committee's first Form 1" }),
        ),
        first_file_date: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ).annotate({
            description:
              "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
          }),
        ),
        last_f1_date: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ).annotate({
            description: "The day the FEC received the committee's most recent Form 1",
          }),
        ),
        last_file_date: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ).annotate({
            description: "The day the FEC received the committee's most recent filing",
          }),
        ),
        name: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ).annotate({
            description:
              'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
          }),
        ),
        organization_type: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1, {
                expected: 'a string of at most 1 character',
              }),
            ),
          ).annotate({
            description:
              'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
          }),
        ),
        organization_type_full: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ).annotate({
            description:
              'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
          }),
        ),
        party: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 3, {
                expected: 'a string of at most 3 characters',
              }),
            ),
          ).annotate({
            description:
              'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
          }),
        ),
        party_full: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ),
          ).annotate({
            description:
              'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
          }),
        ),
        state: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2, {
                expected: 'a string of at most 2 characters',
              }),
            ),
          ).annotate({
            description: "\nState of the committee's address as filed on the Form 1\n",
          }),
        ),
        treasurer_name: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ).annotate({
            description:
              "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
          }),
        ),
      }),
    ),
  ),
  state: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 2, {
          expected: 'a string of at most 2 characters',
        }),
      ),
    ).annotate({ description: 'US state or territory where a candidate runs for office' }),
  ),
}).annotate({ identifier: 'Candidate' })

export type Candidate = Schema.Schema.Type<typeof CandidateSchema>

export const CandidateCommitteeTotalsHouseSenateSchema = Schema.Struct({
  all_other_loans: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  candidate_contribution: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  candidate_election_year: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
  }),
  candidate_id: Schema.String.annotate({
    description:
      '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
  }),
  contribution_refunds: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  contributions: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Contribution' }),
  ),
  coverage_end_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  coverage_start_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  cycle: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
  }),
  disbursements: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Disbursements' }),
  ),
  election_full: Schema.Boolean,
  exempt_legal_accounting_disbursement: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  federal_funds: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  fundraising_disbursements: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  individual_contributions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  individual_itemized_contributions: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less.',
    }),
  ),
  individual_unitemized_contributions: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total.',
    }),
  ),
  last_beginning_image_number: Schema.optionalKey(Schema.String),
  last_cash_on_hand_end_period: Schema.optionalKey(Schema.Number),
  last_debts_owed_by_committee: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  last_debts_owed_to_committee: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  last_net_contributions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  last_net_operating_expenditures: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  last_report_type_full: Schema.optionalKey(Schema.NullOr(Schema.String)),
  last_report_year: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  loan_repayments: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  loan_repayments_candidate_loans: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  loan_repayments_other_loans: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  loans: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  loans_made_by_candidate: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  net_contributions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  net_operating_expenditures: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  offsets_to_fundraising_expenditures: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  offsets_to_legal_accounting: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  offsets_to_operating_expenditures: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  operating_expenditures: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  other_disbursements: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  other_political_committee_contributions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  other_receipts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  political_party_committee_contributions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  receipts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  refunded_individual_contributions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  refunded_other_political_committee_contributions: Schema.optionalKey(
    Schema.NullOr(Schema.Number),
  ),
  refunded_political_party_committee_contributions: Schema.optionalKey(
    Schema.NullOr(Schema.Number),
  ),
  total_offsets_to_operating_expenditures: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  transaction_coverage_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  transfers_from_other_authorized_committee: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  transfers_to_other_authorized_committee: Schema.optionalKey(Schema.NullOr(Schema.Number)),
}).annotate({ identifier: 'CandidateCommitteeTotalsHouseSenate' })

export type CandidateCommitteeTotalsHouseSenate = Schema.Schema.Type<
  typeof CandidateCommitteeTotalsHouseSenateSchema
>

export const CandidateCommitteeTotalsHouseSenatePageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(CandidateCommitteeTotalsHouseSenateSchema)),
}).annotate({ identifier: 'CandidateCommitteeTotalsHouseSenatePage' })

export type CandidateCommitteeTotalsHouseSenatePage = Schema.Schema.Type<
  typeof CandidateCommitteeTotalsHouseSenatePageSchema
>

export const CandidateCommitteeTotalsPresidentialSchema = Schema.Struct({
  candidate_contribution: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  candidate_election_year: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
  }),
  candidate_id: Schema.String.annotate({
    description:
      '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
  }),
  contribution_refunds: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  contributions: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Contribution' }),
  ),
  coverage_end_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  coverage_start_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  cycle: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
  }),
  disbursements: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Disbursements' }),
  ),
  election_full: Schema.Boolean,
  exempt_legal_accounting_disbursement: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  federal_funds: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  fundraising_disbursements: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  individual_contributions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  individual_itemized_contributions: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less.',
    }),
  ),
  individual_unitemized_contributions: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total.',
    }),
  ),
  last_beginning_image_number: Schema.optionalKey(Schema.String),
  last_cash_on_hand_end_period: Schema.optionalKey(Schema.Number),
  last_debts_owed_by_committee: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  last_debts_owed_to_committee: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  last_report_type_full: Schema.optionalKey(Schema.NullOr(Schema.String)),
  last_report_year: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  loan_repayments_made: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  loans_received: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  loans_received_from_candidate: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  net_contributions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  net_operating_expenditures: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  offsets_to_fundraising_expenditures: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  offsets_to_legal_accounting: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  offsets_to_operating_expenditures: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  operating_expenditures: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  other_disbursements: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  other_loans_received: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  other_political_committee_contributions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  other_receipts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  political_party_committee_contributions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  receipts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  refunded_individual_contributions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  refunded_other_political_committee_contributions: Schema.optionalKey(
    Schema.NullOr(Schema.Number),
  ),
  refunded_political_party_committee_contributions: Schema.optionalKey(
    Schema.NullOr(Schema.Number),
  ),
  repayments_loans_made_by_candidate: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  repayments_other_loans: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_offsets_to_operating_expenditures: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  transaction_coverage_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  transfers_from_affiliated_committee: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  transfers_to_other_authorized_committee: Schema.optionalKey(Schema.NullOr(Schema.Number)),
}).annotate({ identifier: 'CandidateCommitteeTotalsPresidential' })

export type CandidateCommitteeTotalsPresidential = Schema.Schema.Type<
  typeof CandidateCommitteeTotalsPresidentialSchema
>

export const CandidateCommitteeTotalsPresidentialPageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(CandidateCommitteeTotalsPresidentialSchema)),
}).annotate({ identifier: 'CandidateCommitteeTotalsPresidentialPage' })

export type CandidateCommitteeTotalsPresidentialPage = Schema.Schema.Type<
  typeof CandidateCommitteeTotalsPresidentialPageSchema
>

export const CandidateDetailSchema = Schema.Struct({
  active_through: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'Last year a candidate was active. This field is specific to the candidate_id so if the same person runs for another office, there may be a different record for them.',
    }),
  ),
  address_city: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({ description: "City of candidate's address, as reported on their Form 2." }),
  ),
  address_state: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 2, {
          expected: 'a string of at most 2 characters',
        }),
      ),
    ).annotate({ description: "State of candidate's address, as reported on their Form 2." }),
  ),
  address_street_1: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 200, {
          expected: 'a string of at most 200 characters',
        }),
      ),
    ).annotate({ description: "Street of candidate's address, as reported on their Form 2." }),
  ),
  address_street_2: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 200, {
          expected: 'a string of at most 200 characters',
        }),
      ),
    ).annotate({
      description:
        "Additional street information of candidate's address, as reported on their Form 2.",
    }),
  ),
  address_zip: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 10, {
          expected: 'a string of at most 10 characters',
        }),
      ),
    ).annotate({ description: "Zip code of candidate's address, as reported on their Form 2." }),
  ),
  candidate_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
    }),
  ),
  candidate_inactive: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'True indicates that a candidate is inactive.',
    }),
  ),
  candidate_status: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1, {
          expected: 'a string of at most 1 character',
        }),
      ),
    ).annotate({
      description:
        'One-letter code explaining if the candidate is:\n        - C present candidate\n        - F future candidate\n        - N not yet a candidate\n        - P prior candidate\n',
    }),
  ),
  cycles: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))).annotate({
      description:
        '\nTwo-year election cycle in which a candidate runs for office.\nCalculated from Form 2. The cycle begins with\nan odd year and is named for its ending, even year. This cycle follows\nthe traditional house election cycle and subdivides the presidential\nand Senate elections into comparable two-year blocks. To retrieve data for\nthe entire four years of a presidential term or six years of a senatorial term,\nyou will need the `election_full` flag.\n',
    }),
  ),
  district: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 2, {
          expected: 'a string of at most 2 characters',
        }),
      ),
    ).annotate({
      description:
        'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
    }),
  ),
  district_number: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'One-letter code explaining if the candidate is:\n        - C present candidate\n        - F future candidate\n        - N not yet a candidate\n        - P prior candidate\n',
    }),
  ),
  election_districts: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description:
        'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
    }),
  ),
  election_years: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))).annotate({
      description: 'Years in which a candidate ran for office.',
    }),
  ),
  federal_funds_flag: Schema.optionalKey(Schema.Boolean),
  first_file_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description:
        "The day the FEC received the candidate's first filing. This is a F2 candidate registration.",
    }),
  ),
  flags: Schema.optionalKey(Schema.NullOr(Schema.String)),
  has_raised_funds: Schema.optionalKey(Schema.Boolean),
  incumbent_challenge: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1, {
          expected: 'a string of at most 1 character',
        }),
      ),
    ).annotate({
      description:
        "One-letter code ('I', 'C', 'O') explaining if the candidate is an incumbent, a challenger, or if the seat is open.",
    }),
  ),
  incumbent_challenge_full: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 10, {
          expected: 'a string of at most 10 characters',
        }),
      ),
    ).annotate({
      description:
        'Explains if the candidate is an incumbent, a challenger, or if the seat is open.',
    }),
  ),
  last_f2_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: "The day the FEC received the candidate's most recent Form 2" }),
  ),
  last_file_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: "The day the FEC received the candidate's most recent filing" }),
  ),
  load_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'Date the information was loaded into the FEC systems. This can be affected by reseting systems and other factors, refer to receipt_date for the day that the FEC received the paper or electronic document. Keep in mind that paper filings take more time to process and there can be a lag between load_date and receipt_date. This field can be helpful to identify paper records that have been processed recently.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({ description: 'Name of candidate running for office' }),
  ),
  office: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1, {
          expected: 'a string of at most 1 character',
        }),
      ),
    ).annotate({ description: 'Federal office candidate runs for: H, S or P' }),
  ),
  office_full: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 9, {
          expected: 'a string of at most 9 characters',
        }),
      ),
    ).annotate({ description: 'Federal office candidate runs for: House, Senate or presidential' }),
  ),
  party: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 3, {
          expected: 'a string of at most 3 characters',
        }),
      ),
    ).annotate({
      description:
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    }),
  ),
  party_full: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({ description: 'Party affiliated with a candidate or committee' }),
  ),
  state: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 2, {
          expected: 'a string of at most 2 characters',
        }),
      ),
    ).annotate({ description: 'US state or territory where a candidate runs for office' }),
  ),
}).annotate({ identifier: 'CandidateDetail' })

export type CandidateDetail = Schema.Schema.Type<typeof CandidateDetailSchema>

export const CandidateDetailPageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(CandidateDetailSchema)),
}).annotate({ identifier: 'CandidateDetailPage' })

export type CandidateDetailPage = Schema.Schema.Type<typeof CandidateDetailPageSchema>

export const CandidateFlagsSchema = Schema.Struct({
  candidate_id: Schema.String.annotate({
    description:
      '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
  }),
  federal_funds_flag: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'A boolean the describes if a presidential candidate has accepted federal funds. The flag will be false for House and Senate candidates.',
    }),
  ),
  has_raised_funds: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        "A boolean that describes if a candidate's committee has ever received any receipts for their campaign for this particular office. (Candidates have separate candidate IDs for each office.)",
    }),
  ),
}).annotate({ identifier: 'CandidateFlags' })

export type CandidateFlags = Schema.Schema.Type<typeof CandidateFlagsSchema>

export const CandidateFlagsPageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(CandidateFlagsSchema)),
}).annotate({ identifier: 'CandidateFlagsPage' })

export type CandidateFlagsPage = Schema.Schema.Type<typeof CandidateFlagsPageSchema>

export const CandidateHistorySchema = Schema.Struct({
  active_through: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'Last year a candidate was active. This field is specific to the candidate_id so if the same person runs for another office, there may be a different record for them.',
    }),
  ),
  address_city: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({ description: "City of candidate's address, as reported on their Form 2." }),
  ),
  address_state: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 2, {
          expected: 'a string of at most 2 characters',
        }),
      ),
    ).annotate({ description: "State of candidate's address, as reported on their Form 2." }),
  ),
  address_street_1: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 200, {
          expected: 'a string of at most 200 characters',
        }),
      ),
    ).annotate({ description: "Street of candidate's address, as reported on their Form 2." }),
  ),
  address_street_2: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 200, {
          expected: 'a string of at most 200 characters',
        }),
      ),
    ).annotate({
      description:
        "Additional street information of candidate's address, as reported on their Form 2.",
    }),
  ),
  address_zip: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 10, {
          expected: 'a string of at most 10 characters',
        }),
      ),
    ).annotate({ description: "Zip code of candidate's address, as reported on their Form 2." }),
  ),
  candidate_election_year: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: 'The last year of the cycle for this election.',
    }),
  ),
  candidate_id: Schema.String.annotate({
    description:
      '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
  }),
  candidate_inactive: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: '\nTrue indicates that a candidate is inactive.\n',
    }),
  ),
  candidate_status: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1, {
          expected: 'a string of at most 1 character',
        }),
      ),
    ).annotate({
      description:
        'One-letter code explaining if the candidate is:\n        - C present candidate\n        - F future candidate\n        - N not yet a candidate\n        - P prior candidate\n',
    }),
  ),
  cycles: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))).annotate({
      description:
        '\nTwo-year election cycle in which a candidate runs for office.\nCalculated from Form 2. The cycle begins with\nan odd year and is named for its ending, even year. This cycle follows\nthe traditional house election cycle and subdivides the presidential\nand Senate elections into comparable two-year blocks. To retrieve data for\nthe entire four years of a presidential term or six years of a senatorial term,\nyou will need the `election_full` flag.\n',
    }),
  ),
  district: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 2, {
          expected: 'a string of at most 2 characters',
        }),
      ),
    ).annotate({
      description:
        'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
    }),
  ),
  district_number: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'One-letter code explaining if the candidate is:\n        - C present candidate\n        - F future candidate\n        - N not yet a candidate\n        - P prior candidate\n',
    }),
  ),
  election_districts: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description:
        'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
    }),
  ),
  election_years: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))).annotate({
      description: 'Years in which a candidate ran for office.',
    }),
  ),
  fec_cycles_in_election: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))).annotate({
      description: 'FEC cycles are included in candidate election years.',
    }),
  ),
  first_file_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description:
        "The day the FEC received the candidate's first filing. This is a F2 candidate registration.",
    }),
  ),
  flags: Schema.optionalKey(Schema.NullOr(Schema.String)),
  incumbent_challenge: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1, {
          expected: 'a string of at most 1 character',
        }),
      ),
    ).annotate({
      description:
        "One-letter code ('I', 'C', 'O') explaining if the candidate is an incumbent, a challenger, or if the seat is open.",
    }),
  ),
  incumbent_challenge_full: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 10, {
          expected: 'a string of at most 10 characters',
        }),
      ),
    ).annotate({
      description:
        'Explains if the candidate is an incumbent, a challenger, or if the seat is open.',
    }),
  ),
  last_f2_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: "The day the FEC received the candidate's most recent Form 2" }),
  ),
  last_file_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: "The day the FEC received the candidate's most recent filing" }),
  ),
  load_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'Date the information was loaded into the FEC systems. This can be affected by reseting systems and other factors, refer to receipt_date for the day that the FEC received the paper or electronic document. Keep in mind that paper filings take more time to process and there can be a lag between load_date and receipt_date. This field can be helpful to identify paper records that have been processed recently.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({ description: 'Name of candidate running for office' }),
  ),
  office: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1, {
          expected: 'a string of at most 1 character',
        }),
      ),
    ).annotate({ description: 'Federal office candidate runs for: H, S or P' }),
  ),
  office_full: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 9, {
          expected: 'a string of at most 9 characters',
        }),
      ),
    ).annotate({ description: 'Federal office candidate runs for: House, Senate or presidential' }),
  ),
  party: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 3, {
          expected: 'a string of at most 3 characters',
        }),
      ),
    ).annotate({
      description:
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    }),
  ),
  party_full: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({ description: 'Party affiliated with a candidate or committee' }),
  ),
  rounded_election_years: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))).annotate({
      description: 'Rounded election years in which a candidate ran for office',
    }),
  ),
  state: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 2, {
          expected: 'a string of at most 2 characters',
        }),
      ),
    ).annotate({ description: 'US state or territory where a candidate runs for office' }),
  ),
  two_year_period: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      '\nTwo-year election cycle in which a candidate runs for office.\nCalculated from Form 2. The cycle begins with\nan odd year and is named for its ending, even year. This cycle follows\nthe traditional house election cycle and subdivides the presidential\nand Senate elections into comparable two-year blocks. To retrieve data for\nthe entire four years of a presidential term or six years of a senatorial term,\nyou will need the `election_full` flag.\n',
  }),
}).annotate({ identifier: 'CandidateHistory' })

export type CandidateHistory = Schema.Schema.Type<typeof CandidateHistorySchema>

export const CandidateHistoryPageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(CandidateHistorySchema)),
}).annotate({ identifier: 'CandidateHistoryPage' })

export type CandidateHistoryPage = Schema.Schema.Type<typeof CandidateHistoryPageSchema>

export const CandidateHistoryTotalSchema = Schema.Struct({
  active_through: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'Last year a candidate was active. This field is specific to the candidate_id so if the same person runs for another office, there may be a different record for them.',
    }),
  ),
  address_city: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({ description: "City of candidate's address, as reported on their Form 2." }),
  ),
  address_state: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 2, {
          expected: 'a string of at most 2 characters',
        }),
      ),
    ).annotate({ description: "State of candidate's address, as reported on their Form 2." }),
  ),
  address_street_1: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 200, {
          expected: 'a string of at most 200 characters',
        }),
      ),
    ).annotate({ description: "Street of candidate's address, as reported on their Form 2." }),
  ),
  address_street_2: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 200, {
          expected: 'a string of at most 200 characters',
        }),
      ),
    ).annotate({
      description:
        "Additional street information of candidate's address, as reported on their Form 2.",
    }),
  ),
  address_zip: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 10, {
          expected: 'a string of at most 10 characters',
        }),
      ),
    ).annotate({ description: "Zip code of candidate's address, as reported on their Form 2." }),
  ),
  candidate_election_year: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: 'The last year of the cycle for this election.',
    }),
  ),
  candidate_id: Schema.String.annotate({
    description:
      '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
  }),
  candidate_inactive: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: '\nTrue indicates that a candidate is inactive.\n',
    }),
  ),
  candidate_status: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1, {
          expected: 'a string of at most 1 character',
        }),
      ),
    ).annotate({
      description:
        'One-letter code explaining if the candidate is:\n        - C present candidate\n        - F future candidate\n        - N not yet a candidate\n        - P prior candidate\n',
    }),
  ),
  cash_on_hand_end_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Ending cash balance on the most recent filing',
    }),
  ),
  coverage_end_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: 'Ending date of the reporting period' }),
  ),
  coverage_start_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: 'Beginning date of the reporting period' }),
  ),
  cycle: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
  }),
  cycles: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))).annotate({
      description:
        '\nTwo-year election cycle in which a candidate runs for office.\nCalculated from Form 2. The cycle begins with\nan odd year and is named for its ending, even year. This cycle follows\nthe traditional house election cycle and subdivides the presidential\nand Senate elections into comparable two-year blocks. To retrieve data for\nthe entire four years of a presidential term or six years of a senatorial term,\nyou will need the `election_full` flag.\n',
    }),
  ),
  debts_owed_by_committee: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Debts owed by the committee' }),
  ),
  disbursements: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  district: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 2, {
          expected: 'a string of at most 2 characters',
        }),
      ),
    ).annotate({
      description:
        'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
    }),
  ),
  district_number: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'One-letter code explaining if the candidate is:\n        - C present candidate\n        - F future candidate\n        - N not yet a candidate\n        - P prior candidate\n',
    }),
  ),
  election_districts: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description:
        'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
    }),
  ),
  election_year: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Year of election' }),
  ),
  election_years: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))).annotate({
      description: 'Years in which a candidate ran for office.',
    }),
  ),
  fec_cycles_in_election: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))).annotate({
      description: 'FEC cycles are included in candidate election years.',
    }),
  ),
  federal_funds_flag: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'A boolean the describes if a presidential candidate has accepted federal funds. The flag will be false for House and Senate candidates.',
    }),
  ),
  first_file_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description:
        "The day the FEC received the candidate's first filing. This is a F2 candidate registration.",
    }),
  ),
  flags: Schema.optionalKey(Schema.NullOr(Schema.String)),
  has_raised_funds: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        "A boolean that describes if a candidate's committee has ever received any receipts for their campaign for this particular office. (Candidates have separate candidate IDs for each office.)",
    }),
  ),
  incumbent_challenge: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1, {
          expected: 'a string of at most 1 character',
        }),
      ),
    ).annotate({
      description:
        "One-letter code ('I', 'C', 'O') explaining if the candidate is an incumbent, a challenger, or if the seat is open.",
    }),
  ),
  incumbent_challenge_full: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 10, {
          expected: 'a string of at most 10 characters',
        }),
      ),
    ).annotate({
      description:
        'Explains if the candidate is an incumbent, a challenger, or if the seat is open.',
    }),
  ),
  individual_itemized_contributions: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less.',
    }),
  ),
  is_election: Schema.Boolean,
  last_f2_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: "The day the FEC received the candidate's most recent Form 2" }),
  ),
  last_file_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: "The day the FEC received the candidate's most recent filing" }),
  ),
  load_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'Date the information was loaded into the FEC systems. This can be affected by reseting systems and other factors, refer to receipt_date for the day that the FEC received the paper or electronic document. Keep in mind that paper filings take more time to process and there can be a lag between load_date and receipt_date. This field can be helpful to identify paper records that have been processed recently.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({ description: 'Name of candidate running for office' }),
  ),
  office: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1, {
          expected: 'a string of at most 1 character',
        }),
      ),
    ).annotate({ description: 'Federal office candidate runs for: H, S or P' }),
  ),
  office_full: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 9, {
          expected: 'a string of at most 9 characters',
        }),
      ),
    ).annotate({ description: 'Federal office candidate runs for: House, Senate or presidential' }),
  ),
  other_political_committee_contributions: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Other committees contributions' }),
  ),
  party: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 3, {
          expected: 'a string of at most 3 characters',
        }),
      ),
    ).annotate({
      description:
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    }),
  ),
  party_full: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({ description: 'Party affiliated with a candidate or committee' }),
  ),
  receipts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  rounded_election_years: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))).annotate({
      description: 'Rounded election years in which a candidate ran for office',
    }),
  ),
  state: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 2, {
          expected: 'a string of at most 2 characters',
        }),
      ),
    ).annotate({ description: 'US state or territory where a candidate runs for office' }),
  ),
  transfers_from_other_authorized_committee: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Transfers from authorized committees' }),
  ),
  two_year_period: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      '\nTwo-year election cycle in which a candidate runs for office.\nCalculated from Form 2. The cycle begins with\nan odd year and is named for its ending, even year. This cycle follows\nthe traditional house election cycle and subdivides the presidential\nand Senate elections into comparable two-year blocks. To retrieve data for\nthe entire four years of a presidential term or six years of a senatorial term,\nyou will need the `election_full` flag.\n',
  }),
}).annotate({ identifier: 'CandidateHistoryTotal' })

export type CandidateHistoryTotal = Schema.Schema.Type<typeof CandidateHistoryTotalSchema>

export const CandidateHistoryTotalPageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(CandidateHistoryTotalSchema)),
}).annotate({ identifier: 'CandidateHistoryTotalPage' })

export type CandidateHistoryTotalPage = Schema.Schema.Type<typeof CandidateHistoryTotalPageSchema>

export const CandidatePageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(CandidateSchema)),
}).annotate({ identifier: 'CandidatePage' })

export type CandidatePage = Schema.Schema.Type<typeof CandidatePageSchema>

export const CandidateSearchSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  office_sought: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'CandidateSearch' })

export type CandidateSearch = Schema.Schema.Type<typeof CandidateSearchSchema>

export const CandidateSearchListSchema = Schema.Struct({
  results: Schema.optionalKey(Schema.Array(CandidateSearchSchema)),
}).annotate({ identifier: 'CandidateSearchList' })

export type CandidateSearchList = Schema.Schema.Type<typeof CandidateSearchListSchema>

export const CandidateTotalSchema = Schema.Struct({
  candidate_id: Schema.String.annotate({
    description:
      '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
  }),
  candidate_inactive: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: '\nTrue indicates that a candidate is inactive.\n',
    }),
  ),
  cash_on_hand_end_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Ending cash balance on the most recent filing',
    }),
  ),
  coverage_end_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: 'Ending date of the reporting period' }),
  ),
  coverage_start_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: 'Beginning date of the reporting period' }),
  ),
  cycle: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
  }),
  debts_owed_by_committee: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Debts owed by the committee' }),
  ),
  disbursements: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  district: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 2, {
          expected: 'a string of at most 2 characters',
        }),
      ),
    ).annotate({
      description:
        'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
    }),
  ),
  district_number: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
    }),
  ),
  election_year: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Year of election' }),
  ),
  federal_funds_flag: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'A boolean the describes if a presidential candidate has accepted federal funds. The flag will be false for House and Senate candidates.',
    }),
  ),
  has_raised_funds: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        "A boolean that describes if a candidate's committee has ever received any receipts for their campaign for this particular office. (Candidates have separate candidate IDs for each office.)",
    }),
  ),
  individual_itemized_contributions: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less.',
    }),
  ),
  is_election: Schema.Boolean,
  office: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1, {
          expected: 'a string of at most 1 character',
        }),
      ),
    ).annotate({ description: 'Federal office candidate runs for: H, S or P' }),
  ),
  other_political_committee_contributions: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Other committees contributions' }),
  ),
  party: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 3, {
          expected: 'a string of at most 3 characters',
        }),
      ),
    ).annotate({
      description:
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    }),
  ),
  receipts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  state: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 2, {
          expected: 'a string of at most 2 characters',
        }),
      ),
    ).annotate({ description: 'US state or territory where a candidate runs for office' }),
  ),
  transfers_from_other_authorized_committee: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Transfers from authorized committees' }),
  ),
}).annotate({ identifier: 'CandidateTotal' })

export type CandidateTotal = Schema.Schema.Type<typeof CandidateTotalSchema>

export const CandidateTotalAggregateSchema = Schema.Struct({
  district: Schema.optionalKey(Schema.String),
  district_number: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  election_year: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  office: Schema.optionalKey(Schema.String),
  party: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(Schema.String),
  total_cash_on_hand_end_period: Schema.optionalKey(Schema.Number),
  total_debts_owed_by_committee: Schema.optionalKey(Schema.Number),
  total_disbursements: Schema.optionalKey(Schema.Number),
  total_individual_itemized_contributions: Schema.optionalKey(Schema.Number),
  total_other_political_committee_contributions: Schema.optionalKey(Schema.Number),
  total_receipts: Schema.optionalKey(Schema.Number),
  total_transfers_from_other_authorized_committee: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'CandidateTotalAggregate' })

export type CandidateTotalAggregate = Schema.Schema.Type<typeof CandidateTotalAggregateSchema>

export const CandidateTotalAggregatePageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(CandidateTotalAggregateSchema)),
}).annotate({ identifier: 'CandidateTotalAggregatePage' })

export type CandidateTotalAggregatePage = Schema.Schema.Type<
  typeof CandidateTotalAggregatePageSchema
>

export const CandidateTotalPageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(CandidateTotalSchema)),
}).annotate({ identifier: 'CandidateTotalPage' })

export type CandidateTotalPage = Schema.Schema.Type<typeof CandidateTotalPageSchema>

export const CommitteeSchema = Schema.Struct({
  affiliated_committee_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({ description: '\nAffiliated committee or connected organization\n' }),
  ),
  candidate_ids: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
    }),
  ),
  committee_id: Schema.String.annotate({
    description:
      "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  }),
  committee_type: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1, {
          expected: 'a string of at most 1 character',
        }),
      ),
    ).annotate({
      description:
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    }),
  ),
  committee_type_full: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({
      description:
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    }),
  ),
  cycles: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))).annotate({
      description:
        '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
    }),
  ),
  designation: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1, {
          expected: 'a string of at most 1 character',
        }),
      ),
    ).annotate({
      description:
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
    }),
  ),
  designation_full: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 25, {
          expected: 'a string of at most 25 characters',
        }),
      ),
    ).annotate({
      description:
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
    }),
  ),
  filing_frequency: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1, {
          expected: 'a string of at most 1 character',
        }),
      ),
    ).annotate({
      description:
        'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
    }),
  ),
  first_f1_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: "The day the FEC received the committee's first Form 1" }),
  ),
  first_file_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description:
        "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
    }),
  ),
  last_f1_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: "The day the FEC received the committee's most recent Form 1" }),
  ),
  last_file_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: "The day the FEC received the committee's most recent filing" }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({
      description:
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
    }),
  ),
  organization_type: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1, {
          expected: 'a string of at most 1 character',
        }),
      ),
    ).annotate({
      description:
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    }),
  ),
  organization_type_full: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({
      description:
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    }),
  ),
  party: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 3, {
          expected: 'a string of at most 3 characters',
        }),
      ),
    ).annotate({
      description:
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    }),
  ),
  party_full: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({
      description:
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    }),
  ),
  sponsor_candidate_ids: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office. This is a filter for Leadership PAC sponsor.\n',
    }),
  ),
  sponsor_candidate_list: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        sponsor_candidate_id: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
          }),
        ),
        sponsor_candidate_name: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ).annotate({ description: 'Name of candidate running for office' }),
        ),
      }),
    ),
  ),
  state: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 2, {
          expected: 'a string of at most 2 characters',
        }),
      ),
    ).annotate({ description: "\nState of the committee's address as filed on the Form 1\n" }),
  ),
  treasurer_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({
      description:
        "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
    }),
  ),
}).annotate({ identifier: 'Committee' })

export type Committee = Schema.Schema.Type<typeof CommitteeSchema>

export const CommitteeDetailSchema = Schema.Struct({
  affiliated_committee_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({ description: '\nAffiliated committee or connected organization\n' }),
  ),
  candidate_ids: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
    }),
  ),
  city: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({ description: '\nCity of committee as reported on the Form 1\n' }),
  ),
  committee_id: Schema.String.annotate({
    description:
      "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  }),
  committee_type: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1, {
          expected: 'a string of at most 1 character',
        }),
      ),
    ).annotate({
      description:
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    }),
  ),
  committee_type_full: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({
      description:
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    }),
  ),
  custodian_city: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({ description: '\nCity of committee custodian as reported on the Form 1\n' }),
  ),
  custodian_name_1: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({ description: '\nName 1 of committee custodian as reported on the Form 1\n' }),
  ),
  custodian_name_2: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({ description: '\nName 2 of committee custodian as reported on the Form 1\n' }),
  ),
  custodian_name_full: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({ description: '\nFull name of committee custodian as reported on the Form 1\n' }),
  ),
  custodian_name_middle: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({ description: '\nMiddle name of committee custodian as reported on the Form 1\n' }),
  ),
  custodian_name_prefix: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({ description: '\nName prefix of committee custodian as reported on the Form 1\n' }),
  ),
  custodian_name_suffix: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({
      description: '\nSuffix name of the committee custodian as reported on the Form 1\n',
    }),
  ),
  custodian_name_title: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({
      description: '\nName title of the committee custodian as reported on the Form 1\n',
    }),
  ),
  custodian_phone: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 15, {
          expected: 'a string of at most 15 characters',
        }),
      ),
    ).annotate({
      description: '\nPhone number of committee custodian as reported on the Form 1\n',
    }),
  ),
  custodian_state: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 2, {
          expected: 'a string of at most 2 characters',
        }),
      ),
    ).annotate({ description: '\nState of committee custodian as reported on the Form 1\n' }),
  ),
  custodian_street_1: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({
      description: '\nStreet address of the committee custodian as reported on the Form 1\n',
    }),
  ),
  custodian_street_2: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({
      description:
        '\nSecond line of the street address of the committee custodian as reported on the Form 1\n',
    }),
  ),
  custodian_zip: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 9, {
          expected: 'a string of at most 9 characters',
        }),
      ),
    ).annotate({
      description: '\nZip code of the committee custodian as reported on the Form 1\n',
    }),
  ),
  cycles: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))).annotate({
      description:
        '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
    }),
  ),
  designation: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1, {
          expected: 'a string of at most 1 character',
        }),
      ),
    ).annotate({
      description:
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
    }),
  ),
  designation_full: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 25, {
          expected: 'a string of at most 25 characters',
        }),
      ),
    ).annotate({
      description:
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
    }),
  ),
  email: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({ description: '\nEmail as reported on the Form 1\n' }),
  ),
  fax: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 10, {
          expected: 'a string of at most 10 characters',
        }),
      ),
    ).annotate({ description: '\nFax as reported on the Form 1\n' }),
  ),
  filing_frequency: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1, {
          expected: 'a string of at most 1 character',
        }),
      ),
    ).annotate({
      description:
        'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
    }),
  ),
  first_f1_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: "The day the FEC received the committee's first Form 1" }),
  ),
  first_file_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description:
        "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
    }),
  ),
  form_type: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 3, {
          expected: 'a string of at most 3 characters',
        }),
      ),
    ).annotate({
      description:
        'The form where the underlying data comes from, for example, Form 1 would appear as F1:\n    - F1   Statement of Organization\n    - F1M  Notification of Multicandidate Status\n    - F2   Statement of Candidacy\n    - F3   Report of Receipts and Disbursements for an Authorized Committee\n    - F3P  Report of Receipts and Disbursements by an Authorized Committee of a Candidate for     The Office of President or Vice President\n    - F3L  Report of Contributions Bundled by Lobbyists/Registrants and Lobbyist/Registrant PACs\n    - F3X  Report of Receipts and Disbursements for other than an Authorized Committee\n    - F4   Report of Receipts and Disbursements for a Committee or Organization Supporting a Nomination Convention\n    - F5   Report of Independent Expenditures Made and Contributions Received\n    - F6   48 Hour Notice of Contributions/Loans Received\n    - F7   Report of Communication Costs by Corporations and Membership Organizations\n    - F8   Debt Settlement Plan\n    - F9   24 Hour Notice of Disbursements for Electioneering Communications\n    - F13  Report of Donations Accepted for Inaugural Committee\n    - F99  Miscellaneous Text\n    - FRQ  Request for Additional Information\n',
    }),
  ),
  jfc_committee: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        joint_committee_id: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
          }),
        ),
        joint_committee_name: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ).annotate({
            description:
              'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
          }),
        ),
      }),
    ),
  ),
  last_f1_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: "The day the FEC received the committee's most recent Form 1" }),
  ),
  last_file_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: "The day the FEC received the committee's most recent filing" }),
  ),
  leadership_pac: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({ description: '\nIndicates if the committee is a leadership PAC\n' }),
  ),
  lobbyist_registrant_pac: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1, {
          expected: 'a string of at most 1 character',
        }),
      ),
    ).annotate({ description: '\nIndicates if the committee is a lobbyist registrant PAC\n' }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({
      description:
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
    }),
  ),
  organization_type: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1, {
          expected: 'a string of at most 1 character',
        }),
      ),
    ).annotate({
      description:
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    }),
  ),
  organization_type_full: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({
      description:
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    }),
  ),
  party: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 3, {
          expected: 'a string of at most 3 characters',
        }),
      ),
    ).annotate({
      description:
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    }),
  ),
  party_full: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({
      description:
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    }),
  ),
  party_type: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 3, {
          expected: 'a string of at most 3 characters',
        }),
      ),
    ).annotate({
      description: '\nCode for the type of party the committee is, only if applicable\n',
    }),
  ),
  party_type_full: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 15, {
          expected: 'a string of at most 15 characters',
        }),
      ),
    ).annotate({
      description: '\nDescription of the type of party the committee is, only if applicable\n',
    }),
  ),
  sponsor_candidate_ids: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office. This is a filter for Leadership PAC sponsor.\n',
    }),
  ),
  state: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 2, {
          expected: 'a string of at most 2 characters',
        }),
      ),
    ).annotate({ description: "\nState of the committee's address as filed on the Form 1\n" }),
  ),
  state_full: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({ description: '\nState of committee as reported on the Form 1\n' }),
  ),
  street_1: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({ description: '\nStreet address of committee as reported on the Form 1\n' }),
  ),
  street_2: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({
      description: '\nSecond line of street address of committee as reported on the Form 1\n',
    }),
  ),
  treasurer_city: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({ description: '\nCity of committee treasurer as reported on the Form 1\n' }),
  ),
  treasurer_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({
      description:
        "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
    }),
  ),
  treasurer_name_1: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({ description: '\nName 1 of committee treasurer as reported on the Form 1\n' }),
  ),
  treasurer_name_2: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({ description: '\nName 2 of committee treasurer as reported on the Form 1\n' }),
  ),
  treasurer_name_middle: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({ description: '\nMiddle name of committee treasurer as reported on the Form 1\n' }),
  ),
  treasurer_name_prefix: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({ description: '\nName Prefix of committee treasurer as reported on the Form 1\n' }),
  ),
  treasurer_name_suffix: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({ description: '\nName suffix of committee treasurer as reported on the Form 1\n' }),
  ),
  treasurer_name_title: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({ description: '\nName title of committee treasurer as reported on the Form 1\n' }),
  ),
  treasurer_phone: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 15, {
          expected: 'a string of at most 15 characters',
        }),
      ),
    ).annotate({ description: '\nPhone of committee treasurer as reported on the Form 1\n' }),
  ),
  treasurer_state: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({ description: '\nState of committee treasurer as reported on the Form 1\n' }),
  ),
  treasurer_street_1: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({ description: '\nStreet of committee treasurer as reported on the Form 1\n' }),
  ),
  treasurer_street_2: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({
      description: '\nSecond line of the street of committee treasurer as reported on the Form 1\n',
    }),
  ),
  treasurer_zip: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 9, {
          expected: 'a string of at most 9 characters',
        }),
      ),
    ).annotate({ description: '\nZip code of committee treasurer as reported on the Form 1\n' }),
  ),
  website: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({ description: '\nWebsite url as reported on the Form 1\n' }),
  ),
  zip: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 9, {
          expected: 'a string of at most 9 characters',
        }),
      ),
    ).annotate({ description: '\nZip code of committee as reported on the Form 1\n' }),
  ),
}).annotate({ identifier: 'CommitteeDetail' })

export type CommitteeDetail = Schema.Schema.Type<typeof CommitteeDetailSchema>

export const CommitteeDetailPageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(CommitteeDetailSchema)),
}).annotate({ identifier: 'CommitteeDetailPage' })

export type CommitteeDetailPage = Schema.Schema.Type<typeof CommitteeDetailPageSchema>

export const CommitteeHistorySchema = Schema.Struct({
  affiliated_committee_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({ description: '\nAffiliated committee or connected organization\n' }),
  ),
  candidate_ids: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
    }),
  ),
  city: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({ description: '\nCity of committee as reported on the Form 1\n' }),
  ),
  committee_id: Schema.String.annotate({
    description:
      "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  }),
  committee_type: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1, {
          expected: 'a string of at most 1 character',
        }),
      ),
    ).annotate({
      description:
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    }),
  ),
  committee_type_full: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({
      description:
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    }),
  ),
  cycle: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
  }),
  cycles: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))).annotate({
      description:
        '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
    }),
  ),
  cycles_has_activity: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))).annotate({
      description:
        '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1), and the committee has filling activity during the cycle\n',
    }),
  ),
  cycles_has_financial: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))).annotate({
      description:
        "\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s), and the committee files the financial reports\n('F3', 'F3X', 'F3P', 'F3L', 'F4', 'F5', 'F7', 'F13') during this cycle.\n",
    }),
  ),
  designation: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1, {
          expected: 'a string of at most 1 character',
        }),
      ),
    ).annotate({
      description:
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
    }),
  ),
  designation_full: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 25, {
          expected: 'a string of at most 25 characters',
        }),
      ),
    ).annotate({
      description:
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
    }),
  ),
  filing_frequency: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1, {
          expected: 'a string of at most 1 character',
        }),
      ),
    ).annotate({
      description:
        'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
    }),
  ),
  first_f1_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: "The day the FEC received the committee's first Form 1" }),
  ),
  first_file_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description:
        "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
    }),
  ),
  is_active: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: '\nTrue indicates that a committee is active.\n',
    }),
  ),
  jfc_committee: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        joint_committee_id: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
          }),
        ),
        joint_committee_name: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ).annotate({
            description:
              'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
          }),
        ),
      }),
    ),
  ),
  last_cycle_has_activity: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: '\nThe latest two year election cycle that the committee has filings\n',
    }),
  ),
  last_cycle_has_financial: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        "\nThe latest two year election cycle that the committee files the financial reports\n('F3', 'F3X', 'F3P', 'F3L', 'F4', 'F5', 'F7', 'F13').\n",
    }),
  ),
  last_f1_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: "The day the FEC received the committee's most recent Form 1" }),
  ),
  last_file_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: "The day the FEC received the committee's most recent filing" }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({
      description:
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
    }),
  ),
  organization_type: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1, {
          expected: 'a string of at most 1 character',
        }),
      ),
    ).annotate({
      description:
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    }),
  ),
  organization_type_full: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({
      description:
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    }),
  ),
  party: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 3, {
          expected: 'a string of at most 3 characters',
        }),
      ),
    ).annotate({
      description:
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    }),
  ),
  party_full: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({
      description:
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 2, {
          expected: 'a string of at most 2 characters',
        }),
      ),
    ).annotate({ description: "\nState of the committee's address as filed on the Form 1\n" }),
  ),
  state_full: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({ description: '\nState of committee as reported on the Form 1\n' }),
  ),
  street_1: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({ description: '\nStreet address of committee as reported on the Form 1\n' }),
  ),
  street_2: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({
      description: '\nSecond line of street address of committee as reported on the Form 1\n',
    }),
  ),
  treasurer_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({
      description:
        "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
    }),
  ),
  zip: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 9, {
          expected: 'a string of at most 9 characters',
        }),
      ),
    ).annotate({ description: '\nZip code of committee as reported on the Form 1\n' }),
  ),
}).annotate({ identifier: 'CommitteeHistory' })

export type CommitteeHistory = Schema.Schema.Type<typeof CommitteeHistorySchema>

export const CommitteeHistoryPageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(CommitteeHistorySchema)),
}).annotate({ identifier: 'CommitteeHistoryPage' })

export type CommitteeHistoryPage = Schema.Schema.Type<typeof CommitteeHistoryPageSchema>

export const CommitteeHistoryProfileSchema = Schema.Struct({
  affiliated_committee_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({ description: '\nAffiliated committee or connected organization\n' }),
  ),
  candidate_ids: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
    }),
  ),
  city: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({ description: '\nCity of committee as reported on the Form 1\n' }),
  ),
  committee_id: Schema.String.annotate({
    description:
      "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  }),
  committee_label: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        '\nDisplay the label of committee based on committee type, designation and organization type\n',
    }),
  ),
  committee_type: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1, {
          expected: 'a string of at most 1 character',
        }),
      ),
    ).annotate({
      description:
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    }),
  ),
  committee_type_full: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({
      description:
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    }),
  ),
  convert_to_pac_flag: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'True indicates that a candidate committee had been converted to a PAC',
    }),
  ),
  cycle: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
  }),
  cycles: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))).annotate({
      description:
        '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
    }),
  ),
  cycles_has_activity: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))).annotate({
      description:
        '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1), and the committee has filling activity during the cycle\n',
    }),
  ),
  cycles_has_financial: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))).annotate({
      description:
        "\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s), and the committee files the financial reports\n('F3', 'F3X', 'F3P', 'F3L', 'F4', 'F5', 'F7', 'F13') during this cycle.\n",
    }),
  ),
  designation: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1, {
          expected: 'a string of at most 1 character',
        }),
      ),
    ).annotate({
      description:
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
    }),
  ),
  designation_full: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 25, {
          expected: 'a string of at most 25 characters',
        }),
      ),
    ).annotate({
      description:
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
    }),
  ),
  filing_frequency: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1, {
          expected: 'a string of at most 1 character',
        }),
      ),
    ).annotate({
      description:
        'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
    }),
  ),
  first_f1_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: "The day the FEC received the committee's first Form 1" }),
  ),
  first_file_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description:
        "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
    }),
  ),
  former_candidate_election_year: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: 'Year a candidate runs for federal office.',
    }),
  ),
  former_candidate_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 9, {
          expected: 'a string of at most 9 characters',
        }),
      ),
    ).annotate({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
    }),
  ),
  former_candidate_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 90, {
          expected: 'a string of at most 90 characters',
        }),
      ),
    ).annotate({ description: 'Name of candidate running for office' }),
  ),
  former_committee_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 200, {
          expected: 'a string of at most 200 characters',
        }),
      ),
    ).annotate({
      description:
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
    }),
  ),
  is_active: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: '\nTrue indicates that a committee is active.\n',
    }),
  ),
  jfc_committee: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        joint_committee_id: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
          }),
        ),
        joint_committee_name: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ).annotate({
            description:
              'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
          }),
        ),
      }),
    ),
  ),
  last_cycle_has_activity: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: '\nThe latest two year election cycle that the committee has filings\n',
    }),
  ),
  last_cycle_has_financial: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        "\nThe latest two year election cycle that the committee files the financial reports\n('F3', 'F3X', 'F3P', 'F3L', 'F4', 'F5', 'F7', 'F13').\n",
    }),
  ),
  last_f1_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: "The day the FEC received the committee's most recent Form 1" }),
  ),
  last_file_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: "The day the FEC received the committee's most recent filing" }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({
      description:
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
    }),
  ),
  organization_type: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1, {
          expected: 'a string of at most 1 character',
        }),
      ),
    ).annotate({
      description:
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    }),
  ),
  organization_type_full: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({
      description:
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    }),
  ),
  party: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 3, {
          expected: 'a string of at most 3 characters',
        }),
      ),
    ).annotate({
      description:
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    }),
  ),
  party_full: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({
      description:
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    }),
  ),
  sponsor_candidate_ids: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office. This is a filter for Leadership PAC sponsor.\n',
    }),
  ),
  state: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 2, {
          expected: 'a string of at most 2 characters',
        }),
      ),
    ).annotate({ description: "\nState of the committee's address as filed on the Form 1\n" }),
  ),
  state_full: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({ description: '\nState of committee as reported on the Form 1\n' }),
  ),
  street_1: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({ description: '\nStreet address of committee as reported on the Form 1\n' }),
  ),
  street_2: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({
      description: '\nSecond line of street address of committee as reported on the Form 1\n',
    }),
  ),
  treasurer_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({
      description:
        "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
    }),
  ),
  zip: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 9, {
          expected: 'a string of at most 9 characters',
        }),
      ),
    ).annotate({ description: '\nZip code of committee as reported on the Form 1\n' }),
  ),
}).annotate({ identifier: 'CommitteeHistoryProfile' })

export type CommitteeHistoryProfile = Schema.Schema.Type<typeof CommitteeHistoryProfileSchema>

export const CommitteeHistoryProfilePageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(CommitteeHistoryProfileSchema)),
}).annotate({ identifier: 'CommitteeHistoryProfilePage' })

export type CommitteeHistoryProfilePage = Schema.Schema.Type<
  typeof CommitteeHistoryProfilePageSchema
>

export const CommitteePageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(CommitteeSchema)),
}).annotate({ identifier: 'CommitteePage' })

export type CommitteePage = Schema.Schema.Type<typeof CommitteePageSchema>

export const CommitteeReportsSchema = Schema.Struct({
  aggregate_amount_personal_contributions_general: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  aggregate_contributions_personal_funds_primary: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  all_loans_received_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  all_loans_received_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  all_other_loans_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  all_other_loans_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  allocated_federal_election_levin_share_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  amendment_chain: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Number)).annotate({
      description:
        '\nThe first value in the chain is the original filing.  The ordering in the chain reflects the order the\namendments were filed up to the amendment being inspected.\n',
    }),
  ),
  amendment_indicator: Schema.optionalKey(Schema.NullOr(Schema.String)),
  amendment_indicator_full: Schema.optionalKey(Schema.NullOr(Schema.String)),
  beginning_image_number: Schema.optionalKey(Schema.String),
  calendar_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  candidate_contribution_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  candidate_contribution_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  cash_on_hand_beginning_calendar_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  cash_on_hand_beginning_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Balance for the committee at the start of the two-year period',
    }),
  ),
  cash_on_hand_close_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  cash_on_hand_end_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Ending cash balance on the most recent filing',
    }),
  ),
  committee_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    }),
  ),
  committee_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
    }),
  ),
  committee_type: Schema.optionalKey(Schema.String),
  coordinated_expenditures_by_party_committee_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number),
  ),
  coordinated_expenditures_by_party_committee_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  coverage_end_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Ending date of the reporting period' }),
  ),
  coverage_start_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Beginning date of the reporting period' }),
  ),
  csv_url: Schema.optionalKey(Schema.String),
  cycle: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
    }),
  ),
  debts_owed_by_committee: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Debts owed by the committee' }),
  ),
  debts_owed_to_committee: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Debts owed to the committee' }),
  ),
  document_description: Schema.optionalKey(Schema.String),
  end_image_number: Schema.optionalKey(Schema.String),
  exempt_legal_accounting_disbursement_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  exempt_legal_accounting_disbursement_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  expenditure_subject_to_limits: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  fec_file_id: Schema.optionalKey(Schema.String),
  fec_url: Schema.optionalKey(Schema.String),
  fed_candidate_committee_contribution_refunds_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number),
  ),
  fed_candidate_committee_contributions_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  fed_candidate_committee_contributions_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  fed_candidate_contribution_refunds_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  federal_funds_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  federal_funds_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  file_number: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  fundraising_disbursements_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  fundraising_disbursements_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  gross_receipt_authorized_committee_general: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  gross_receipt_authorized_committee_primary: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  gross_receipt_minus_personal_contribution_general: Schema.optionalKey(
    Schema.NullOr(Schema.Number),
  ),
  gross_receipt_minus_personal_contributions_primary: Schema.optionalKey(
    Schema.NullOr(Schema.Number),
  ),
  html_url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '\nHTML link to the filing.\n' }),
  ),
  independent_contributions_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  independent_expenditures_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  independent_expenditures_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  individual_itemized_contributions_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less. total for the reporting period',
    }),
  ),
  individual_itemized_contributions_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less. total for the year to date',
    }),
  ),
  individual_unitemized_contributions_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total. total for the reporting period',
    }),
  ),
  individual_unitemized_contributions_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total. total for the year to date',
    }),
  ),
  is_amended: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        '\nFalse indicates that a report is the most recent. True indicates that the report has been superseded by an amendment.\n',
    }),
  ),
  items_on_hand_liquidated: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  loan_repayments_candidate_loans_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  loan_repayments_candidate_loans_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  loan_repayments_made_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  loan_repayments_made_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  loan_repayments_other_loans_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  loan_repayments_other_loans_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  loan_repayments_received_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  loan_repayments_received_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  loans_made_by_candidate_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  loans_made_by_candidate_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  loans_made_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  loans_made_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  loans_received_from_candidate_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  loans_received_from_candidate_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  means_filed: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The method used to file with the FEC, either electronic or on paper.',
    }),
  ),
  most_recent: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: '\nReport is either new or is the most-recently filed amendment\n',
    }),
  ),
  most_recent_file_number: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  net_contributions_cycle_to_date: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  net_contributions_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  net_contributions_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  net_operating_expenditures_cycle_to_date: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  net_operating_expenditures_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  net_operating_expenditures_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  non_allocated_fed_election_activity_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  non_allocated_fed_election_activity_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  nonfed_share_allocated_disbursements_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  offsets_to_fundraising_expenditures_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  offsets_to_fundraising_expenditures_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  offsets_to_legal_accounting_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  offsets_to_legal_accounting_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  offsets_to_operating_expenditures_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Offsets to operating expenditures total for the reporting period',
    }),
  ),
  offsets_to_operating_expenditures_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Offsets to operating expenditures total for the year to date',
    }),
  ),
  operating_expenditures_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  operating_expenditures_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  other_disbursements_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Other disbursements total for the reporting period',
    }),
  ),
  other_disbursements_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Other disbursements total for the year to date',
    }),
  ),
  other_fed_operating_expenditures_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  other_fed_operating_expenditures_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  other_fed_receipts_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  other_fed_receipts_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  other_loans_received_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  other_loans_received_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  other_political_committee_contributions_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Other committees contributions total for the reporting period',
    }),
  ),
  other_political_committee_contributions_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Other committees contributions total for the year to date',
    }),
  ),
  other_receipts_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  other_receipts_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  pdf_url: Schema.optionalKey(Schema.String),
  political_party_committee_contributions_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Party committees contributions total for the reporting period',
    }),
  ),
  political_party_committee_contributions_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Party committees contributions total for the year to date',
    }),
  ),
  previous_file_number: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  receipt_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: 'Date the FEC received the electronic or paper record' }),
  ),
  refunded_individual_contributions_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Individual refunds total for the reporting period',
    }),
  ),
  refunded_individual_contributions_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Individual refunds total for the year to date',
    }),
  ),
  refunded_other_political_committee_contributions_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Other committee refunds total for the reporting period',
    }),
  ),
  refunded_other_political_committee_contributions_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Other committee refunds total for the year to date',
    }),
  ),
  refunded_political_party_committee_contributions_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Political party refunds total for the reporting period',
    }),
  ),
  refunded_political_party_committee_contributions_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Political party refunds total for the year to date',
    }),
  ),
  refunds_total_contributions_col_total_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  repayments_loans_made_by_candidate_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  repayments_loans_made_candidate_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  repayments_other_loans_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  repayments_other_loans_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  report_form: Schema.optionalKey(Schema.String),
  report_type: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
    }),
  ),
  report_type_full: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
    }),
  ),
  report_year: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
    }),
  ),
  shared_fed_activity_nonfed_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  shared_fed_activity_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  shared_fed_activity_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  shared_fed_operating_expenditures_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  shared_fed_operating_expenditures_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  shared_nonfed_operating_expenditures_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  shared_nonfed_operating_expenditures_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  subtotal_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  subtotal_summary_page_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  subtotal_summary_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  subtotal_summary_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_contribution_refunds_col_total_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_contribution_refunds_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Total contribution refunds total for the reporting period',
    }),
  ),
  total_contribution_refunds_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Total contribution refunds total for the year to date',
    }),
  ),
  total_contributions_column_total_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_contributions_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Contribution total for the reporting period',
    }),
  ),
  total_contributions_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Contribution total for the year to date',
    }),
  ),
  total_disbursements_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Disbursements total for the reporting period',
    }),
  ),
  total_disbursements_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Disbursements total for the year to date',
    }),
  ),
  total_fed_disbursements_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_fed_disbursements_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_fed_election_activity_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_fed_election_activity_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_fed_operating_expenditures_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_fed_operating_expenditures_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_fed_receipts_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_fed_receipts_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_individual_contributions_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Individual contributions total for the reporting period',
    }),
  ),
  total_individual_contributions_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Individual contributions total for the year to date',
    }),
  ),
  total_loan_repayments_made_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_loan_repayments_made_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_loans_received_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_loans_received_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_nonfed_transfers_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_nonfed_transfers_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_offsets_to_operating_expenditures_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_offsets_to_operating_expenditures_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_operating_expenditures_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_operating_expenditures_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_receipts_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Anything of value (money, goods, services or property) received by a political committee total for the reporting period',
    }),
  ),
  total_receipts_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Anything of value (money, goods, services or property) received by a political committee total for the year to date',
    }),
  ),
  total_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  transfers_from_affiliated_committee_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  transfers_from_affiliated_committee_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  transfers_from_affiliated_party_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  transfers_from_affiliated_party_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  transfers_from_nonfed_account_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  transfers_from_nonfed_account_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  transfers_from_nonfed_levin_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  transfers_from_nonfed_levin_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  transfers_from_other_authorized_committee_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number),
  ),
  transfers_from_other_authorized_committee_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  transfers_to_affiliated_committee_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  transfers_to_affilitated_committees_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  transfers_to_other_authorized_committee_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  transfers_to_other_authorized_committee_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
}).annotate({ identifier: 'CommitteeReports' })

export type CommitteeReports = Schema.Schema.Type<typeof CommitteeReportsSchema>

export const CommitteeReportsHouseSenateSchema = Schema.Struct({
  aggregate_amount_personal_contributions_general: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  aggregate_contributions_personal_funds_primary: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  all_other_loans_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  all_other_loans_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  amendment_chain: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Number)).annotate({
      description:
        '\nThe first value in the chain is the original filing.  The ordering in the chain reflects the order the\namendments were filed up to the amendment being inspected.\n',
    }),
  ),
  amendment_indicator: Schema.optionalKey(Schema.NullOr(Schema.String)),
  amendment_indicator_full: Schema.optionalKey(Schema.NullOr(Schema.String)),
  beginning_image_number: Schema.optionalKey(Schema.String),
  candidate_contribution_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  candidate_contribution_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  cash_on_hand_beginning_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Balance for the committee at the start of the two-year period',
    }),
  ),
  cash_on_hand_end_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Ending cash balance on the most recent filing',
    }),
  ),
  committee_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    }),
  ),
  committee_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
    }),
  ),
  committee_type: Schema.optionalKey(Schema.String),
  coverage_end_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Ending date of the reporting period' }),
  ),
  coverage_start_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Beginning date of the reporting period' }),
  ),
  csv_url: Schema.optionalKey(Schema.String),
  cycle: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
    }),
  ),
  debts_owed_by_committee: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Debts owed by the committee' }),
  ),
  debts_owed_to_committee: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Debts owed to the committee' }),
  ),
  document_description: Schema.optionalKey(Schema.String),
  end_image_number: Schema.optionalKey(Schema.String),
  fec_file_id: Schema.optionalKey(Schema.String),
  fec_url: Schema.optionalKey(Schema.String),
  file_number: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  gross_receipt_authorized_committee_general: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  gross_receipt_authorized_committee_primary: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  gross_receipt_minus_personal_contribution_general: Schema.optionalKey(
    Schema.NullOr(Schema.Number),
  ),
  gross_receipt_minus_personal_contributions_primary: Schema.optionalKey(
    Schema.NullOr(Schema.Number),
  ),
  html_url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '\nHTML link to the filing.\n' }),
  ),
  individual_itemized_contributions_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less. total for the reporting period',
    }),
  ),
  individual_itemized_contributions_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less. total for the year to date',
    }),
  ),
  individual_unitemized_contributions_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total. total for the reporting period',
    }),
  ),
  individual_unitemized_contributions_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total. total for the year to date',
    }),
  ),
  is_amended: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        '\nFalse indicates that a report is the most recent. True indicates that the report has been superseded by an amendment.\n',
    }),
  ),
  loan_repayments_candidate_loans_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  loan_repayments_candidate_loans_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  loan_repayments_other_loans_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  loan_repayments_other_loans_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  loans_made_by_candidate_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  loans_made_by_candidate_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  means_filed: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The method used to file with the FEC, either electronic or on paper.',
    }),
  ),
  most_recent: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: '\nReport is either new or is the most-recently filed amendment\n',
    }),
  ),
  most_recent_file_number: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  net_contributions_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  net_contributions_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  net_operating_expenditures_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  net_operating_expenditures_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  offsets_to_operating_expenditures_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Offsets to operating expenditures total for the reporting period',
    }),
  ),
  offsets_to_operating_expenditures_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Offsets to operating expenditures total for the year to date',
    }),
  ),
  operating_expenditures_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  operating_expenditures_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  other_disbursements_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Other disbursements total for the reporting period',
    }),
  ),
  other_disbursements_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Other disbursements total for the year to date',
    }),
  ),
  other_political_committee_contributions_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Other committees contributions total for the reporting period',
    }),
  ),
  other_political_committee_contributions_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Other committees contributions total for the year to date',
    }),
  ),
  other_receipts_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  other_receipts_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  pdf_url: Schema.optionalKey(Schema.String),
  political_party_committee_contributions_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Party committees contributions total for the reporting period',
    }),
  ),
  political_party_committee_contributions_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Party committees contributions total for the year to date',
    }),
  ),
  previous_file_number: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  receipt_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: 'Date the FEC received the electronic or paper record' }),
  ),
  refunded_individual_contributions_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Individual refunds total for the reporting period',
    }),
  ),
  refunded_individual_contributions_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Individual refunds total for the year to date',
    }),
  ),
  refunded_other_political_committee_contributions_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Other committee refunds total for the reporting period',
    }),
  ),
  refunded_other_political_committee_contributions_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Other committee refunds total for the year to date',
    }),
  ),
  refunded_political_party_committee_contributions_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Political party refunds total for the reporting period',
    }),
  ),
  refunded_political_party_committee_contributions_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Political party refunds total for the year to date',
    }),
  ),
  refunds_total_contributions_col_total_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  report_form: Schema.optionalKey(Schema.String),
  report_type: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
    }),
  ),
  report_type_full: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
    }),
  ),
  report_year: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
    }),
  ),
  subtotal_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_contribution_refunds_col_total_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_contribution_refunds_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Total contribution refunds total for the reporting period',
    }),
  ),
  total_contribution_refunds_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Total contribution refunds total for the year to date',
    }),
  ),
  total_contributions_column_total_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_contributions_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Contribution total for the reporting period',
    }),
  ),
  total_contributions_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Contribution total for the year to date',
    }),
  ),
  total_disbursements_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Disbursements total for the reporting period',
    }),
  ),
  total_disbursements_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Disbursements total for the year to date',
    }),
  ),
  total_individual_contributions_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Individual contributions total for the reporting period',
    }),
  ),
  total_individual_contributions_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Individual contributions total for the year to date',
    }),
  ),
  total_loan_repayments_made_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_loan_repayments_made_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_loans_received_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_loans_received_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_offsets_to_operating_expenditures_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_offsets_to_operating_expenditures_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_operating_expenditures_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_operating_expenditures_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_receipts_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Anything of value (money, goods, services or property) received by a political committee total for the reporting period',
    }),
  ),
  total_receipts_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Anything of value (money, goods, services or property) received by a political committee total for the year to date',
    }),
  ),
  transfers_from_other_authorized_committee_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number),
  ),
  transfers_from_other_authorized_committee_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  transfers_to_other_authorized_committee_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  transfers_to_other_authorized_committee_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
}).annotate({ identifier: 'CommitteeReportsHouseSenate' })

export type CommitteeReportsHouseSenate = Schema.Schema.Type<
  typeof CommitteeReportsHouseSenateSchema
>

export const CommitteeReportsHouseSenatePageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(CommitteeReportsHouseSenateSchema)),
}).annotate({ identifier: 'CommitteeReportsHouseSenatePage' })

export type CommitteeReportsHouseSenatePage = Schema.Schema.Type<
  typeof CommitteeReportsHouseSenatePageSchema
>

export const CommitteeReportsIEOnlySchema = Schema.Struct({
  beginning_image_number: Schema.optionalKey(Schema.String),
  committee_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  committee_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  committee_type: Schema.optionalKey(Schema.String),
  coverage_end_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  coverage_start_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  csv_url: Schema.optionalKey(Schema.String),
  cycle: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  document_description: Schema.optionalKey(Schema.String),
  end_image_number: Schema.optionalKey(Schema.String),
  fec_file_id: Schema.optionalKey(Schema.String),
  fec_url: Schema.optionalKey(Schema.String),
  independent_contributions_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  independent_expenditures_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  is_amended: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        '\nFalse indicates that a report is the most recent. True indicates that the report has been superseded by an amendment.\n',
    }),
  ),
  means_filed: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The method used to file with the FEC, either electronic or on paper.',
    }),
  ),
  pdf_url: Schema.optionalKey(Schema.String),
  receipt_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: 'Date the FEC received the electronic or paper record' }),
  ),
  report_form: Schema.optionalKey(Schema.String),
  report_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  report_type_full: Schema.optionalKey(Schema.NullOr(Schema.String)),
  report_year: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
}).annotate({ identifier: 'CommitteeReportsIEOnly' })

export type CommitteeReportsIEOnly = Schema.Schema.Type<typeof CommitteeReportsIEOnlySchema>

export const CommitteeReportsIEOnlyPageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(CommitteeReportsIEOnlySchema)),
}).annotate({ identifier: 'CommitteeReportsIEOnlyPage' })

export type CommitteeReportsIEOnlyPage = Schema.Schema.Type<typeof CommitteeReportsIEOnlyPageSchema>

export const CommitteeReportsPacPartySchema = Schema.Struct({
  all_loans_received_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  all_loans_received_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  allocated_federal_election_levin_share_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  amendment_chain: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Number)).annotate({
      description:
        '\nThe first value in the chain is the original filing.  The ordering in the chain reflects the order the\namendments were filed up to the amendment being inspected.\n',
    }),
  ),
  amendment_indicator: Schema.optionalKey(Schema.NullOr(Schema.String)),
  amendment_indicator_full: Schema.optionalKey(Schema.NullOr(Schema.String)),
  beginning_image_number: Schema.optionalKey(Schema.String),
  calendar_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  cash_on_hand_beginning_calendar_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  cash_on_hand_beginning_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Balance for the committee at the start of the two-year period',
    }),
  ),
  cash_on_hand_close_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  cash_on_hand_end_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Ending cash balance on the most recent filing',
    }),
  ),
  committee_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    }),
  ),
  committee_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
    }),
  ),
  committee_type: Schema.optionalKey(Schema.String),
  coordinated_expenditures_by_party_committee_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number),
  ),
  coordinated_expenditures_by_party_committee_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  coverage_end_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Ending date of the reporting period' }),
  ),
  coverage_start_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Beginning date of the reporting period' }),
  ),
  csv_url: Schema.optionalKey(Schema.String),
  cycle: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
    }),
  ),
  debts_owed_by_committee: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Debts owed by the committee' }),
  ),
  debts_owed_to_committee: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Debts owed to the committee' }),
  ),
  document_description: Schema.optionalKey(Schema.String),
  end_image_number: Schema.optionalKey(Schema.String),
  fec_file_id: Schema.optionalKey(Schema.String),
  fec_url: Schema.optionalKey(Schema.String),
  fed_candidate_committee_contribution_refunds_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number),
  ),
  fed_candidate_committee_contributions_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  fed_candidate_committee_contributions_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  fed_candidate_contribution_refunds_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  file_number: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  html_url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '\nHTML link to the filing.\n' }),
  ),
  independent_expenditures_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  independent_expenditures_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  individual_itemized_contributions_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less. total for the reporting period',
    }),
  ),
  individual_itemized_contributions_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less. total for the year to date',
    }),
  ),
  individual_unitemized_contributions_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total. total for the reporting period',
    }),
  ),
  individual_unitemized_contributions_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total. total for the year to date',
    }),
  ),
  is_amended: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        '\nFalse indicates that a report is the most recent. True indicates that the report has been superseded by an amendment.\n',
    }),
  ),
  loan_repayments_made_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  loan_repayments_made_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  loan_repayments_received_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  loan_repayments_received_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  loans_made_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  loans_made_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  means_filed: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The method used to file with the FEC, either electronic or on paper.',
    }),
  ),
  most_recent: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: '\nReport is either new or is the most-recently filed amendment\n',
    }),
  ),
  most_recent_file_number: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  net_contributions_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  net_contributions_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  net_operating_expenditures_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  net_operating_expenditures_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  non_allocated_fed_election_activity_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  non_allocated_fed_election_activity_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  nonfed_share_allocated_disbursements_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  offsets_to_operating_expenditures_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Offsets to operating expenditures total for the reporting period',
    }),
  ),
  offsets_to_operating_expenditures_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Offsets to operating expenditures total for the year to date',
    }),
  ),
  other_disbursements_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Other disbursements total for the reporting period',
    }),
  ),
  other_disbursements_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Other disbursements total for the year to date',
    }),
  ),
  other_fed_operating_expenditures_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  other_fed_operating_expenditures_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  other_fed_receipts_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  other_fed_receipts_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  other_political_committee_contributions_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Other committees contributions total for the reporting period',
    }),
  ),
  other_political_committee_contributions_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Other committees contributions total for the year to date',
    }),
  ),
  pdf_url: Schema.optionalKey(Schema.String),
  political_party_committee_contributions_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Party committees contributions total for the reporting period',
    }),
  ),
  political_party_committee_contributions_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Party committees contributions total for the year to date',
    }),
  ),
  previous_file_number: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  receipt_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: 'Date the FEC received the electronic or paper record' }),
  ),
  refunded_individual_contributions_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Individual refunds total for the reporting period',
    }),
  ),
  refunded_individual_contributions_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Individual refunds total for the year to date',
    }),
  ),
  refunded_other_political_committee_contributions_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Other committee refunds total for the reporting period',
    }),
  ),
  refunded_other_political_committee_contributions_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Other committee refunds total for the year to date',
    }),
  ),
  refunded_political_party_committee_contributions_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Political party refunds total for the reporting period',
    }),
  ),
  refunded_political_party_committee_contributions_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Political party refunds total for the year to date',
    }),
  ),
  report_form: Schema.optionalKey(Schema.String),
  report_type: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
    }),
  ),
  report_type_full: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
    }),
  ),
  report_year: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
    }),
  ),
  shared_fed_activity_nonfed_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  shared_fed_activity_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  shared_fed_activity_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  shared_fed_operating_expenditures_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  shared_fed_operating_expenditures_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  shared_nonfed_operating_expenditures_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  shared_nonfed_operating_expenditures_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  subtotal_summary_page_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  subtotal_summary_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_contribution_refunds_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Total contribution refunds total for the reporting period',
    }),
  ),
  total_contribution_refunds_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Total contribution refunds total for the year to date',
    }),
  ),
  total_contributions_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Contribution total for the reporting period',
    }),
  ),
  total_contributions_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Contribution total for the year to date',
    }),
  ),
  total_disbursements_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Disbursements total for the reporting period',
    }),
  ),
  total_disbursements_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Disbursements total for the year to date',
    }),
  ),
  total_fed_disbursements_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_fed_disbursements_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_fed_election_activity_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_fed_election_activity_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_fed_operating_expenditures_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_fed_operating_expenditures_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_fed_receipts_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_fed_receipts_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_individual_contributions_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Individual contributions total for the reporting period',
    }),
  ),
  total_individual_contributions_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Individual contributions total for the year to date',
    }),
  ),
  total_nonfed_transfers_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_nonfed_transfers_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_operating_expenditures_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_operating_expenditures_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_receipts_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Anything of value (money, goods, services or property) received by a political committee total for the reporting period',
    }),
  ),
  total_receipts_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Anything of value (money, goods, services or property) received by a political committee total for the year to date',
    }),
  ),
  transfers_from_affiliated_party_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  transfers_from_affiliated_party_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  transfers_from_nonfed_account_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  transfers_from_nonfed_account_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  transfers_from_nonfed_levin_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  transfers_from_nonfed_levin_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  transfers_to_affiliated_committee_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  transfers_to_affilitated_committees_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
}).annotate({ identifier: 'CommitteeReportsPacParty' })

export type CommitteeReportsPacParty = Schema.Schema.Type<typeof CommitteeReportsPacPartySchema>

export const CommitteeReportsPacPartyPageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(CommitteeReportsPacPartySchema)),
}).annotate({ identifier: 'CommitteeReportsPacPartyPage' })

export type CommitteeReportsPacPartyPage = Schema.Schema.Type<
  typeof CommitteeReportsPacPartyPageSchema
>

export const CommitteeReportsPageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(CommitteeReportsSchema)),
}).annotate({ identifier: 'CommitteeReportsPage' })

export type CommitteeReportsPage = Schema.Schema.Type<typeof CommitteeReportsPageSchema>

export const CommitteeReportsPresidentialSchema = Schema.Struct({
  amendment_chain: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Number)).annotate({
      description:
        '\nThe first value in the chain is the original filing.  The ordering in the chain reflects the order the\namendments were filed up to the amendment being inspected.\n',
    }),
  ),
  amendment_indicator: Schema.optionalKey(Schema.NullOr(Schema.String)),
  amendment_indicator_full: Schema.optionalKey(Schema.NullOr(Schema.String)),
  beginning_image_number: Schema.optionalKey(Schema.String),
  candidate_contribution_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  candidate_contribution_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  cash_on_hand_beginning_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Balance for the committee at the start of the two-year period',
    }),
  ),
  cash_on_hand_end_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Ending cash balance on the most recent filing',
    }),
  ),
  committee_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    }),
  ),
  committee_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
    }),
  ),
  committee_type: Schema.optionalKey(Schema.String),
  coverage_end_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Ending date of the reporting period' }),
  ),
  coverage_start_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Beginning date of the reporting period' }),
  ),
  csv_url: Schema.optionalKey(Schema.String),
  cycle: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
    }),
  ),
  debts_owed_by_committee: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Debts owed by the committee' }),
  ),
  debts_owed_to_committee: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Debts owed to the committee' }),
  ),
  document_description: Schema.optionalKey(Schema.String),
  end_image_number: Schema.optionalKey(Schema.String),
  exempt_legal_accounting_disbursement_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  exempt_legal_accounting_disbursement_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  expenditure_subject_to_limits: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  fec_file_id: Schema.optionalKey(Schema.String),
  fec_url: Schema.optionalKey(Schema.String),
  federal_funds_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  federal_funds_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  file_number: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  fundraising_disbursements_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  fundraising_disbursements_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  html_url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '\nHTML link to the filing.\n' }),
  ),
  individual_itemized_contributions_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less. total for the reporting period',
    }),
  ),
  individual_itemized_contributions_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less. total for the year to date',
    }),
  ),
  individual_unitemized_contributions_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total. total for the reporting period',
    }),
  ),
  individual_unitemized_contributions_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total. total for the year to date',
    }),
  ),
  is_amended: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        '\nFalse indicates that a report is the most recent. True indicates that the report has been superseded by an amendment.\n',
    }),
  ),
  items_on_hand_liquidated: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  loans_received_from_candidate_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  loans_received_from_candidate_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  means_filed: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The method used to file with the FEC, either electronic or on paper.',
    }),
  ),
  most_recent: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: '\nReport is either new or is the most-recently filed amendment\n',
    }),
  ),
  most_recent_file_number: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  net_contributions_cycle_to_date: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  net_operating_expenditures_cycle_to_date: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  offsets_to_fundraising_expenditures_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  offsets_to_fundraising_expenditures_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  offsets_to_legal_accounting_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  offsets_to_legal_accounting_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  offsets_to_operating_expenditures_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Offsets to operating expenditures total for the reporting period',
    }),
  ),
  offsets_to_operating_expenditures_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Offsets to operating expenditures total for the year to date',
    }),
  ),
  operating_expenditures_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  operating_expenditures_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  other_disbursements_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Other disbursements total for the reporting period',
    }),
  ),
  other_disbursements_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Other disbursements total for the year to date',
    }),
  ),
  other_loans_received_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  other_loans_received_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  other_political_committee_contributions_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Other committees contributions total for the reporting period',
    }),
  ),
  other_political_committee_contributions_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Other committees contributions total for the year to date',
    }),
  ),
  other_receipts_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  other_receipts_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  pdf_url: Schema.optionalKey(Schema.String),
  political_party_committee_contributions_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Party committees contributions total for the reporting period',
    }),
  ),
  political_party_committee_contributions_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Party committees contributions total for the year to date',
    }),
  ),
  previous_file_number: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  receipt_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: 'Date the FEC received the electronic or paper record' }),
  ),
  refunded_individual_contributions_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Individual refunds total for the reporting period',
    }),
  ),
  refunded_individual_contributions_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Individual refunds total for the year to date',
    }),
  ),
  refunded_other_political_committee_contributions_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Other committee refunds total for the reporting period',
    }),
  ),
  refunded_other_political_committee_contributions_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Other committee refunds total for the year to date',
    }),
  ),
  refunded_political_party_committee_contributions_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Political party refunds total for the reporting period',
    }),
  ),
  refunded_political_party_committee_contributions_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Political party refunds total for the year to date',
    }),
  ),
  repayments_loans_made_by_candidate_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  repayments_loans_made_candidate_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  repayments_other_loans_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  repayments_other_loans_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  report_form: Schema.optionalKey(Schema.String),
  report_type: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
    }),
  ),
  report_type_full: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
    }),
  ),
  report_year: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
    }),
  ),
  subtotal_summary_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_contribution_refunds_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Total contribution refunds total for the reporting period',
    }),
  ),
  total_contribution_refunds_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Total contribution refunds total for the year to date',
    }),
  ),
  total_contributions_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Contribution total for the reporting period',
    }),
  ),
  total_contributions_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Contribution total for the year to date',
    }),
  ),
  total_disbursements_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Disbursements total for the reporting period',
    }),
  ),
  total_disbursements_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Disbursements total for the year to date',
    }),
  ),
  total_individual_contributions_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Individual contributions total for the reporting period',
    }),
  ),
  total_individual_contributions_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Individual contributions total for the year to date',
    }),
  ),
  total_loan_repayments_made_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_loan_repayments_made_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_loans_received_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_loans_received_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_offsets_to_operating_expenditures_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_offsets_to_operating_expenditures_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_receipts_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Anything of value (money, goods, services or property) received by a political committee total for the reporting period',
    }),
  ),
  total_receipts_ytd: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Anything of value (money, goods, services or property) received by a political committee total for the year to date',
    }),
  ),
  total_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  transfers_from_affiliated_committee_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  transfers_from_affiliated_committee_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  transfers_to_other_authorized_committee_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  transfers_to_other_authorized_committee_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
}).annotate({ identifier: 'CommitteeReportsPresidential' })

export type CommitteeReportsPresidential = Schema.Schema.Type<
  typeof CommitteeReportsPresidentialSchema
>

export const CommitteeReportsPresidentialPageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(CommitteeReportsPresidentialSchema)),
}).annotate({ identifier: 'CommitteeReportsPresidentialPage' })

export type CommitteeReportsPresidentialPage = Schema.Schema.Type<
  typeof CommitteeReportsPresidentialPageSchema
>

export const CommitteeSearchSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  is_active: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'CommitteeSearch' })

export type CommitteeSearch = Schema.Schema.Type<typeof CommitteeSearchSchema>

export const CommitteeSearchListSchema = Schema.Struct({
  results: Schema.optionalKey(Schema.Array(CommitteeSearchSchema)),
}).annotate({ identifier: 'CommitteeSearchList' })

export type CommitteeSearchList = Schema.Schema.Type<typeof CommitteeSearchListSchema>

export const CommitteeTotalsSchema = Schema.Struct({
  all_loans_received: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  all_other_loans: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  allocated_federal_election_levin_share: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  candidate_contribution: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  cash_on_hand_beginning_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  committee_designation: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
    }),
  ),
  committee_designation_full: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
    }),
  ),
  committee_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    }),
  ),
  committee_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
    }),
  ),
  committee_state: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 2, {
          expected: 'a string of at most 2 characters',
        }),
      ),
    ).annotate({ description: "\nState of the committee's address as filed on the Form 1\n" }),
  ),
  committee_type: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    }),
  ),
  committee_type_full: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    }),
  ),
  contribution_refunds: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  contributions: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Contribution' }),
  ),
  contributions_ie_and_party_expenditures_made_percent: Schema.optionalKey(Schema.Number),
  convention_exp: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  coordinated_expenditures_by_party_committee: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  coverage_end_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  coverage_start_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  cycle: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
  }),
  disbursements: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Disbursements' }),
  ),
  exempt_legal_accounting_disbursement: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  exp_prior_years_subject_limits: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  exp_subject_limits: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  fed_candidate_committee_contributions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  fed_candidate_contribution_refunds: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  fed_disbursements: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  fed_election_activity: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  fed_operating_expenditures: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  fed_receipts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  federal_funds: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  filing_frequency: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1, {
          expected: 'a string of at most 1 character',
        }),
      ),
    ).annotate({
      description:
        'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
    }),
  ),
  filing_frequency_full: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
    }),
  ),
  first_f1_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: "The day the FEC received the committee's first Form 1" }),
  ),
  first_file_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description:
        "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
    }),
  ),
  fundraising_disbursements: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  independent_expenditures: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  individual_contributions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  individual_contributions_percent: Schema.optionalKey(Schema.Number),
  individual_itemized_contributions: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less.',
    }),
  ),
  individual_unitemized_contributions: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total.',
    }),
  ),
  itemized_convention_exp: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  itemized_other_disb: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  itemized_other_income: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  itemized_other_refunds: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  itemized_refunds_relating_convention_exp: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  last_beginning_image_number: Schema.optionalKey(Schema.String),
  last_cash_on_hand_end_period: Schema.optionalKey(Schema.Number),
  last_debts_owed_by_committee: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  last_debts_owed_to_committee: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  last_report_type_full: Schema.optionalKey(Schema.NullOr(Schema.String)),
  last_report_year: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  loan_repayments: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  loan_repayments_candidate_loans: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  loan_repayments_made: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  loan_repayments_other_loans: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  loan_repayments_received: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  loans: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  loans_and_loan_repayments_made: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  loans_and_loan_repayments_received: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  loans_made: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  loans_made_by_candidate: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  loans_received: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  loans_received_from_candidate: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  net_contributions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  net_operating_expenditures: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  non_allocated_fed_election_activity: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  offsets_to_fundraising_expenditures: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  offsets_to_legal_accounting: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  offsets_to_operating_expenditures: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  operating_expenditures: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  operating_expenditures_percent: Schema.optionalKey(Schema.Number),
  organization_type: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1, {
          expected: 'a string of at most 1 character',
        }),
      ),
    ).annotate({
      description:
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    }),
  ),
  organization_type_full: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({
      description:
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    }),
  ),
  other_disbursements: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  other_fed_operating_expenditures: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  other_fed_receipts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  other_loans_received: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  other_political_committee_contributions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  other_receipts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  other_refunds: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  party_and_other_committee_contributions_percent: Schema.optionalKey(Schema.Number),
  party_full: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Party affiliated with a candidate or committee',
    }),
  ),
  pdf_url: Schema.optionalKey(Schema.String),
  political_party_committee_contributions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  receipts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  refunded_individual_contributions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  refunded_other_political_committee_contributions: Schema.optionalKey(
    Schema.NullOr(Schema.Number),
  ),
  refunded_political_party_committee_contributions: Schema.optionalKey(
    Schema.NullOr(Schema.Number),
  ),
  refunds_relating_convention_exp: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  repayments_loans_made_by_candidate: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  repayments_other_loans: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  report_form: Schema.optionalKey(Schema.String),
  shared_fed_activity: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  shared_fed_activity_nonfed: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  shared_fed_operating_expenditures: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  shared_nonfed_operating_expenditures: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_exp_subject_limits: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_independent_contributions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_independent_expenditures: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_offsets_to_operating_expenditures: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_transfers: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  transaction_coverage_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  transfers_from_affiliated_committee: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  transfers_from_affiliated_party: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  transfers_from_nonfed_account: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  transfers_from_nonfed_levin: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  transfers_from_other_authorized_committee: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  transfers_to_affiliated_committee: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  transfers_to_other_authorized_committee: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  treasurer_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({
      description:
        "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
    }),
  ),
  unitemized_convention_exp: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  unitemized_other_disb: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  unitemized_other_income: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  unitemized_other_refunds: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  unitemized_refunds_relating_convention_exp: Schema.optionalKey(Schema.NullOr(Schema.Number)),
}).annotate({ identifier: 'CommitteeTotals' })

export type CommitteeTotals = Schema.Schema.Type<typeof CommitteeTotalsSchema>

export const CommitteeTotalsHouseSenateSchema = Schema.Struct({
  all_other_loans: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  candidate_contribution: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  cash_on_hand_beginning_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  committee_designation: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
    }),
  ),
  committee_designation_full: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
    }),
  ),
  committee_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    }),
  ),
  committee_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
    }),
  ),
  committee_state: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 2, {
          expected: 'a string of at most 2 characters',
        }),
      ),
    ).annotate({ description: "\nState of the committee's address as filed on the Form 1\n" }),
  ),
  committee_type: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    }),
  ),
  committee_type_full: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    }),
  ),
  contribution_refunds: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  contributions: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Contribution' }),
  ),
  contributions_ie_and_party_expenditures_made_percent: Schema.optionalKey(Schema.Number),
  coverage_end_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  coverage_start_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  cycle: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
  }),
  disbursements: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Disbursements' }),
  ),
  filing_frequency: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1, {
          expected: 'a string of at most 1 character',
        }),
      ),
    ).annotate({
      description:
        'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
    }),
  ),
  filing_frequency_full: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
    }),
  ),
  first_f1_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: "The day the FEC received the committee's first Form 1" }),
  ),
  first_file_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description:
        "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
    }),
  ),
  individual_contributions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  individual_contributions_percent: Schema.optionalKey(Schema.Number),
  individual_itemized_contributions: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less.',
    }),
  ),
  individual_unitemized_contributions: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total.',
    }),
  ),
  last_beginning_image_number: Schema.optionalKey(Schema.String),
  last_cash_on_hand_end_period: Schema.optionalKey(Schema.Number),
  last_debts_owed_by_committee: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  last_debts_owed_to_committee: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  last_report_type_full: Schema.optionalKey(Schema.NullOr(Schema.String)),
  last_report_year: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  loan_repayments: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  loan_repayments_candidate_loans: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  loan_repayments_other_loans: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  loans: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  loans_made_by_candidate: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  net_contributions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  net_operating_expenditures: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  offsets_to_operating_expenditures: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  operating_expenditures: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  operating_expenditures_percent: Schema.optionalKey(Schema.Number),
  organization_type: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1, {
          expected: 'a string of at most 1 character',
        }),
      ),
    ).annotate({
      description:
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    }),
  ),
  organization_type_full: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({
      description:
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    }),
  ),
  other_disbursements: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  other_political_committee_contributions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  other_receipts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  party_and_other_committee_contributions_percent: Schema.optionalKey(Schema.Number),
  party_full: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Party affiliated with a candidate or committee',
    }),
  ),
  pdf_url: Schema.optionalKey(Schema.String),
  political_party_committee_contributions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  receipts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  refunded_individual_contributions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  refunded_other_political_committee_contributions: Schema.optionalKey(
    Schema.NullOr(Schema.Number),
  ),
  refunded_political_party_committee_contributions: Schema.optionalKey(
    Schema.NullOr(Schema.Number),
  ),
  report_form: Schema.optionalKey(Schema.String),
  transaction_coverage_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  transfers_from_other_authorized_committee: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  transfers_to_other_authorized_committee: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  treasurer_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({
      description:
        "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
    }),
  ),
}).annotate({ identifier: 'CommitteeTotalsHouseSenate' })

export type CommitteeTotalsHouseSenate = Schema.Schema.Type<typeof CommitteeTotalsHouseSenateSchema>

export const CommitteeTotalsHouseSenatePageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(CommitteeTotalsHouseSenateSchema)),
}).annotate({ identifier: 'CommitteeTotalsHouseSenatePage' })

export type CommitteeTotalsHouseSenatePage = Schema.Schema.Type<
  typeof CommitteeTotalsHouseSenatePageSchema
>

export const CommitteeTotalsIEOnlySchema = Schema.Struct({
  committee_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    }),
  ),
  committee_state: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 2, {
          expected: 'a string of at most 2 characters',
        }),
      ),
    ).annotate({ description: "\nState of the committee's address as filed on the Form 1\n" }),
  ),
  contributions_ie_and_party_expenditures_made_percent: Schema.optionalKey(Schema.Number),
  coverage_end_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Ending date of the reporting period' }),
  ),
  coverage_start_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Beginning date of the reporting period' }),
  ),
  cycle: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
    }),
  ),
  filing_frequency: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1, {
          expected: 'a string of at most 1 character',
        }),
      ),
    ).annotate({
      description:
        'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
    }),
  ),
  filing_frequency_full: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
    }),
  ),
  first_file_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description:
        "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
    }),
  ),
  individual_contributions_percent: Schema.optionalKey(Schema.Number),
  last_beginning_image_number: Schema.optionalKey(Schema.String),
  last_cash_on_hand_end_period: Schema.optionalKey(Schema.Number),
  operating_expenditures_percent: Schema.optionalKey(Schema.Number),
  party_and_other_committee_contributions_percent: Schema.optionalKey(Schema.Number),
  pdf_url: Schema.optionalKey(Schema.String),
  report_form: Schema.optionalKey(Schema.String),
  total_independent_contributions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_independent_expenditures: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  transaction_coverage_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
}).annotate({ identifier: 'CommitteeTotalsIEOnly' })

export type CommitteeTotalsIEOnly = Schema.Schema.Type<typeof CommitteeTotalsIEOnlySchema>

export const CommitteeTotalsIEOnlyPageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(CommitteeTotalsIEOnlySchema)),
}).annotate({ identifier: 'CommitteeTotalsIEOnlyPage' })

export type CommitteeTotalsIEOnlyPage = Schema.Schema.Type<typeof CommitteeTotalsIEOnlyPageSchema>

export const CommitteeTotalsPacPartySchema = Schema.Struct({
  all_loans_received: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  allocated_federal_election_levin_share: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  cash_on_hand_beginning_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  committee_designation: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
    }),
  ),
  committee_designation_full: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
    }),
  ),
  committee_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    }),
  ),
  committee_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
    }),
  ),
  committee_state: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 2, {
          expected: 'a string of at most 2 characters',
        }),
      ),
    ).annotate({ description: "\nState of the committee's address as filed on the Form 1\n" }),
  ),
  committee_type: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    }),
  ),
  committee_type_full: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    }),
  ),
  contribution_refunds: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  contributions: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Contribution' }),
  ),
  contributions_ie_and_party_expenditures_made_percent: Schema.optionalKey(Schema.Number),
  convention_exp: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  coordinated_expenditures_by_party_committee: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  coverage_end_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  coverage_start_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  cycle: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
  }),
  disbursements: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Disbursements' }),
  ),
  exp_prior_years_subject_limits: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  exp_subject_limits: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  fed_candidate_committee_contributions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  fed_candidate_contribution_refunds: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  fed_disbursements: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  fed_election_activity: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  fed_operating_expenditures: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  fed_receipts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  federal_funds: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  filing_frequency: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1, {
          expected: 'a string of at most 1 character',
        }),
      ),
    ).annotate({
      description:
        'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
    }),
  ),
  filing_frequency_full: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
    }),
  ),
  first_f1_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: "The day the FEC received the committee's first Form 1" }),
  ),
  first_file_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description:
        "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
    }),
  ),
  independent_expenditures: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  individual_contributions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  individual_contributions_percent: Schema.optionalKey(Schema.Number),
  individual_itemized_contributions: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less.',
    }),
  ),
  individual_unitemized_contributions: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total.',
    }),
  ),
  itemized_convention_exp: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  itemized_other_disb: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  itemized_other_income: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  itemized_other_refunds: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  itemized_refunds_relating_convention_exp: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  last_beginning_image_number: Schema.optionalKey(Schema.String),
  last_cash_on_hand_end_period: Schema.optionalKey(Schema.Number),
  last_debts_owed_by_committee: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  last_debts_owed_to_committee: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  last_report_type_full: Schema.optionalKey(Schema.NullOr(Schema.String)),
  last_report_year: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  loan_repayments_made: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  loan_repayments_received: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  loans_and_loan_repayments_made: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  loans_and_loan_repayments_received: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  loans_made: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  net_contributions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  net_operating_expenditures: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  non_allocated_fed_election_activity: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  offsets_to_operating_expenditures: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  operating_expenditures: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  operating_expenditures_percent: Schema.optionalKey(Schema.Number),
  organization_type: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1, {
          expected: 'a string of at most 1 character',
        }),
      ),
    ).annotate({
      description:
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    }),
  ),
  organization_type_full: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({
      description:
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    }),
  ),
  other_disbursements: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  other_fed_operating_expenditures: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  other_fed_receipts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  other_political_committee_contributions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  other_refunds: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  party_and_other_committee_contributions_percent: Schema.optionalKey(Schema.Number),
  party_full: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Party affiliated with a candidate or committee',
    }),
  ),
  pdf_url: Schema.optionalKey(Schema.String),
  political_party_committee_contributions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  receipts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  refunded_individual_contributions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  refunded_other_political_committee_contributions: Schema.optionalKey(
    Schema.NullOr(Schema.Number),
  ),
  refunded_political_party_committee_contributions: Schema.optionalKey(
    Schema.NullOr(Schema.Number),
  ),
  refunds_relating_convention_exp: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  report_form: Schema.optionalKey(Schema.String),
  shared_fed_activity: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  shared_fed_activity_nonfed: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  shared_fed_operating_expenditures: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  shared_nonfed_operating_expenditures: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  sponsor_candidate_ids: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office. This is a filter for Leadership PAC sponsor.\n',
    }),
  ),
  sponsor_candidate_list: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        sponsor_candidate_id: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
          }),
        ),
        sponsor_candidate_name: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ).annotate({ description: 'Name of candidate running for office' }),
        ),
      }),
    ),
  ),
  total_exp_subject_limits: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  total_transfers: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  transaction_coverage_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  transfers_from_affiliated_party: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  transfers_from_nonfed_account: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  transfers_from_nonfed_levin: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  transfers_to_affiliated_committee: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  treasurer_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({
      description:
        "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
    }),
  ),
  unitemized_convention_exp: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  unitemized_other_disb: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  unitemized_other_income: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  unitemized_other_refunds: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  unitemized_refunds_relating_convention_exp: Schema.optionalKey(Schema.NullOr(Schema.Number)),
}).annotate({ identifier: 'CommitteeTotalsPacParty' })

export type CommitteeTotalsPacParty = Schema.Schema.Type<typeof CommitteeTotalsPacPartySchema>

export const CommitteeTotalsPacPartyPageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(CommitteeTotalsPacPartySchema)),
}).annotate({ identifier: 'CommitteeTotalsPacPartyPage' })

export type CommitteeTotalsPacPartyPage = Schema.Schema.Type<
  typeof CommitteeTotalsPacPartyPageSchema
>

export const CommitteeTotalsPageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(CommitteeTotalsSchema)),
}).annotate({ identifier: 'CommitteeTotalsPage' })

export type CommitteeTotalsPage = Schema.Schema.Type<typeof CommitteeTotalsPageSchema>

export const CommitteeTotalsPerCycleSchema = Schema.Struct({
  candidate_contribution: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  cash_on_hand_beginning_period: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  committee_designation: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
    }),
  ),
  committee_designation_full: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
    }),
  ),
  committee_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    }),
  ),
  committee_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
    }),
  ),
  committee_state: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 2, {
          expected: 'a string of at most 2 characters',
        }),
      ),
    ).annotate({ description: "\nState of the committee's address as filed on the Form 1\n" }),
  ),
  committee_type: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    }),
  ),
  committee_type_full: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    }),
  ),
  contribution_refunds: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  contributions: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Contribution' }),
  ),
  contributions_ie_and_party_expenditures_made_percent: Schema.optionalKey(Schema.Number),
  coverage_end_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  coverage_start_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  cycle: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
  }),
  disbursements: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Disbursements' }),
  ),
  exempt_legal_accounting_disbursement: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  federal_funds: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  filing_frequency: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1, {
          expected: 'a string of at most 1 character',
        }),
      ),
    ).annotate({
      description:
        'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
    }),
  ),
  filing_frequency_full: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
    }),
  ),
  first_f1_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: "The day the FEC received the committee's first Form 1" }),
  ),
  first_file_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description:
        "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
    }),
  ),
  fundraising_disbursements: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  individual_contributions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  individual_contributions_percent: Schema.optionalKey(Schema.Number),
  individual_itemized_contributions: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less.',
    }),
  ),
  individual_unitemized_contributions: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total.',
    }),
  ),
  last_beginning_image_number: Schema.optionalKey(Schema.String),
  last_cash_on_hand_end_period: Schema.optionalKey(Schema.Number),
  last_debts_owed_by_committee: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  last_debts_owed_to_committee: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  last_report_type_full: Schema.optionalKey(Schema.NullOr(Schema.String)),
  last_report_year: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  loan_repayments_made: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  loans_received: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  loans_received_from_candidate: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  net_contributions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  net_operating_expenditures: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  offsets_to_fundraising_expenditures: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  offsets_to_legal_accounting: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  offsets_to_operating_expenditures: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  operating_expenditures: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  operating_expenditures_percent: Schema.optionalKey(Schema.Number),
  organization_type: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1, {
          expected: 'a string of at most 1 character',
        }),
      ),
    ).annotate({
      description:
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    }),
  ),
  organization_type_full: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({
      description:
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    }),
  ),
  other_disbursements: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  other_loans_received: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  other_political_committee_contributions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  other_receipts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  party_and_other_committee_contributions_percent: Schema.optionalKey(Schema.Number),
  party_full: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Party affiliated with a candidate or committee',
    }),
  ),
  pdf_url: Schema.optionalKey(Schema.String),
  political_party_committee_contributions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  receipts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  refunded_individual_contributions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  refunded_other_political_committee_contributions: Schema.optionalKey(
    Schema.NullOr(Schema.Number),
  ),
  refunded_political_party_committee_contributions: Schema.optionalKey(
    Schema.NullOr(Schema.Number),
  ),
  repayments_loans_made_by_candidate: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  repayments_other_loans: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  report_form: Schema.optionalKey(Schema.String),
  total_offsets_to_operating_expenditures: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  transaction_coverage_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  transfers_from_affiliated_committee: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  transfers_to_other_authorized_committee: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  treasurer_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({
      description:
        "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
    }),
  ),
}).annotate({ identifier: 'CommitteeTotalsPerCycle' })

export type CommitteeTotalsPerCycle = Schema.Schema.Type<typeof CommitteeTotalsPerCycleSchema>

export const CommitteeTotalsPerCyclePageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(CommitteeTotalsPerCycleSchema)),
}).annotate({ identifier: 'CommitteeTotalsPerCyclePage' })

export type CommitteeTotalsPerCyclePage = Schema.Schema.Type<
  typeof CommitteeTotalsPerCyclePageSchema
>

export const CommunicationCostSchema = Schema.Struct({
  action_code: Schema.optionalKey(Schema.NullOr(Schema.String)),
  action_code_full: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_first_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_last_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_middle_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_office: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_office_district: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_office_full: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_office_state: Schema.optionalKey(Schema.NullOr(Schema.String)),
  committee_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  committee_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  communication_class: Schema.optionalKey(Schema.NullOr(Schema.String)),
  communication_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  communication_type_full: Schema.optionalKey(Schema.NullOr(Schema.String)),
  cycle: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  file_number: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  form_type_code: Schema.optionalKey(Schema.NullOr(Schema.String)),
  image_number: Schema.optionalKey(Schema.NullOr(Schema.String)),
  original_sub_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  pdf_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  primary_general_indicator: Schema.optionalKey(Schema.NullOr(Schema.String)),
  primary_general_indicator_description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  purpose: Schema.optionalKey(Schema.NullOr(Schema.String)),
  report_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  report_year: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  schedule_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  schedule_type_full: Schema.optionalKey(Schema.NullOr(Schema.String)),
  state_full: Schema.optionalKey(Schema.NullOr(Schema.String)),
  sub_id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  support_oppose_indicator: Schema.optionalKey(Schema.NullOr(Schema.String)),
  tran_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  transaction_amount: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  transaction_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  transaction_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'CommunicationCost' })

export type CommunicationCost = Schema.Schema.Type<typeof CommunicationCostSchema>

export const CommunicationCostByCandidateSchema = Schema.Struct({
  candidate: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_id: Schema.optionalKey(Schema.String),
  candidate_name: Schema.optionalKey(Schema.String),
  committee: Schema.optionalKey(Schema.NullOr(Schema.String)),
  committee_id: Schema.optionalKey(Schema.String),
  committee_name: Schema.optionalKey(Schema.String),
  count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  cycle: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  support_oppose_indicator: Schema.String.annotate({
    description:
      'Explains if the money was spent in order to support or oppose a candidate or candidates. (Coded S or O for support or oppose.) This indicator applies to independent expenditures and communication costs.',
  }),
  total: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'CommunicationCostByCandidate' })

export type CommunicationCostByCandidate = Schema.Schema.Type<
  typeof CommunicationCostByCandidateSchema
>

export const CommunicationCostByCandidatePageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(CommunicationCostByCandidateSchema)),
}).annotate({ identifier: 'CommunicationCostByCandidatePage' })

export type CommunicationCostByCandidatePage = Schema.Schema.Type<
  typeof CommunicationCostByCandidatePageSchema
>

export const CommunicationCostPageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(CommunicationCostSchema)),
}).annotate({ identifier: 'CommunicationCostPage' })

export type CommunicationCostPage = Schema.Schema.Type<typeof CommunicationCostPageSchema>

export const ECTotalsByCandidateSchema = Schema.Struct({
  candidate_id: Schema.optionalKey(Schema.String),
  cycle: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  total: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'ECTotalsByCandidate' })

export type ECTotalsByCandidate = Schema.Schema.Type<typeof ECTotalsByCandidateSchema>

export const ECTotalsByCandidatePageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(ECTotalsByCandidateSchema)),
}).annotate({ identifier: 'ECTotalsByCandidatePage' })

export type ECTotalsByCandidatePage = Schema.Schema.Type<typeof ECTotalsByCandidatePageSchema>

export const EFilingsSchema = Schema.Struct({
  amended_by: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  amendment_chain: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
  amendment_number: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: '\nNumber of times the report has been amended.\n',
    }),
  ),
  amends_file: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        '\nFor amendments, this file_number is the file_number of the previous report that is being amended. Refer to the amended_by for the most recent version of the report.\n',
    }),
  ),
  beginning_image_number: Schema.optionalKey(Schema.String),
  committee_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    }),
  ),
  committee_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
    }),
  ),
  coverage_end_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: 'Ending date of the reporting period' }),
  ),
  coverage_start_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: 'Beginning date of the reporting period' }),
  ),
  csv_url: Schema.optionalKey(Schema.String),
  document_description: Schema.optionalKey(Schema.String),
  ending_image_number: Schema.optionalKey(Schema.String),
  fec_file_id: Schema.optionalKey(Schema.String),
  fec_url: Schema.optionalKey(Schema.String),
  file_number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Filing ID number' }),
  ),
  filed_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: 'Timestamp of electronic or paper record that FEC received' }),
  ),
  form_type: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The form where the underlying data comes from, for example, Form 1 would appear as F1:\n    - F1   Statement of Organization\n    - F1M  Notification of Multicandidate Status\n    - F2   Statement of Candidacy\n    - F3   Report of Receipts and Disbursements for an Authorized Committee\n    - F3P  Report of Receipts and Disbursements by an Authorized Committee of a Candidate for     The Office of President or Vice President\n    - F3L  Report of Contributions Bundled by Lobbyists/Registrants and Lobbyist/Registrant PACs\n    - F3X  Report of Receipts and Disbursements for other than an Authorized Committee\n    - F4   Report of Receipts and Disbursements for a Committee or Organization Supporting a Nomination Convention\n    - F5   Report of Independent Expenditures Made and Contributions Received\n    - F6   48 Hour Notice of Contributions/Loans Received\n    - F7   Report of Communication Costs by Corporations and Membership Organizations\n    - F8   Debt Settlement Plan\n    - F9   24 Hour Notice of Disbursements for Electioneering Communications\n    - F13  Report of Donations Accepted for Inaugural Committee\n    - F99  Miscellaneous Text\n    - FRQ  Request for Additional Information\n',
    }),
  ),
  html_url: Schema.optionalKey(Schema.String),
  is_amended: Schema.optionalKey(Schema.Boolean),
  load_timestamp: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'Date the information was loaded into the FEC systems. This can be affected by reseting systems and other factors, refer to receipt_date for the day that the FEC received the paper or electronic document. Keep in mind that paper filings take more time to process and there can be a lag between load_date and receipt_date. This field can be helpful to identify paper records that have been processed recently.',
    }),
  ),
  most_recent: Schema.optionalKey(Schema.Boolean),
  most_recent_filing: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  pdf_url: Schema.optionalKey(Schema.String),
  receipt_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Date the FEC received the electronic or paper record' }),
  ),
}).annotate({ identifier: 'EFilings' })

export type EFilings = Schema.Schema.Type<typeof EFilingsSchema>

export const EFilingsPageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(EFilingsSchema)),
}).annotate({ identifier: 'EFilingsPage' })

export type EFilingsPage = Schema.Schema.Type<typeof EFilingsPageSchema>

export const EfilingsAmendmentsSchema = Schema.Struct({
  amendment_chain: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Number)).annotate({
      description:
        '\nThe first value in the chain is the original filing.  The ordering in the chain reflects the order the\namendments were filed up to the amendment being inspected.\n',
    }),
  ),
  depth: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  file_number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Filing ID number' }),
  ),
  last: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  longest_chain: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Number))),
  most_recent_filing: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  previous_file_number: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '\nPrevious filing ID number\n' }),
  ),
}).annotate({ identifier: 'EfilingsAmendments' })

export type EfilingsAmendments = Schema.Schema.Type<typeof EfilingsAmendmentsSchema>

export const EfilingsAmendmentsPageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(EfilingsAmendmentsSchema)),
}).annotate({ identifier: 'EfilingsAmendmentsPage' })

export type EfilingsAmendmentsPage = Schema.Schema.Type<typeof EfilingsAmendmentsPageSchema>

export const ElectionSchema = Schema.Struct({
  candidate_election_year: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  candidate_id: Schema.optionalKey(Schema.String),
  candidate_name: Schema.optionalKey(Schema.String),
  candidate_pcc_id: Schema.optionalKey(Schema.String),
  candidate_pcc_name: Schema.optionalKey(Schema.String),
  cash_on_hand_end_period: Schema.optionalKey(Schema.Number),
  committee_ids: Schema.optionalKey(Schema.Array(Schema.String)),
  coverage_end_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  incumbent_challenge_full: Schema.optionalKey(Schema.String),
  party_full: Schema.optionalKey(Schema.String),
  total_disbursements: Schema.optionalKey(Schema.Number),
  total_receipts: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'Election' })

export type Election = Schema.Schema.Type<typeof ElectionSchema>

export const ElectionDateSchema = Schema.Struct({
  active_election: Schema.optionalKey(Schema.Boolean),
  create_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Date the record was created' }),
  ),
  election_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: 'Date of election' }),
  ),
  election_district: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
    }),
  ),
  election_notes: Schema.optionalKey(Schema.NullOr(Schema.String)),
  election_party: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    }),
  ),
  election_state: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'US state or territory where a candidate runs for office',
    }),
  ),
  election_type_full: Schema.optionalKey(Schema.String),
  election_type_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Election type \nConvention, Primary,\nGeneral, Special,\nRunoff etc.\n',
    }),
  ),
  election_year: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: 'Year of election',
    }),
  ),
  office_sought: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Federal office candidate runs for: H, S or P',
    }),
  ),
  primary_general_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  update_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Date the record was updated' }),
  ),
}).annotate({ identifier: 'ElectionDate' })

export type ElectionDate = Schema.Schema.Type<typeof ElectionDateSchema>

export const ElectionDatePageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(ElectionDateSchema)),
}).annotate({ identifier: 'ElectionDatePage' })

export type ElectionDatePage = Schema.Schema.Type<typeof ElectionDatePageSchema>

export const ElectionPageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(ElectionSchema)),
}).annotate({ identifier: 'ElectionPage' })

export type ElectionPage = Schema.Schema.Type<typeof ElectionPageSchema>

export const ElectionSearchSchema = Schema.Struct({
  candidate_status: Schema.optionalKey(Schema.String),
  cycle: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  district: Schema.optionalKey(Schema.String),
  incumbent_id: Schema.optionalKey(Schema.String),
  incumbent_name: Schema.optionalKey(Schema.String),
  office: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ElectionSearch' })

export type ElectionSearch = Schema.Schema.Type<typeof ElectionSearchSchema>

export const ElectionSearchPageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(ElectionSearchSchema)),
}).annotate({ identifier: 'ElectionSearchPage' })

export type ElectionSearchPage = Schema.Schema.Type<typeof ElectionSearchPageSchema>

export const ElectionSummarySchema = Schema.Struct({
  count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  disbursements: Schema.optionalKey(Schema.Number),
  independent_expenditures: Schema.optionalKey(Schema.Number),
  receipts: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'ElectionSummary' })

export type ElectionSummary = Schema.Schema.Type<typeof ElectionSummarySchema>

export const ElectioneeringSchema = Schema.Struct({
  amendment_indicator: Schema.optionalKey(Schema.NullOr(Schema.String)),
  beginning_image_number: Schema.optionalKey(Schema.NullOr(Schema.String)),
  calculated_candidate_share: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        '\n"If an electioneering cost targets several candidates, the total cost is\ndivided by the number of candidates. If it only mentions one candidate\nthe full cost of the communication is listed."\n',
    }),
  ),
  candidate_district: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_office: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_state: Schema.optionalKey(Schema.NullOr(Schema.String)),
  committee_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  committee_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  communication_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description:
        '\nIt is the airing, broadcast, cablecast or other dissemination of the communication.\n',
    }),
  ),
  disbursement_amount: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  disbursement_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description:
        '\nDisbursement date includes actual disbursements and execution of contracts creating\nan obligation to make disbursements (SB date of disbursement).\n',
    }),
  ),
  election_type: Schema.optionalKey(Schema.String),
  file_number: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  link_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  number_of_candidates: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  payee_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: '\nName of the entity that received the payment.\n',
    }),
  ),
  payee_state: Schema.optionalKey(Schema.NullOr(Schema.String)),
  pdf_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  public_distribution_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description:
        '\nThe pubic distribution date is the date that triggers disclosure of the\nelectioneering communication (date reported on page 1 of Form 9).\n',
    }),
  ),
  purpose_description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  receipt_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  report_year: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  sb_image_num: Schema.optionalKey(Schema.NullOr(Schema.String)),
  sb_link_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  sub_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: '\nThe identifier for each electioneering record.\n',
    }),
  ),
}).annotate({ identifier: 'Electioneering' })

export type Electioneering = Schema.Schema.Type<typeof ElectioneeringSchema>

export const ElectioneeringByCandidateSchema = Schema.Struct({
  candidate: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_id: Schema.optionalKey(Schema.String),
  candidate_name: Schema.optionalKey(Schema.String),
  committee: Schema.optionalKey(Schema.NullOr(Schema.String)),
  committee_id: Schema.optionalKey(Schema.String),
  committee_name: Schema.optionalKey(Schema.String),
  count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  cycle: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  total: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'ElectioneeringByCandidate' })

export type ElectioneeringByCandidate = Schema.Schema.Type<typeof ElectioneeringByCandidateSchema>

export const ElectioneeringByCandidatePageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(ElectioneeringByCandidateSchema)),
}).annotate({ identifier: 'ElectioneeringByCandidatePage' })

export type ElectioneeringByCandidatePage = Schema.Schema.Type<
  typeof ElectioneeringByCandidatePageSchema
>

export const SeekInfoSchema = Schema.Struct({
  count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  last_indexes: Schema.optionalKey(Schema.String),
  pages: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'SeekInfo' })

export type SeekInfo = Schema.Schema.Type<typeof SeekInfoSchema>

export const ElectioneeringPageSchema = Schema.Struct({
  pagination: Schema.optionalKey(SeekInfoSchema),
  results: Schema.optionalKey(Schema.Array(ElectioneeringSchema)),
}).annotate({ identifier: 'ElectioneeringPage' })

export type ElectioneeringPage = Schema.Schema.Type<typeof ElectioneeringPageSchema>

export const ElectionsListSchema = Schema.Struct({
  cycle: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  district: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
    }),
  ),
  office: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Federal office candidate runs for: H, S or P',
    }),
  ),
  state: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'US state or territory' }),
  ),
}).annotate({ identifier: 'ElectionsList' })

export type ElectionsList = Schema.Schema.Type<typeof ElectionsListSchema>

export const ElectionsListPageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(ElectionsListSchema)),
}).annotate({ identifier: 'ElectionsListPage' })

export type ElectionsListPage = Schema.Schema.Type<typeof ElectionsListPageSchema>

export const EntityReceiptDisbursementTotalsSchema = Schema.Struct({
  cumulative_candidate_disbursements: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({
      description:
        'Cumulative candidate disbursements in a two year period, adjusted to avoid double counting.',
    }),
  ),
  cumulative_candidate_receipts: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({
      description:
        'Cumulative candidate receipts in a two year period, adjusted to avoid double counting.',
    }),
  ),
  cumulative_pac_disbursements: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({
      description:
        'Cumulative PAC disbursements in a two year period, adjusted to avoid double counting.',
    }),
  ),
  cumulative_pac_receipts: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({
      description:
        'Cumulative PAC recipts in a two year period, adjusted to avoid double counting.',
    }),
  ),
  cumulative_party_disbursements: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({
      description:
        'Cumulative party disbursements in a two year period, adjusted to avoid double counting.',
    }),
  ),
  cumulative_party_receipts: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({
      description:
        'Cumulative party receipts in a two year period, adjusted to avoid double counting.',
    }),
  ),
  cycle: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
    }),
  ),
  end_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
}).annotate({ identifier: 'EntityReceiptDisbursementTotals' })

export type EntityReceiptDisbursementTotals = Schema.Schema.Type<
  typeof EntityReceiptDisbursementTotalsSchema
>

export const EntityReceiptDisbursementTotalsPageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(EntityReceiptDisbursementTotalsSchema)),
}).annotate({ identifier: 'EntityReceiptDisbursementTotalsPage' })

export type EntityReceiptDisbursementTotalsPage = Schema.Schema.Type<
  typeof EntityReceiptDisbursementTotalsPageSchema
>

export const FilingsSchema = Schema.Struct({
  additional_bank_names: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description:
        '\nAdditional banks or depositories in which the committee deposits funds, holds accounts, rents safety deposit boxes or maintains funds.\n',
    }),
  ),
  amendment_chain: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Number)).annotate({
      description:
        '\nThe first value in the chain is the original filing.  The ordering in the chain reflects the order the\namendments were filed up to the amendment being inspected.\n',
    }),
  ),
  amendment_indicator: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        '\nThe first value in the chain is the original filing.  The ordering in the chain reflects the order the\namendments were filed up to the amendment being inspected.\n',
    }),
  ),
  amendment_version: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: '\nAmendment version\n',
    }),
  ),
  bank_depository_city: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: '\nCity of bank or depository as reported on the Form 1\n',
    }),
  ),
  bank_depository_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        '\nPrimary bank or depository in which the committee deposits funds, holds accounts, rents safety deposit boxes or maintains funds.\n',
    }),
  ),
  bank_depository_state: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: '\nState of bank or depository as reported on the Form 1\n',
    }),
  ),
  bank_depository_street_1: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: '\nStreet of bank or depository as reported on their Form 1.\n',
    }),
  ),
  bank_depository_street_2: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: '\nSecond line of the street of bank or depository as reported on the Form 1\n',
    }),
  ),
  bank_depository_zip: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: '\nZip code of bank or depository as reported on the Form 1\n',
    }),
  ),
  beginning_image_number: Schema.optionalKey(Schema.String),
  candidate_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
    }),
  ),
  candidate_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Name of candidate running for office' }),
  ),
  cash_on_hand_beginning_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Balance for the committee at the start of the two-year period',
    }),
  ),
  cash_on_hand_end_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Ending cash balance on the most recent filing',
    }),
  ),
  committee_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    }),
  ),
  committee_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
    }),
  ),
  committee_type: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    }),
  ),
  coverage_end_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: 'Ending date of the reporting period' }),
  ),
  coverage_start_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: 'Beginning date of the reporting period' }),
  ),
  csv_url: Schema.optionalKey(Schema.String),
  cycle: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
    }),
  ),
  debts_owed_by_committee: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Debts owed by the committee' }),
  ),
  debts_owed_to_committee: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Debts owed to the committee' }),
  ),
  document_description: Schema.optionalKey(Schema.String),
  document_type: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        '\nThe type of document for documents other than reports:\n    - 2 24 Hour Contribution Notice\n    - 4 48 Hour Contribution Notice\n    - A Debt Settlement Statement\n    - B Acknowledgment of Receipt of Debt Settlement Statement\n    - C RFAI: Debt Settlement First Notice\n    - D Commission Debt Settlement Review\n    - E Commission Response TO Debt Settlement Request\n    - F Administrative Termination\n    - G Debt Settlement Plan Amendment\n    - H Disavowal Notice\n    - I Disavowal Response\n    - J Conduit Report\n    - K Termination Approval\n    - L Repeat Non-Filer Notice\n    - M Filing Frequency Change Notice\n    - N Paper Amendment to Electronic Report\n    - O Acknowledgment of Filing Frequency Change\n    - S RFAI: Debt Settlement Second\n    - T Miscellaneous Report TO FEC\n    - V Repeat Violation Notice (441A OR 441B)\n    - P Notice of Paper Filing\n    - R F3L Filing Frequency Change Notice\n    - Q Acknowledgment of F3L Filing Frequency Change\n    - U Unregistered Committee Notice\n',
    }),
  ),
  document_type_full: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        '\nThe type of document for documents other than reports:\n    - 2 24 Hour Contribution Notice\n    - 4 48 Hour Contribution Notice\n    - A Debt Settlement Statement\n    - B Acknowledgment of Receipt of Debt Settlement Statement\n    - C RFAI: Debt Settlement First Notice\n    - D Commission Debt Settlement Review\n    - E Commission Response TO Debt Settlement Request\n    - F Administrative Termination\n    - G Debt Settlement Plan Amendment\n    - H Disavowal Notice\n    - I Disavowal Response\n    - J Conduit Report\n    - K Termination Approval\n    - L Repeat Non-Filer Notice\n    - M Filing Frequency Change Notice\n    - N Paper Amendment to Electronic Report\n    - O Acknowledgment of Filing Frequency Change\n    - S RFAI: Debt Settlement Second\n    - T Miscellaneous Report TO FEC\n    - V Repeat Violation Notice (441A OR 441B)\n    - P Notice of Paper Filing\n    - R F3L Filing Frequency Change Notice\n    - Q Acknowledgment of F3L Filing Frequency Change\n    - U Unregistered Committee Notice\n',
    }),
  ),
  election_year: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: 'Year of election',
    }),
  ),
  ending_image_number: Schema.optionalKey(Schema.String),
  fec_file_id: Schema.optionalKey(Schema.String),
  fec_url: Schema.optionalKey(Schema.String),
  file_number: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: 'Filing ID number',
    }),
  ),
  form_category: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        '\nThe forms filed are categorized based on the nature of the filing:\n    - REPORT F3, F3X, F3P, F3L, F4, F5, F7, F13\n    - NOTICE F5, F24, F6, F9, F10, F11\n    - STATEMENT F1, F2\n    - OTHER F1M, F8, F99, F12, FRQ\n',
    }),
  ),
  form_type: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The form where the underlying data comes from, for example, Form 1 would appear as F1:\n    - F1   Statement of Organization\n    - F1M  Notification of Multicandidate Status\n    - F2   Statement of Candidacy\n    - F3   Report of Receipts and Disbursements for an Authorized Committee\n    - F3P  Report of Receipts and Disbursements by an Authorized Committee of a Candidate for     The Office of President or Vice President\n    - F3L  Report of Contributions Bundled by Lobbyists/Registrants and Lobbyist/Registrant PACs\n    - F3X  Report of Receipts and Disbursements for other than an Authorized Committee\n    - F4   Report of Receipts and Disbursements for a Committee or Organization Supporting a Nomination Convention\n    - F5   Report of Independent Expenditures Made and Contributions Received\n    - F6   48 Hour Notice of Contributions/Loans Received\n    - F7   Report of Communication Costs by Corporations and Membership Organizations\n    - F8   Debt Settlement Plan\n    - F9   24 Hour Notice of Disbursements for Electioneering Communications\n    - F13  Report of Donations Accepted for Inaugural Committee\n    - F99  Miscellaneous Text\n    - FRQ  Request for Additional Information\n',
    }),
  ),
  house_personal_funds: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'House personal funds' }),
  ),
  html_url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '\nHTML link to the filing.\n' }),
  ),
  is_amended: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        '\nFalse indicates that a report is the most recent. True indicates that the report has been superseded by an amendment.\n',
    }),
  ),
  means_filed: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The method used to file with the FEC, either electronic or on paper.',
    }),
  ),
  most_recent: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: '\nReport is either new or is the most-recently filed amendment\n',
    }),
  ),
  most_recent_file_number: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  net_donations: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Net donations' }),
  ),
  office: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Federal office candidate runs for: H, S or P',
    }),
  ),
  opposition_personal_funds: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Opposition personal funds' }),
  ),
  pages: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: '\nNumber of pages in the document\n',
    }),
  ),
  party: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    }),
  ),
  pdf_url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '\npdf link to the filing\n' }),
  ),
  previous_file_number: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: '\nPrevious filing ID number\n',
    }),
  ),
  primary_general_indicator: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '\nPrimary general indicator\n' }),
  ),
  receipt_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: 'Date the FEC received the electronic or paper record' }),
  ),
  report_type: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
    }),
  ),
  report_type_full: Schema.optionalKey(Schema.String),
  report_year: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
    }),
  ),
  request_type: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Requests for additional information (RFAIs) sent to filers. The request type is based on the type of document filed:\n    - 1 Statement of Organization\n    - 2 Report of Receipts and Expenditures (Form 3 and 3X)\n    - 3 Second Notice - Reports\n    - 4 Request for Additional Information\n    - 5 Informational - Reports\n    - 6 Second Notice - Statement of Organization\n    - 7 Failure to File\n    - 8 From Public Disclosure\n    - 9 From Multi Candidate Status\n',
    }),
  ),
  senate_personal_funds: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Senate personal funds' }),
  ),
  state: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'US state or territory where a candidate runs for office',
    }),
  ),
  sub_id: Schema.optionalKey(Schema.String),
  total_communication_cost: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Total communications cost' }),
  ),
  total_disbursements: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Total disbursements' }),
  ),
  total_independent_expenditures: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Total independent expenditures' }),
  ),
  total_individual_contributions: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Total individual contributions' }),
  ),
  total_receipts: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Total receipts' }),
  ),
  treasurer_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
    }),
  ),
  update_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: 'Date the record was updated' }),
  ),
}).annotate({ identifier: 'Filings' })

export type Filings = Schema.Schema.Type<typeof FilingsSchema>

export const FilingsPageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(FilingsSchema)),
}).annotate({ identifier: 'FilingsPage' })

export type FilingsPage = Schema.Schema.Type<typeof FilingsPageSchema>

export const IETotalsByCandidateSchema = Schema.Struct({
  candidate_id: Schema.optionalKey(Schema.String),
  cycle: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  support_oppose_indicator: Schema.optionalKey(Schema.String),
  total: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'IETotalsByCandidate' })

export type IETotalsByCandidate = Schema.Schema.Type<typeof IETotalsByCandidateSchema>

export const IETotalsByCandidatePageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(IETotalsByCandidateSchema)),
}).annotate({ identifier: 'IETotalsByCandidatePage' })

export type IETotalsByCandidatePage = Schema.Schema.Type<typeof IETotalsByCandidatePageSchema>

export const OperationsLogSchema = Schema.Struct({
  amendment_indicator: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Amendent types:\n    -N   new\n    -A   amendment\n    -T   terminated\n    -C   consolidated\n    -M   multi-candidate\n    -S   secondary\n\nNULL might be new or amendment. If amendment indicator is null and the filings is the first or first in a chain treat it as if it was a new. If it is not the first or first in a chain then treat the filing as an amendment.\n',
    }),
  ),
  beginning_image_number: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        '\nUnique identifier for the electronic or paper report. This number is used to construct\nPDF URLs to the original document.\n',
    }),
  ),
  candidate_committee_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: '\nA unique identifier of the registered filer.\n',
    }),
  ),
  coverage_end_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Ending date of the reporting period' }),
  ),
  coverage_start_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Beginning date of the reporting period' }),
  ),
  ending_image_number: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Image number is an unique identifier for each page the electronic or paper report. The last image number corresponds to the image number for the last page of the document.',
    }),
  ),
  form_type: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The form where the underlying data comes from, for example, Form 1 would appear as F1:\n    - F1   Statement of Organization\n    - F1M  Notification of Multicandidate Status\n    - F2   Statement of Candidacy\n    - F3   Report of Receipts and Disbursements for an Authorized Committee\n    - F3P  Report of Receipts and Disbursements by an Authorized Committee of a Candidate for     The Office of President or Vice President\n    - F3L  Report of Contributions Bundled by Lobbyists/Registrants and Lobbyist/Registrant PACs\n    - F3X  Report of Receipts and Disbursements for other than an Authorized Committee\n    - F4   Report of Receipts and Disbursements for a Committee or Organization Supporting a Nomination Convention\n    - F5   Report of Independent Expenditures Made and Contributions Received\n    - F6   48 Hour Notice of Contributions/Loans Received\n    - F7   Report of Communication Costs by Corporations and Membership Organizations\n    - F8   Debt Settlement Plan\n    - F9   24 Hour Notice of Disbursements for Electioneering Communications\n    - F13  Report of Donations Accepted for Inaugural Committee\n    - F99  Miscellaneous Text\n    - FRQ  Request for Additional Information\n',
    }),
  ),
  receipt_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Date the FEC received the electronic or paper record' }),
  ),
  report_type: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
    }),
  ),
  report_year: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
    }),
  ),
  status_num: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        '\nStatus of the transactional report.\n    -0- Transaction is entered \n          into the system.\n          But not verified.\n    -1- Transaction is verified.\n',
    }),
  ),
  sub_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: '\nA unique identifier of the transactional report.\n',
    }),
  ),
  summary_data_complete_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: '\nDate when the report is entered into the database\n' }),
  ),
  summary_data_verification_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: '\nSame day or a day after the report is loaded in the database\n' }),
  ),
  transaction_data_complete_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: '\nDate when the report is processed completely\n' }),
  ),
}).annotate({ identifier: 'OperationsLog' })

export type OperationsLog = Schema.Schema.Type<typeof OperationsLogSchema>

export const OperationsLogPageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(OperationsLogSchema)),
}).annotate({ identifier: 'OperationsLogPage' })

export type OperationsLogPage = Schema.Schema.Type<typeof OperationsLogPageSchema>

export const PresidentialByCandidateSchema = Schema.Struct({
  candidate_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n  -P00000001    All candidates\n  -P00000002    Democrasts\n  -P00000003    Republicans\n',
    }),
  ),
  candidate_last_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '\nCandidate last name\n' }),
  ),
  candidate_party_affiliation: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    }),
  ),
  contributor_state: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 2, {
          expected: 'a string of at most 2 characters',
        }),
      ),
    ).annotate({ description: 'State of contributor' }),
  ),
  election_year: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: 'Year of election',
    }),
  ),
  net_receipts: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Net contributions' }),
  ),
  rounded_net_receipts: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '\nNet receipts, in millions\n' }),
  ),
}).annotate({ identifier: 'PresidentialByCandidate' })

export type PresidentialByCandidate = Schema.Schema.Type<typeof PresidentialByCandidateSchema>

export const PresidentialByCandidatePageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(PresidentialByCandidateSchema)),
}).annotate({ identifier: 'PresidentialByCandidatePage' })

export type PresidentialByCandidatePage = Schema.Schema.Type<
  typeof PresidentialByCandidatePageSchema
>

export const PresidentialBySizeSchema = Schema.Struct({
  candidate_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 0, {
          expected: 'a string of at most 0 characters',
        }),
      ),
    ).annotate({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n  -P00000001    All candidates\n  -P00000002    Democrasts\n  -P00000003    Republicans\n',
    }),
  ),
  contribution_receipt_amount: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '\nContributions received\n' }),
  ),
  election_year: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: 'Year of election',
    }),
  ),
  size: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        '\nThe total all contributions in the following ranges:\n```\n  -0    $200 and under\n  -200  $200.01 - $499.99\n  -500  $500 - $999.99\n  -1000 $1000 - $1999.99\n  -2000 $2000 +\n```\nUnitemized contributions are included in the `0` category.\n',
    }),
  ),
  size_range_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: '\nThe total all contributions range id.\n',
    }),
  ),
}).annotate({ identifier: 'PresidentialBySize' })

export type PresidentialBySize = Schema.Schema.Type<typeof PresidentialBySizeSchema>

export const PresidentialBySizePageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(PresidentialBySizeSchema)),
}).annotate({ identifier: 'PresidentialBySizePage' })

export type PresidentialBySizePage = Schema.Schema.Type<typeof PresidentialBySizePageSchema>

export const PresidentialByStateSchema = Schema.Struct({
  candidate_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 0, {
          expected: 'a string of at most 0 characters',
        }),
      ),
    ).annotate({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n  -P00000001    All candidates\n  -P00000002    Democrasts\n  -P00000003    Republicans\n',
    }),
  ),
  contribution_receipt_amount: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '\nContributions received\n' }),
  ),
  contribution_state: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 2, {
          expected: 'a string of at most 2 characters',
        }),
      ),
    ).annotate({ description: 'State of contributor' }),
  ),
  election_year: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: 'Year of election',
    }),
  ),
}).annotate({ identifier: 'PresidentialByState' })

export type PresidentialByState = Schema.Schema.Type<typeof PresidentialByStateSchema>

export const PresidentialByStatePageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(PresidentialByStateSchema)),
}).annotate({ identifier: 'PresidentialByStatePage' })

export type PresidentialByStatePage = Schema.Schema.Type<typeof PresidentialByStatePageSchema>

export const PresidentialCoverageSchema = Schema.Struct({
  candidate_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n  -P00000001    All candidates\n  -P00000002    Democrasts\n  -P00000003    Republicans\n',
    }),
  ),
  coverage_end_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Ending date of the reporting period' }),
  ),
  election_year: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: 'Year of election',
    }),
  ),
}).annotate({ identifier: 'PresidentialCoverage' })

export type PresidentialCoverage = Schema.Schema.Type<typeof PresidentialCoverageSchema>

export const PresidentialCoveragePageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(PresidentialCoverageSchema)),
}).annotate({ identifier: 'PresidentialCoveragePage' })

export type PresidentialCoveragePage = Schema.Schema.Type<typeof PresidentialCoveragePageSchema>

export const PresidentialSummarySchema = Schema.Struct({
  candidate_contributions_less_repayments: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: '\ncandidate contributions less repayments\n',
    }),
  ),
  candidate_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n  -P00000001    All candidates\n  -P00000002    Democrasts\n  -P00000003    Republicans\n',
    }),
  ),
  candidate_last_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '\nCandidate last name\n' }),
  ),
  candidate_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Name of candidate running for office' }),
  ),
  candidate_party_affiliation: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    }),
  ),
  cash_on_hand_end: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Ending cash balance on the most recent filing',
    }),
  ),
  committee_designation: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
    }),
  ),
  committee_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
    }),
  ),
  committee_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
    }),
  ),
  committee_type: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    }),
  ),
  debts_owed_by_committee: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Debts owed by the committee' }),
  ),
  disbursements_less_offsets: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '\ndisbursements less offsets\n' }),
  ),
  election_year: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: 'Year of election',
    }),
  ),
  exempt_legal_accounting_disbursement: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: '\nexempt legal accounting disbursement\n',
    }),
  ),
  federal_funds: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Federal funds: Public funding of presidential elections means that qualified presidential candidates                 receive federal government funds to pay for the valid expenses of their political campaigns                 in both the primary and general elections.',
    }),
  ),
  fundraising_disbursements: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '\nfundraising disbursements\n' }),
  ),
  individual_contributions_less_refunds: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: '\nindividual contributions less refunds\n',
    }),
  ),
  net_receipts: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '\nContributions received\n' }),
  ),
  offsets_to_operating_expenditures: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Offsets to operating expenditures' }),
  ),
  operating_expenditures: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Total operating expenditures' }),
  ),
  other_disbursements: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Other disbursements' }),
  ),
  pac_contributions_less_refunds: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '\npac contributions less refunds\n' }),
  ),
  party_contributions_less_refunds: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '\nparty contributions less refunds\n' }),
  ),
  repayments_loans_made_by_candidate: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: '\nrepayments loans made by candidate\n',
    }),
  ),
  repayments_other_loans: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '\nrepayments other loans\n' }),
  ),
  rounded_net_receipts: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '\nNet receipts, in millions\n' }),
  ),
  total_contribution_refunds: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '\ntotal contribution refunds\n' }),
  ),
  total_loan_repayments_made: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '\ntotal loan repayments made\n' }),
  ),
  transfers_from_affiliated_committees: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: '\ntransfers from affiliated committees\n',
    }),
  ),
  transfers_to_other_authorized_committees: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: '\ntransfers to other authorized committees\n',
    }),
  ),
}).annotate({ identifier: 'PresidentialSummary' })

export type PresidentialSummary = Schema.Schema.Type<typeof PresidentialSummarySchema>

export const PresidentialSummaryPageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(PresidentialSummarySchema)),
}).annotate({ identifier: 'PresidentialSummaryPage' })

export type PresidentialSummaryPage = Schema.Schema.Type<typeof PresidentialSummaryPageSchema>

export const RadAnalystSchema = Schema.Struct({
  analyst_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'ID of RAD analyst.' }),
  ),
  analyst_short_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Short ID of RAD analyst.' }),
  ),
  assignment_update_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: 'Date of most recent RAD analyst assignment change' }),
  ),
  committee_id: Schema.String.annotate({
    description:
      "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  }),
  committee_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({
      description:
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
    }),
  ),
  email: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({ description: 'Email of RAD analyst' }),
  ),
  first_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({ description: 'Fist name of RAD analyst' }),
  ),
  last_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({ description: 'Last name of RAD analyst' }),
  ),
  rad_branch: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({ description: 'Branch of RAD analyst' }),
  ),
  telephone_ext: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Telephone extension of RAD analyst' }),
  ),
  title: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({ description: 'Title of RAD analyst' }),
  ),
}).annotate({ identifier: 'RadAnalyst' })

export type RadAnalyst = Schema.Schema.Type<typeof RadAnalystSchema>

export const RadAnalystPageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(RadAnalystSchema)),
}).annotate({ identifier: 'RadAnalystPage' })

export type RadAnalystPage = Schema.Schema.Type<typeof RadAnalystPageSchema>

export const ReportDateSchema = Schema.Struct({
  create_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: 'Date the record was created' }),
  ),
  due_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: 'Date the report is due' }),
  ),
  report_type: Schema.optionalKey(Schema.String),
  report_type_full: Schema.optionalKey(Schema.String),
  report_year: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
    }),
  ),
  update_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: 'Date the record was updated' }),
  ),
}).annotate({ identifier: 'ReportDate' })

export type ReportDate = Schema.Schema.Type<typeof ReportDateSchema>

export const ReportDatePageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(ReportDateSchema)),
}).annotate({ identifier: 'ReportDatePage' })

export type ReportDatePage = Schema.Schema.Type<typeof ReportDatePageSchema>

export const ReportTypeSchema = Schema.Struct({
  report_type: Schema.String.annotate({
    description:
      'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
  }),
  report_type_full: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
    }),
  ),
}).annotate({ identifier: 'ReportType' })

export type ReportType = Schema.Schema.Type<typeof ReportTypeSchema>

export const ScheduleASchema = Schema.Struct({
  amendment_indicator: Schema.optionalKey(Schema.NullOr(Schema.String)),
  amendment_indicator_desc: Schema.optionalKey(Schema.NullOr(Schema.String)),
  back_reference_schedule_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  back_reference_transaction_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_first_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
    }),
  ),
  candidate_last_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_middle_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Name of candidate running for office' }),
  ),
  candidate_office: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_office_district: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
    }),
  ),
  candidate_office_full: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_office_state: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_office_state_full: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_prefix: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_suffix: Schema.optionalKey(Schema.NullOr(Schema.String)),
  committee: Schema.optionalKey(CommitteeHistorySchema),
  committee_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    }),
  ),
  committee_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
    }),
  ),
  conduit_committee_city: Schema.optionalKey(Schema.NullOr(Schema.String)),
  conduit_committee_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  conduit_committee_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  conduit_committee_state: Schema.optionalKey(Schema.NullOr(Schema.String)),
  conduit_committee_street1: Schema.optionalKey(Schema.NullOr(Schema.String)),
  conduit_committee_street2: Schema.optionalKey(Schema.NullOr(Schema.String)),
  conduit_committee_zip: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  contribution_receipt_amount: Schema.optionalKey(Schema.Number),
  contribution_receipt_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  contributor: Schema.optionalKey(CommitteeHistorySchema),
  contributor_aggregate_ytd: Schema.optionalKey(Schema.Number),
  contributor_city: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'City of contributor' }),
  ),
  contributor_employer: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Employer of contributor, filers need to make an effort to gather this information',
    }),
  ),
  contributor_first_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  contributor_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The FEC identifier should be represented here if the contributor is registered with the FEC.',
    }),
  ),
  contributor_last_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  contributor_middle_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  contributor_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Name of contributor' }),
  ),
  contributor_occupation: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Occupation of contributor, filers need to make an effort to gather this information',
    }),
  ),
  contributor_prefix: Schema.optionalKey(Schema.NullOr(Schema.String)),
  contributor_state: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'State of contributor' }),
  ),
  contributor_street_1: Schema.optionalKey(Schema.NullOr(Schema.String)),
  contributor_street_2: Schema.optionalKey(Schema.NullOr(Schema.String)),
  contributor_suffix: Schema.optionalKey(Schema.NullOr(Schema.String)),
  contributor_zip: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Zip code of contributor' }),
  ),
  donor_committee_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  election_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  election_type_full: Schema.optionalKey(Schema.NullOr(Schema.String)),
  entity_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  entity_type_desc: Schema.optionalKey(Schema.NullOr(Schema.String)),
  fec_election_type_desc: Schema.optionalKey(Schema.NullOr(Schema.String)),
  fec_election_year: Schema.optionalKey(Schema.NullOr(Schema.String)),
  file_number: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  filing_form: Schema.optionalKey(Schema.NullOr(Schema.String)),
  image_number: Schema.optionalKey(Schema.String),
  increased_limit: Schema.optionalKey(Schema.NullOr(Schema.String)),
  is_individual: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  line_number: Schema.optionalKey(Schema.NullOr(Schema.String)),
  line_number_label: Schema.optionalKey(Schema.NullOr(Schema.String)),
  link_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  load_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  memo_code: Schema.optionalKey(Schema.NullOr(Schema.String)),
  memo_code_full: Schema.optionalKey(Schema.NullOr(Schema.String)),
  memo_text: Schema.optionalKey(Schema.NullOr(Schema.String)),
  memoed_subtotal: Schema.optionalKey(Schema.Boolean),
  national_committee_nonfederal_account: Schema.optionalKey(Schema.NullOr(Schema.String)),
  original_sub_id: Schema.optionalKey(Schema.String),
  pdf_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  receipt_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  receipt_type_desc: Schema.optionalKey(Schema.NullOr(Schema.String)),
  receipt_type_full: Schema.optionalKey(Schema.NullOr(Schema.String)),
  recipient_committee_designation: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1, {
          expected: 'a string of at most 1 character',
        }),
      ),
    ),
  ),
  recipient_committee_org_type: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1, {
          expected: 'a string of at most 1 character',
        }),
      ),
    ),
  ),
  recipient_committee_type: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1, {
          expected: 'a string of at most 1 character',
        }),
      ),
    ),
  ),
  report_type: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
    }),
  ),
  report_year: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
    }),
  ),
  schedule_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  schedule_type_full: Schema.optionalKey(Schema.NullOr(Schema.String)),
  sub_id: Schema.optionalKey(Schema.String),
  transaction_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  two_year_transaction_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        '\nThis is a two-year period that is derived from the year a transaction took place in the\nItemized Schedule A and Schedule B tables. In cases where we have the date of the transaction\n(contribution_receipt_date in schedules/schedule_a, disbursement_date in schedules/schedule_b)\nthe two_year_transaction_period is named after the ending, even-numbered year. If we do not\nhave the date  of the transaction, we fall back to using the report year (report_year in both\ntables) instead,  making the same cycle adjustment as necessary. If no transaction year is\nspecified, the results default to the most current cycle.\n',
    }),
  ),
  unused_contbr_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'ScheduleA' })

export type ScheduleA = Schema.Schema.Type<typeof ScheduleASchema>

export const ScheduleAByEmployerSchema = Schema.Struct({
  committee_id: Schema.String.annotate({
    description:
      "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  }),
  count: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: '\nNumber of records making up the total.\n',
    }),
  ),
  cycle: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
  }),
  employer: Schema.String.annotate({
    description: "Employer of contributor as reported on the committee's filing",
  }),
  total: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Sum of transactions' }),
  ),
}).annotate({ identifier: 'ScheduleAByEmployer' })

export type ScheduleAByEmployer = Schema.Schema.Type<typeof ScheduleAByEmployerSchema>

export const ScheduleAByEmployerPageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(ScheduleAByEmployerSchema)),
}).annotate({ identifier: 'ScheduleAByEmployerPage' })

export type ScheduleAByEmployerPage = Schema.Schema.Type<typeof ScheduleAByEmployerPageSchema>

export const ScheduleAByOccupationSchema = Schema.Struct({
  committee_id: Schema.String.annotate({
    description:
      "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  }),
  count: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: '\nNumber of records making up the total.\n',
    }),
  ),
  cycle: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
  }),
  occupation: Schema.String.annotate({
    description: "Occupation of contributor as reported on the committee's filing",
  }),
  total: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Sum of transactions' }),
  ),
}).annotate({ identifier: 'ScheduleAByOccupation' })

export type ScheduleAByOccupation = Schema.Schema.Type<typeof ScheduleAByOccupationSchema>

export const ScheduleAByOccupationPageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(ScheduleAByOccupationSchema)),
}).annotate({ identifier: 'ScheduleAByOccupationPage' })

export type ScheduleAByOccupationPage = Schema.Schema.Type<typeof ScheduleAByOccupationPageSchema>

export const ScheduleABySizeSchema = Schema.Struct({
  committee_id: Schema.String.annotate({
    description:
      "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  }),
  count: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: '\nNumber of records making up the total.\n',
    }),
  ),
  cycle: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
  }),
  size: Schema.Number.check(Schema.isInt32()),
  total: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Sum of transactions' }),
  ),
}).annotate({ identifier: 'ScheduleABySize' })

export type ScheduleABySize = Schema.Schema.Type<typeof ScheduleABySizeSchema>

export const ScheduleABySizeCandidateSchema = Schema.Struct({
  candidate_id: Schema.optionalKey(Schema.String),
  count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  cycle: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  total: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'ScheduleABySizeCandidate' })

export type ScheduleABySizeCandidate = Schema.Schema.Type<typeof ScheduleABySizeCandidateSchema>

export const ScheduleABySizeCandidatePageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(ScheduleABySizeCandidateSchema)),
}).annotate({ identifier: 'ScheduleABySizeCandidatePage' })

export type ScheduleABySizeCandidatePage = Schema.Schema.Type<
  typeof ScheduleABySizeCandidatePageSchema
>

export const ScheduleABySizePageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(ScheduleABySizeSchema)),
}).annotate({ identifier: 'ScheduleABySizePage' })

export type ScheduleABySizePage = Schema.Schema.Type<typeof ScheduleABySizePageSchema>

export const ScheduleAByStateSchema = Schema.Struct({
  committee_id: Schema.String.annotate({
    description:
      "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  }),
  count: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: '\nNumber of records making up the total.\n',
    }),
  ),
  cycle: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
  }),
  state: Schema.String.annotate({ description: 'US state or territory' }),
  state_full: Schema.String.annotate({ description: 'US state or territory' }),
  total: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Sum of transactions' }),
  ),
}).annotate({ identifier: 'ScheduleAByState' })

export type ScheduleAByState = Schema.Schema.Type<typeof ScheduleAByStateSchema>

export const ScheduleAByStateCandidateSchema = Schema.Struct({
  candidate_id: Schema.optionalKey(Schema.String),
  count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  cycle: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  state: Schema.optionalKey(Schema.String),
  state_full: Schema.optionalKey(Schema.String),
  total: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'ScheduleAByStateCandidate' })

export type ScheduleAByStateCandidate = Schema.Schema.Type<typeof ScheduleAByStateCandidateSchema>

export const ScheduleAByStateCandidatePageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(ScheduleAByStateCandidateSchema)),
}).annotate({ identifier: 'ScheduleAByStateCandidatePage' })

export type ScheduleAByStateCandidatePage = Schema.Schema.Type<
  typeof ScheduleAByStateCandidatePageSchema
>

export const ScheduleAByStatePageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(ScheduleAByStateSchema)),
}).annotate({ identifier: 'ScheduleAByStatePage' })

export type ScheduleAByStatePage = Schema.Schema.Type<typeof ScheduleAByStatePageSchema>

export const ScheduleAByStateRecipientTotalsSchema = Schema.Struct({
  committee_type: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    }),
  ),
  committee_type_full: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    }),
  ),
  count: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: 'Number of records making up the total.',
    }),
  ),
  cycle: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
    }),
  ),
  state: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'US state or territory' }),
  ),
  state_full: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'US state or territory' }),
  ),
  total: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'The calculated total.' }),
  ),
}).annotate({ identifier: 'ScheduleAByStateRecipientTotals' })

export type ScheduleAByStateRecipientTotals = Schema.Schema.Type<
  typeof ScheduleAByStateRecipientTotalsSchema
>

export const ScheduleAByStateRecipientTotalsPageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(ScheduleAByStateRecipientTotalsSchema)),
}).annotate({ identifier: 'ScheduleAByStateRecipientTotalsPage' })

export type ScheduleAByStateRecipientTotalsPage = Schema.Schema.Type<
  typeof ScheduleAByStateRecipientTotalsPageSchema
>

export const ScheduleAByZipSchema = Schema.Struct({
  committee_id: Schema.String.annotate({
    description:
      "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  }),
  count: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: '\nNumber of records making up the total.\n',
    }),
  ),
  cycle: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
  }),
  state: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'US state or territory' }),
  ),
  state_full: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'US state or territory' }),
  ),
  total: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Sum of transactions' }),
  ),
  zip: Schema.String,
}).annotate({ identifier: 'ScheduleAByZip' })

export type ScheduleAByZip = Schema.Schema.Type<typeof ScheduleAByZipSchema>

export const ScheduleAByZipPageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(ScheduleAByZipSchema)),
}).annotate({ identifier: 'ScheduleAByZipPage' })

export type ScheduleAByZipPage = Schema.Schema.Type<typeof ScheduleAByZipPageSchema>

export const ScheduleAEfileSchema = Schema.Struct({
  amendment_indicator: Schema.optionalKey(Schema.NullOr(Schema.String)),
  back_reference_schedule_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  back_reference_transaction_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  beginning_image_number: Schema.optionalKey(Schema.String),
  committee: Schema.optionalKey(CommitteeHistorySchema),
  committee_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    }),
  ),
  conduit_committee_city: Schema.optionalKey(Schema.NullOr(Schema.String)),
  conduit_committee_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  conduit_committee_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  conduit_committee_state: Schema.optionalKey(Schema.NullOr(Schema.String)),
  conduit_committee_street1: Schema.optionalKey(Schema.NullOr(Schema.String)),
  conduit_committee_street2: Schema.optionalKey(Schema.NullOr(Schema.String)),
  conduit_committee_zip: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  contribution_receipt_amount: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  contribution_receipt_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  contributor_aggregate_ytd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  contributor_city: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'City of contributor' }),
  ),
  contributor_employer: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Employer of contributor, filers need to make an effort to gather this information',
    }),
  ),
  contributor_first_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  contributor_last_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  contributor_middle_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  contributor_name: Schema.optionalKey(Schema.String),
  contributor_occupation: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Occupation of contributor, filers need to make an effort to gather this information',
    }),
  ),
  contributor_prefix: Schema.optionalKey(Schema.NullOr(Schema.String)),
  contributor_state: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'State of contributor' }),
  ),
  contributor_suffix: Schema.optionalKey(Schema.NullOr(Schema.String)),
  contributor_zip: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Zip code of contributor' }),
  ),
  csv_url: Schema.optionalKey(Schema.String),
  cycle: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  entity_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  fec_election_type_desc: Schema.optionalKey(Schema.String),
  fec_url: Schema.optionalKey(Schema.String),
  file_number: Schema.Number.check(Schema.isInt32()),
  filing: Schema.optionalKey(EFilingsSchema),
  image_number: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        '\nAn unique identifier for each page where the electronic or paper filing is reported.\n',
    }),
  ),
  line_number: Schema.optionalKey(Schema.NullOr(Schema.String)),
  load_timestamp: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  memo_code: Schema.optionalKey(Schema.NullOr(Schema.String)),
  memo_text: Schema.optionalKey(Schema.NullOr(Schema.String)),
  pdf_url: Schema.optionalKey(Schema.String),
  pgo: Schema.optionalKey(Schema.NullOr(Schema.String)),
  related_line_number: Schema.Number.check(Schema.isInt32()),
  report_type: Schema.optionalKey(Schema.String),
  transaction_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'ScheduleAEfile' })

export type ScheduleAEfile = Schema.Schema.Type<typeof ScheduleAEfileSchema>

export const ScheduleAEfilePageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(ScheduleAEfileSchema)),
}).annotate({ identifier: 'ScheduleAEfilePage' })

export type ScheduleAEfilePage = Schema.Schema.Type<typeof ScheduleAEfilePageSchema>

export const ScheduleAPageSchema = Schema.Struct({
  pagination: Schema.optionalKey(SeekInfoSchema),
  results: Schema.optionalKey(Schema.Array(ScheduleASchema)),
}).annotate({ identifier: 'ScheduleAPage' })

export type ScheduleAPage = Schema.Schema.Type<typeof ScheduleAPageSchema>

export const ScheduleBSchema = Schema.Struct({
  amendment_indicator: Schema.optionalKey(Schema.NullOr(Schema.String)),
  amendment_indicator_desc: Schema.optionalKey(Schema.NullOr(Schema.String)),
  back_reference_schedule_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  back_reference_transaction_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  beneficiary_committee_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_first_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
    }),
  ),
  candidate_last_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_middle_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Name of candidate running for office' }),
  ),
  candidate_office: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_office_description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_office_district: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_office_state: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_office_state_full: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_prefix: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_suffix: Schema.optionalKey(Schema.NullOr(Schema.String)),
  category_code: Schema.optionalKey(Schema.NullOr(Schema.String)),
  category_code_full: Schema.optionalKey(Schema.NullOr(Schema.String)),
  comm_dt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  committee: Schema.optionalKey(CommitteeHistorySchema),
  committee_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    }),
  ),
  conduit_committee_city: Schema.optionalKey(Schema.NullOr(Schema.String)),
  conduit_committee_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  conduit_committee_state: Schema.optionalKey(Schema.NullOr(Schema.String)),
  conduit_committee_street1: Schema.optionalKey(Schema.NullOr(Schema.String)),
  conduit_committee_street2: Schema.optionalKey(Schema.NullOr(Schema.String)),
  conduit_committee_zip: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  disbursement_amount: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  disbursement_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  disbursement_description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  disbursement_purpose_category: Schema.optionalKey(Schema.NullOr(Schema.String)),
  disbursement_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  disbursement_type_description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  election_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  election_type_full: Schema.optionalKey(Schema.NullOr(Schema.String)),
  entity_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  entity_type_desc: Schema.optionalKey(Schema.NullOr(Schema.String)),
  fec_election_type_desc: Schema.optionalKey(Schema.NullOr(Schema.String)),
  fec_election_year: Schema.optionalKey(Schema.NullOr(Schema.String)),
  file_number: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  filing_form: Schema.optionalKey(Schema.NullOr(Schema.String)),
  image_number: Schema.optionalKey(Schema.String),
  line_number: Schema.optionalKey(Schema.NullOr(Schema.String)),
  line_number_label: Schema.optionalKey(Schema.NullOr(Schema.String)),
  link_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  load_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  memo_code: Schema.optionalKey(Schema.NullOr(Schema.String)),
  memo_code_full: Schema.optionalKey(Schema.NullOr(Schema.String)),
  memo_text: Schema.optionalKey(Schema.NullOr(Schema.String)),
  memoed_subtotal: Schema.optionalKey(Schema.Boolean),
  national_committee_nonfederal_account: Schema.optionalKey(Schema.NullOr(Schema.String)),
  original_sub_id: Schema.optionalKey(Schema.String),
  payee_employer: Schema.optionalKey(Schema.NullOr(Schema.String)),
  payee_first_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  payee_last_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  payee_middle_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  payee_occupation: Schema.optionalKey(Schema.NullOr(Schema.String)),
  payee_prefix: Schema.optionalKey(Schema.NullOr(Schema.String)),
  payee_suffix: Schema.optionalKey(Schema.NullOr(Schema.String)),
  pdf_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  recipient_city: Schema.optionalKey(Schema.NullOr(Schema.String)),
  recipient_committee: Schema.optionalKey(CommitteeHistorySchema),
  recipient_committee_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  recipient_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  recipient_state: Schema.optionalKey(Schema.NullOr(Schema.String)),
  recipient_zip: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ref_disp_excess_flg: Schema.optionalKey(Schema.NullOr(Schema.String)),
  report_type: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
    }),
  ),
  report_year: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
    }),
  ),
  schedule_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  schedule_type_full: Schema.optionalKey(Schema.NullOr(Schema.String)),
  semi_annual_bundled_refund: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  spender_committee_designation: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1, {
          expected: 'a string of at most 1 character',
        }),
      ),
    ),
  ),
  spender_committee_org_type: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1, {
          expected: 'a string of at most 1 character',
        }),
      ),
    ),
  ),
  spender_committee_type: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1, {
          expected: 'a string of at most 1 character',
        }),
      ),
    ),
  ),
  sub_id: Schema.optionalKey(Schema.String),
  transaction_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  two_year_transaction_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        '\nThis is a two-year period that is derived from the year a transaction took place in the\nItemized Schedule A and Schedule B tables. In cases where we have the date of the transaction\n(contribution_receipt_date in schedules/schedule_a, disbursement_date in schedules/schedule_b)\nthe two_year_transaction_period is named after the ending, even-numbered year. If we do not\nhave the date  of the transaction, we fall back to using the report year (report_year in both\ntables) instead,  making the same cycle adjustment as necessary. If no transaction year is\nspecified, the results default to the most current cycle.\n',
    }),
  ),
  unused_recipient_committee_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'ScheduleB' })

export type ScheduleB = Schema.Schema.Type<typeof ScheduleBSchema>

export const ScheduleBByPurposeSchema = Schema.Struct({
  committee_id: Schema.String.annotate({
    description:
      "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  }),
  count: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: '\nNumber of records making up the total.\n',
    }),
  ),
  cycle: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
  }),
  memo_count: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: '\nNumber of records making up the total.\n',
    }),
  ),
  memo_total: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: '\nSchedule B disbursements aggregated by memoed items only\n',
    }),
  ),
  purpose: Schema.String.annotate({ description: 'Purpose of the expenditure' }),
  total: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: '\nSchedule B disbursements aggregated by non-memoed items only\n',
    }),
  ),
}).annotate({ identifier: 'ScheduleBByPurpose' })

export type ScheduleBByPurpose = Schema.Schema.Type<typeof ScheduleBByPurposeSchema>

export const ScheduleBByPurposePageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(ScheduleBByPurposeSchema)),
}).annotate({ identifier: 'ScheduleBByPurposePage' })

export type ScheduleBByPurposePage = Schema.Schema.Type<typeof ScheduleBByPurposePageSchema>

export const ScheduleBByRecipientSchema = Schema.Struct({
  committee_id: Schema.String.annotate({
    description:
      "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  }),
  committee_total_disbursements: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Disbursements' }),
  ),
  count: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: '\nNumber of records making up the total.\n',
    }),
  ),
  cycle: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
  }),
  memo_count: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: '\nNumber of records making up the total.\n',
    }),
  ),
  memo_total: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: '\nSchedule B disbursements aggregated by memoed items only\n',
    }),
  ),
  recipient_disbursement_percent: Schema.optionalKey(Schema.Number),
  recipient_name: Schema.String.annotate({
    description: 'Name of the entity receiving the disbursement',
  }),
  total: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: '\nSchedule B disbursements aggregated by non-memoed items only\n',
    }),
  ),
}).annotate({ identifier: 'ScheduleBByRecipient' })

export type ScheduleBByRecipient = Schema.Schema.Type<typeof ScheduleBByRecipientSchema>

export const ScheduleBByRecipientIDSchema = Schema.Struct({
  committee_id: Schema.String.annotate({
    description:
      "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  }),
  committee_name: Schema.optionalKey(Schema.String),
  count: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: '\nNumber of records making up the total.\n',
    }),
  ),
  cycle: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
  }),
  memo_count: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: '\nNumber of records making up the total.\n',
    }),
  ),
  memo_total: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: '\nSchedule B disbursements aggregated by memoed items only\n',
    }),
  ),
  recipient_id: Schema.String.annotate({
    description:
      'The FEC identifier should be represented here if the entity receiving the disbursement is registered with the FEC.',
  }),
  recipient_name: Schema.optionalKey(Schema.String),
  total: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: '\nSchedule B disbursements aggregated by non-memoed items only\n',
    }),
  ),
}).annotate({ identifier: 'ScheduleBByRecipientID' })

export type ScheduleBByRecipientID = Schema.Schema.Type<typeof ScheduleBByRecipientIDSchema>

export const ScheduleBByRecipientIDPageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(ScheduleBByRecipientIDSchema)),
}).annotate({ identifier: 'ScheduleBByRecipientIDPage' })

export type ScheduleBByRecipientIDPage = Schema.Schema.Type<typeof ScheduleBByRecipientIDPageSchema>

export const ScheduleBByRecipientPageSchema = Schema.Struct({
  pagination: Schema.optionalKey(SeekInfoSchema),
  results: Schema.optionalKey(Schema.Array(ScheduleBByRecipientSchema)),
}).annotate({ identifier: 'ScheduleBByRecipientPage' })

export type ScheduleBByRecipientPage = Schema.Schema.Type<typeof ScheduleBByRecipientPageSchema>

export const ScheduleBEfileSchema = Schema.Struct({
  amendment_indicator: Schema.optionalKey(Schema.NullOr(Schema.String)),
  back_reference_schedule_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  back_reference_transaction_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  beginning_image_number: Schema.optionalKey(Schema.String),
  beneficiary_committee_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_office: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_office_district: Schema.optionalKey(Schema.NullOr(Schema.String)),
  committee: Schema.optionalKey(CommitteeHistorySchema),
  committee_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    }),
  ),
  csv_url: Schema.optionalKey(Schema.String),
  disbursement_amount: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  disbursement_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  disbursement_description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  disbursement_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  entity_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  fec_url: Schema.optionalKey(Schema.String),
  file_number: Schema.Number.check(Schema.isInt32()),
  filing: Schema.optionalKey(EFilingsSchema),
  image_number: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        '\nAn unique identifier for each page where the electronic or paper filing is reported.\n',
    }),
  ),
  is_notice: Schema.optionalKey(Schema.Boolean),
  line_number: Schema.optionalKey(Schema.NullOr(Schema.String)),
  load_timestamp: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  memo_code: Schema.optionalKey(Schema.NullOr(Schema.String)),
  memo_text: Schema.optionalKey(Schema.NullOr(Schema.String)),
  payee_name: Schema.optionalKey(Schema.String),
  pdf_url: Schema.optionalKey(Schema.String),
  recipient_city: Schema.optionalKey(Schema.NullOr(Schema.String)),
  recipient_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  recipient_prefix: Schema.optionalKey(Schema.NullOr(Schema.String)),
  recipient_state: Schema.optionalKey(Schema.NullOr(Schema.String)),
  recipient_suffix: Schema.optionalKey(Schema.NullOr(Schema.String)),
  recipient_zip: Schema.optionalKey(Schema.NullOr(Schema.String)),
  related_line_number: Schema.Number.check(Schema.isInt32()),
  report_type: Schema.optionalKey(Schema.String),
  semi_annual_bundled_refund: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())),
  ),
  transaction_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'ScheduleBEfile' })

export type ScheduleBEfile = Schema.Schema.Type<typeof ScheduleBEfileSchema>

export const ScheduleBEfilePageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(ScheduleBEfileSchema)),
}).annotate({ identifier: 'ScheduleBEfilePage' })

export type ScheduleBEfilePage = Schema.Schema.Type<typeof ScheduleBEfilePageSchema>

export const ScheduleBPageSchema = Schema.Struct({
  pagination: Schema.optionalKey(SeekInfoSchema),
  results: Schema.optionalKey(Schema.Array(ScheduleBSchema)),
}).annotate({ identifier: 'ScheduleBPage' })

export type ScheduleBPage = Schema.Schema.Type<typeof ScheduleBPageSchema>

export const ScheduleESchema = Schema.Struct({
  action_code: Schema.optionalKey(Schema.NullOr(Schema.String)),
  action_code_full: Schema.optionalKey(Schema.NullOr(Schema.String)),
  amendment_indicator: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Amendent types:\n    -N   new\n    -A   amendment\n    -T   terminated\n    -C   consolidated\n    -M   multi-candidate\n    -S   secondary\n\nNULL might be new or amendment. If amendment indicator is null and the filings is the first or first in a chain treat it as if it was a new. If it is not the first or first in a chain then treat the filing as an amendment.\n',
    }),
  ),
  amendment_number: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: '\nNumber of times the report has been amended.\n',
    }),
  ),
  back_reference_schedule_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  back_reference_transaction_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_first_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_last_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_middle_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Name of candidate running for office' }),
  ),
  candidate_office: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Federal office candidate runs for: H, S or P',
    }),
  ),
  candidate_office_district: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
    }),
  ),
  candidate_office_state: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'US state or territory' }),
  ),
  candidate_party: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    }),
  ),
  candidate_prefix: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_suffix: Schema.optionalKey(Schema.NullOr(Schema.String)),
  category_code: Schema.optionalKey(Schema.NullOr(Schema.String)),
  category_code_full: Schema.optionalKey(Schema.NullOr(Schema.String)),
  committee: Schema.optionalKey(CommitteeHistorySchema),
  committee_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    }),
  ),
  conduit_committee_city: Schema.optionalKey(Schema.NullOr(Schema.String)),
  conduit_committee_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  conduit_committee_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  conduit_committee_state: Schema.optionalKey(Schema.NullOr(Schema.String)),
  conduit_committee_street1: Schema.optionalKey(Schema.NullOr(Schema.String)),
  conduit_committee_street2: Schema.optionalKey(Schema.NullOr(Schema.String)),
  conduit_committee_zip: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  dissemination_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  election_type: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Election type \nConvention, Primary,\nGeneral, Special,\nRunoff etc.\n',
    }),
  ),
  election_type_full: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Election type \nConvention, Primary,\nGeneral, Special,\nRunoff etc.\n',
    }),
  ),
  expenditure_amount: Schema.optionalKey(Schema.Number),
  expenditure_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  expenditure_description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  file_number: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  filer_first_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  filer_last_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  filer_middle_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  filer_prefix: Schema.optionalKey(Schema.NullOr(Schema.String)),
  filer_suffix: Schema.optionalKey(Schema.NullOr(Schema.String)),
  filing_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  filing_form: Schema.optionalKey(Schema.NullOr(Schema.String)),
  image_number: Schema.optionalKey(Schema.String),
  independent_sign_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  independent_sign_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  is_notice: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  line_number: Schema.optionalKey(Schema.NullOr(Schema.String)),
  link_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  memo_code: Schema.optionalKey(Schema.NullOr(Schema.String)),
  memo_code_full: Schema.optionalKey(Schema.NullOr(Schema.String)),
  memo_text: Schema.optionalKey(Schema.NullOr(Schema.String)),
  memoed_subtotal: Schema.optionalKey(Schema.Boolean),
  most_recent: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: '\nReport is either new or is the most-recently filed amendment\n',
    }),
  ),
  notary_commission_expiration_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  notary_sign_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  notary_sign_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  office_total_ytd: Schema.optionalKey(Schema.Number),
  original_sub_id: Schema.optionalKey(Schema.String),
  payee_city: Schema.optionalKey(Schema.NullOr(Schema.String)),
  payee_first_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  payee_last_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  payee_middle_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  payee_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  payee_prefix: Schema.optionalKey(Schema.NullOr(Schema.String)),
  payee_state: Schema.optionalKey(Schema.NullOr(Schema.String)),
  payee_street_1: Schema.optionalKey(Schema.NullOr(Schema.String)),
  payee_street_2: Schema.optionalKey(Schema.NullOr(Schema.String)),
  payee_suffix: Schema.optionalKey(Schema.NullOr(Schema.String)),
  payee_zip: Schema.optionalKey(Schema.NullOr(Schema.String)),
  pdf_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  previous_file_number: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  report_type: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
    }),
  ),
  report_year: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
    }),
  ),
  schedule_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  schedule_type_full: Schema.optionalKey(Schema.NullOr(Schema.String)),
  sub_id: Schema.optionalKey(Schema.String),
  support_oppose_indicator: Schema.optionalKey(Schema.NullOr(Schema.String)),
  transaction_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'ScheduleE' })

export type ScheduleE = Schema.Schema.Type<typeof ScheduleESchema>

export const ScheduleEByCandidateSchema = Schema.Struct({
  candidate_id: Schema.optionalKey(Schema.String),
  candidate_name: Schema.optionalKey(Schema.String),
  committee_id: Schema.optionalKey(Schema.String),
  committee_name: Schema.optionalKey(Schema.String),
  count: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: '\nNumber of records making up the total.\n',
    }),
  ),
  cycle: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
  }),
  support_oppose_indicator: Schema.String.annotate({
    description:
      'Explains if the money was spent in order to support or oppose a candidate or candidates. (Coded S or O for support or oppose.) This indicator applies to independent expenditures and communication costs.',
  }),
  total: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Sum of transactions' }),
  ),
}).annotate({ identifier: 'ScheduleEByCandidate' })

export type ScheduleEByCandidate = Schema.Schema.Type<typeof ScheduleEByCandidateSchema>

export const ScheduleEByCandidatePageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(ScheduleEByCandidateSchema)),
}).annotate({ identifier: 'ScheduleEByCandidatePage' })

export type ScheduleEByCandidatePage = Schema.Schema.Type<typeof ScheduleEByCandidatePageSchema>

export const ScheduleEEfileSchema = Schema.Struct({
  amendment_indicator: Schema.optionalKey(Schema.NullOr(Schema.String)),
  back_reference_schedule_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  back_reference_transaction_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  beginning_image_number: Schema.optionalKey(Schema.String),
  candidate_first_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_middle_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Name of candidate running for office' }),
  ),
  candidate_office: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Federal office candidate runs for: H, S or P',
    }),
  ),
  candidate_office_district: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
    }),
  ),
  candidate_office_state: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'US state or territory' }),
  ),
  candidate_party: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    }),
  ),
  candidate_prefix: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_suffix: Schema.optionalKey(Schema.NullOr(Schema.String)),
  category_code: Schema.optionalKey(Schema.NullOr(Schema.String)),
  committee: Schema.optionalKey(CommitteeHistorySchema),
  committee_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    }),
  ),
  csv_url: Schema.optionalKey(Schema.String),
  dissemination_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description:
        '\nDate when a PAC distrubutes or disseminates an independent expenditure\nand pays for it in the same reporting period\n',
    }),
  ),
  entity_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  expenditure_amount: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  expenditure_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  expenditure_description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  fec_url: Schema.optionalKey(Schema.String),
  file_number: Schema.Number.check(Schema.isInt32()),
  filer_first_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  filer_last_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  filer_middle_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  filer_prefix: Schema.optionalKey(Schema.NullOr(Schema.String)),
  filer_suffix: Schema.optionalKey(Schema.NullOr(Schema.String)),
  filing: Schema.optionalKey(EFilingsSchema),
  filing_form: Schema.optionalKey(Schema.NullOr(Schema.String)),
  image_number: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        '\nAn unique identifier for each page where the electronic or paper filing is reported.\n',
    }),
  ),
  is_notice: Schema.optionalKey(Schema.Boolean),
  line_number: Schema.optionalKey(Schema.NullOr(Schema.String)),
  load_timestamp: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  memo_code: Schema.optionalKey(Schema.NullOr(Schema.String)),
  memo_text: Schema.optionalKey(Schema.NullOr(Schema.String)),
  most_recent: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: '\nReport is either new or is the most-recently filed amendment\n',
    }),
  ),
  notary_sign_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  office_total_ytd: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
  ),
  payee_city: Schema.optionalKey(Schema.NullOr(Schema.String)),
  payee_first_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  payee_last_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  payee_middle_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  payee_name: Schema.optionalKey(Schema.String),
  payee_prefix: Schema.optionalKey(Schema.NullOr(Schema.String)),
  payee_state: Schema.optionalKey(Schema.NullOr(Schema.String)),
  payee_street_1: Schema.optionalKey(Schema.NullOr(Schema.String)),
  payee_street_2: Schema.optionalKey(Schema.NullOr(Schema.String)),
  payee_suffix: Schema.optionalKey(Schema.NullOr(Schema.String)),
  payee_zip: Schema.optionalKey(Schema.NullOr(Schema.String)),
  pdf_url: Schema.optionalKey(Schema.String),
  related_line_number: Schema.Number.check(Schema.isInt32()),
  report_type: Schema.optionalKey(Schema.String),
  support_oppose_indicator: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Explains if the money was spent in order to support or oppose a candidate or candidates. (Coded S or O for support or oppose.) This indicator applies to independent expenditures and communication costs.',
    }),
  ),
  transaction_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'ScheduleEEfile' })

export type ScheduleEEfile = Schema.Schema.Type<typeof ScheduleEEfileSchema>

export const ScheduleEEfilePageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(ScheduleEEfileSchema)),
}).annotate({ identifier: 'ScheduleEEfilePage' })

export type ScheduleEEfilePage = Schema.Schema.Type<typeof ScheduleEEfilePageSchema>

export const ScheduleEPageSchema = Schema.Struct({
  pagination: Schema.optionalKey(SeekInfoSchema),
  results: Schema.optionalKey(Schema.Array(ScheduleESchema)),
}).annotate({ identifier: 'ScheduleEPage' })

export type ScheduleEPage = Schema.Schema.Type<typeof ScheduleEPageSchema>

export const ScheduleH4Schema = Schema.Struct({
  additional_description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  administrative_activity_inidcator: Schema.optionalKey(Schema.NullOr(Schema.String)),
  administrative_voter_drive_activity_indicator: Schema.optionalKey(Schema.NullOr(Schema.String)),
  amendment_indicator: Schema.optionalKey(Schema.NullOr(Schema.String)),
  amendment_indicator_desc: Schema.optionalKey(Schema.NullOr(Schema.String)),
  back_reference_schedule_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  back_reference_transaction_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_first_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
    }),
  ),
  candidate_last_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Name of candidate running for office' }),
  ),
  candidate_office: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_office_description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_office_district: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_office_state: Schema.optionalKey(Schema.NullOr(Schema.String)),
  candidate_office_state_full: Schema.optionalKey(Schema.NullOr(Schema.String)),
  category_code: Schema.optionalKey(Schema.NullOr(Schema.String)),
  category_code_full: Schema.optionalKey(Schema.NullOr(Schema.String)),
  committee: Schema.optionalKey(CommitteeHistorySchema),
  committee_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  conduit_committee_city: Schema.optionalKey(Schema.NullOr(Schema.String)),
  conduit_committee_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  conduit_committee_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  conduit_committee_state: Schema.optionalKey(Schema.NullOr(Schema.String)),
  conduit_committee_street1: Schema.optionalKey(Schema.NullOr(Schema.String)),
  conduit_committee_street2: Schema.optionalKey(Schema.NullOr(Schema.String)),
  conduit_committee_zip: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  cycle: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  direct_candidate_support_activity_indicator: Schema.optionalKey(Schema.NullOr(Schema.String)),
  disbursement_amount: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  disbursement_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  disbursement_type_full: Schema.optionalKey(Schema.NullOr(Schema.String)),
  entity_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  entity_type_desc: Schema.optionalKey(Schema.NullOr(Schema.String)),
  event_amount_year_to_date: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  event_purpose_category_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  event_purpose_category_type_full: Schema.optionalKey(Schema.NullOr(Schema.String)),
  event_purpose_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  event_purpose_description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  event_purpose_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  exempt_activity_indicator: Schema.optionalKey(Schema.NullOr(Schema.String)),
  federal_share: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  file_number: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  filer_committee_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  filing_form: Schema.optionalKey(Schema.NullOr(Schema.String)),
  fundraising_activity_indicator: Schema.optionalKey(Schema.NullOr(Schema.String)),
  general_voter_drive_activity_indicator: Schema.optionalKey(Schema.NullOr(Schema.String)),
  image_number: Schema.optionalKey(Schema.String),
  line_number: Schema.optionalKey(Schema.NullOr(Schema.String)),
  link_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  load_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  memo_code: Schema.optionalKey(Schema.NullOr(Schema.String)),
  memo_code_description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  memo_text: Schema.optionalKey(Schema.NullOr(Schema.String)),
  nonfederal_share: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  original_sub_id: Schema.optionalKey(Schema.String),
  payee_city: Schema.optionalKey(Schema.NullOr(Schema.String)),
  payee_first_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  payee_last_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  payee_middle_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  payee_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  payee_prefix: Schema.optionalKey(Schema.NullOr(Schema.String)),
  payee_state: Schema.optionalKey(Schema.NullOr(Schema.String)),
  payee_suffix: Schema.optionalKey(Schema.NullOr(Schema.String)),
  payee_zip: Schema.optionalKey(Schema.NullOr(Schema.String)),
  published_committee_reference_parity_check: Schema.optionalKey(Schema.NullOr(Schema.String)),
  report_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  report_year: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  schedule_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  schedule_type_full: Schema.optionalKey(Schema.NullOr(Schema.String)),
  sub_id: Schema.optionalKey(Schema.String),
  transaction_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'ScheduleH4' })

export type ScheduleH4 = Schema.Schema.Type<typeof ScheduleH4Schema>

export const ScheduleH4PageSchema = Schema.Struct({
  pagination: Schema.optionalKey(SeekInfoSchema),
  results: Schema.optionalKey(Schema.Array(ScheduleH4Schema)),
}).annotate({ identifier: 'ScheduleH4Page' })

export type ScheduleH4Page = Schema.Schema.Type<typeof ScheduleH4PageSchema>

export const StateElectionOfficeInfoSchema = Schema.Struct({
  address_line1: Schema.optionalKey(Schema.NullOr(Schema.String)),
  address_line2: Schema.optionalKey(Schema.NullOr(Schema.String)),
  city: Schema.optionalKey(Schema.NullOr(Schema.String)),
  email: Schema.optionalKey(Schema.NullOr(Schema.String)),
  fax_number: Schema.optionalKey(Schema.NullOr(Schema.String)),
  mailing_address1: Schema.optionalKey(Schema.NullOr(Schema.String)),
  mailing_address2: Schema.optionalKey(Schema.NullOr(Schema.String)),
  mailing_city: Schema.optionalKey(Schema.NullOr(Schema.String)),
  mailing_state: Schema.optionalKey(Schema.NullOr(Schema.String)),
  mailing_zipcode: Schema.optionalKey(Schema.NullOr(Schema.String)),
  office_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  office_type: Schema.String,
  primary_phone_number: Schema.optionalKey(Schema.NullOr(Schema.String)),
  secondary_phone_number: Schema.optionalKey(Schema.NullOr(Schema.String)),
  state: Schema.String,
  state_full_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  website_url1: Schema.optionalKey(Schema.NullOr(Schema.String)),
  website_url2: Schema.optionalKey(Schema.NullOr(Schema.String)),
  zip_code: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'StateElectionOfficeInfo' })

export type StateElectionOfficeInfo = Schema.Schema.Type<typeof StateElectionOfficeInfoSchema>

export const StateElectionOfficeInfoPageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(StateElectionOfficeInfoSchema)),
}).annotate({ identifier: 'StateElectionOfficeInfoPage' })

export type StateElectionOfficeInfoPage = Schema.Schema.Type<
  typeof StateElectionOfficeInfoPageSchema
>

export const TotalByOfficeSchema = Schema.Struct({
  election_year: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  office: Schema.optionalKey(Schema.String),
  total_disbursements: Schema.optionalKey(Schema.Number),
  total_individual_itemized_contributions: Schema.optionalKey(Schema.Number),
  total_other_political_committee_contributions: Schema.optionalKey(Schema.Number),
  total_receipts: Schema.optionalKey(Schema.Number),
  total_transfers_from_other_authorized_committee: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'TotalByOffice' })

export type TotalByOffice = Schema.Schema.Type<typeof TotalByOfficeSchema>

export const TotalByOfficeByPartySchema = Schema.Struct({
  election_year: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  office: Schema.optionalKey(Schema.String),
  party: Schema.optionalKey(Schema.String),
  total_disbursements: Schema.optionalKey(Schema.Number),
  total_receipts: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'TotalByOfficeByParty' })

export type TotalByOfficeByParty = Schema.Schema.Type<typeof TotalByOfficeByPartySchema>

export const TotalByOfficeByPartyPageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(TotalByOfficeByPartySchema)),
}).annotate({ identifier: 'TotalByOfficeByPartyPage' })

export type TotalByOfficeByPartyPage = Schema.Schema.Type<typeof TotalByOfficeByPartyPageSchema>

export const TotalByOfficePageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(TotalByOfficeSchema)),
}).annotate({ identifier: 'TotalByOfficePage' })

export type TotalByOfficePage = Schema.Schema.Type<typeof TotalByOfficePageSchema>

export const TotalsCommitteeSchema = Schema.Struct({
  affiliated_committee_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({ description: '\nAffiliated committee or connected organization\n' }),
  ),
  candidate_ids: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description:
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
    }),
  ),
  cash_on_hand_end_period: Schema.optionalKey(Schema.Number),
  city: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({ description: '\nCity of committee as reported on the Form 1\n' }),
  ),
  committee_id: Schema.String.annotate({
    description:
      "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  }),
  committee_type: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1, {
          expected: 'a string of at most 1 character',
        }),
      ),
    ).annotate({
      description:
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    }),
  ),
  committee_type_full: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({
      description:
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    }),
  ),
  cycle: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
  }),
  cycles: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))).annotate({
      description:
        '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
    }),
  ),
  cycles_has_activity: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))).annotate({
      description:
        '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1), and the committee has filling activity during the cycle\n',
    }),
  ),
  cycles_has_financial: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))).annotate({
      description:
        "\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s), and the committee files the financial reports\n('F3', 'F3X', 'F3P', 'F3L', 'F4', 'F5', 'F7', 'F13') during this cycle.\n",
    }),
  ),
  debts_owed_by_committee: Schema.optionalKey(Schema.Number),
  designation: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1, {
          expected: 'a string of at most 1 character',
        }),
      ),
    ).annotate({
      description:
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
    }),
  ),
  designation_full: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 25, {
          expected: 'a string of at most 25 characters',
        }),
      ),
    ).annotate({
      description:
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
    }),
  ),
  disbursements: Schema.optionalKey(Schema.Number),
  filing_frequency: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1, {
          expected: 'a string of at most 1 character',
        }),
      ),
    ).annotate({
      description:
        'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
    }),
  ),
  first_f1_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: "The day the FEC received the committee's first Form 1" }),
  ),
  first_file_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description:
        "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
    }),
  ),
  independent_expenditures: Schema.optionalKey(Schema.Number),
  is_active: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: '\nTrue indicates that a committee is active.\n',
    }),
  ),
  jfc_committee: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        joint_committee_id: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
          }),
        ),
        joint_committee_name: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ).annotate({
            description:
              'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
          }),
        ),
      }),
    ),
  ),
  last_cycle_has_activity: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: '\nThe latest two year election cycle that the committee has filings\n',
    }),
  ),
  last_cycle_has_financial: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        "\nThe latest two year election cycle that the committee files the financial reports\n('F3', 'F3X', 'F3P', 'F3L', 'F4', 'F5', 'F7', 'F13').\n",
    }),
  ),
  last_f1_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: "The day the FEC received the committee's most recent Form 1" }),
  ),
  last_file_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: "The day the FEC received the committee's most recent filing" }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({
      description:
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
    }),
  ),
  organization_type: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1, {
          expected: 'a string of at most 1 character',
        }),
      ),
    ).annotate({
      description:
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    }),
  ),
  organization_type_full: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({
      description:
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    }),
  ),
  party: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 3, {
          expected: 'a string of at most 3 characters',
        }),
      ),
    ).annotate({
      description:
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    }),
  ),
  party_full: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({
      description:
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    }),
  ),
  receipts: Schema.optionalKey(Schema.Number),
  state: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 2, {
          expected: 'a string of at most 2 characters',
        }),
      ),
    ).annotate({ description: "\nState of the committee's address as filed on the Form 1\n" }),
  ),
  state_full: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({ description: '\nState of committee as reported on the Form 1\n' }),
  ),
  street_1: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({ description: '\nStreet address of committee as reported on the Form 1\n' }),
  ),
  street_2: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({
      description: '\nSecond line of street address of committee as reported on the Form 1\n',
    }),
  ),
  treasurer_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({
      description:
        "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
    }),
  ),
  zip: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 9, {
          expected: 'a string of at most 9 characters',
        }),
      ),
    ).annotate({ description: '\nZip code of committee as reported on the Form 1\n' }),
  ),
}).annotate({ identifier: 'TotalsCommittee' })

export type TotalsCommittee = Schema.Schema.Type<typeof TotalsCommitteeSchema>

export const TotalsCommitteePageSchema = Schema.Struct({
  pagination: Schema.optionalKey(OffsetInfoSchema),
  results: Schema.optionalKey(Schema.Array(TotalsCommitteeSchema)),
}).annotate({ identifier: 'TotalsCommitteePage' })

export type TotalsCommitteePage = Schema.Schema.Type<typeof TotalsCommitteePageSchema>

export const ApiKeyHeaderAuthSecurityScheme = { in: 'header', name: 'X-Api-Key', type: 'apiKey' }
export const ApiKeyQueryAuthSecurityScheme = { in: 'query', name: 'api_key', type: 'apiKey' }
export const ApiKeySecurityScheme = { in: 'query', name: 'api_key', type: 'apiKey' }
