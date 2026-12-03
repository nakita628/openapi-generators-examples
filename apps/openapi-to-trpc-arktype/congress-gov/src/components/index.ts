import { type } from 'arktype'

export const BillSchema = type({
  'congress?': 'number.integer',
  'latestAction?': type({
    'actionDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    'text?': 'string',
  }),
  'number?': 'string',
  'originChamber?': 'string',
  'originChamberCode?': 'string',
  'title?': 'string',
  'type?': 'string',
  'updateDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'updateDateIncludingText?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'url?': 'string.url',
})

export type BillSchema = typeof BillSchema.infer

export const LawsSchema = type({ 'number?': 'string', 'type?': 'string' })

export type LawsSchema = typeof LawsSchema.infer

export const LawSchema = type({
  'congress?': 'number.integer',
  'latestAction?': type({
    'actionDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    'text?': 'string',
  }),
  'laws?': type(LawsSchema).array(),
  'number?': 'string',
  'originChamber?': 'string',
  'originChamberCode?': 'string',
  'title?': 'string',
  'type?': 'string',
  'updateDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'updateDateIncludingText?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'url?': 'string.url',
})

export type LawSchema = typeof LawSchema.infer

export const CboCostSchema = type({
  'description?': 'string',
  'pubDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'title?': 'string',
  'url?': 'string.url',
})

export type CboCostSchema = typeof CboCostSchema.infer

export const CommitteeReportSchema = type({ 'citation?': 'string', 'url?': 'string.url' })

export type CommitteeReportSchema = typeof CommitteeReportSchema.infer

export const SponsorSchema = type({
  'bioguideId?': 'string',
  'firstName?': 'string',
  'lastName?': 'string',
  'fullName?': 'string',
  'isByRequest?': 'string',
  'middleName?': 'string',
  'party?': 'string',
  'state?': 'string',
  'url?': 'string.url',
})

export type SponsorSchema = typeof SponsorSchema.infer

export const LawNumberSchema = type({
  'actions?': type({ 'count?': 'number.integer', 'url?': 'string' }),
  'cboCostEstimates?': type(CboCostSchema).array(),
  'committeeReports?': type(CommitteeReportSchema).array(),
  'committees?': type({ 'count?': 'number.integer', 'url?': 'string' }),
  'congress?': 'number.integer',
  'constitutionalAuthorityStatementText?': 'string',
  'cosponsors?': type({ 'count?': 'number.integer', 'url?': 'string' }),
  'introducedDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'latestAction?': type({
    'actionDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    'text?': 'string',
  }),
  'laws?': type(LawsSchema).array(),
  'number?': 'string',
  'originChamber?': 'string',
  'originChamberCode?': 'string',
  'policyArea?': type({ 'name?': 'string' }),
  'sponsors?': type(SponsorSchema).array(),
  'subjects?': type({ 'count?': 'number.integer', 'url?': 'string' }),
  'summaries?': type({ 'count?': 'number.integer', 'url?': 'string.url' }),
  'textVersions?': type({ 'count?': 'number.integer', 'url?': 'string.url' }),
  'title?': 'string',
  'titles?': type({ 'count?': 'number.integer', 'url?': 'string' }),
  'type?': 'string',
  'updateDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updateDateIncludingText?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type LawNumberSchema = typeof LawNumberSchema.infer

export const BillDetailSchema = type({
  'actions?': type({ 'count?': 'number.integer', 'url?': 'string' }),
  'committees?': type({ 'count?': 'number.integer', 'url?': 'string' }),
  'congress?': 'number.integer',
  'introducedDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'latestAction?': type({
    'actionDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    'text?': 'string',
  }),
  'legislationUrl?': 'string.url',
  'number?': 'string',
  'originChamber?': 'string',
  'originChamberCode?': 'string',
  'policyArea?': type({ 'name?': 'string' }),
  'relatedBills?': 'string.url',
  'sponsors?': type(SponsorSchema).array(),
})

export type BillDetailSchema = typeof BillDetailSchema.infer

export const ActionsSchema = type({
  'actionCode?': 'string',
  'actionDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'sourceSystem?': type({ 'code?': 'number.integer', 'name?': 'string' }),
  'text?': 'string',
  'type?': 'string',
})

export type ActionsSchema = typeof ActionsSchema.infer

export const AmendmentsSchema = type({
  'congress?': 'number.integer',
  'description?': 'string',
  'latestAction?': type({
    'actionDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    'text?': 'string',
  }),
  'number?': 'string',
  'type?': 'string',
  'updateDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'url?': 'string.url',
})

export type AmendmentsSchema = typeof AmendmentsSchema.infer

export const ActivitySchema = type({
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'name?': 'string',
})

export type ActivitySchema = typeof ActivitySchema.infer

export const CommitteeSchema = type({
  'activities?': type(ActivitySchema).array(),
  'chamber?': 'string',
  'name?': 'string',
  'systemCode?': 'string',
  'type?': 'string',
  'url?': 'string.url',
})

export type CommitteeSchema = typeof CommitteeSchema.infer

export const CoSponsorSchema = type({
  'bioguidId?': 'string',
  'district?': 'number.integer',
  'firstName?': 'string',
  'fullName?': 'string',
  'isOriginalCosponsor?': 'boolean',
  'lastName?': 'string',
  'party?': 'string',
  'sponsorshipDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'state?': 'string',
  'url?': 'string.url',
})

export type CoSponsorSchema = typeof CoSponsorSchema.infer

export const RelationshipDetailsSchema = type({ 'identifiedBy?': 'string', 'type?': 'string' })

export type RelationshipDetailsSchema = typeof RelationshipDetailsSchema.infer

export const RelatedBillsSchema = type({
  'congress?': 'number.integer',
  'lastestAction?': type({
    'actionDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    'text?': 'string',
  }),
  'number?': 'number.integer',
  'relationshipDetails?': type(RelationshipDetailsSchema).array(),
})

export type RelatedBillsSchema = typeof RelatedBillsSchema.infer

export const LegislativeSubjectsSchema = type({
  'name?': 'string',
  'updateDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
})

export type LegislativeSubjectsSchema = typeof LegislativeSubjectsSchema.infer

export const PolicyAreaSchema = type({ 'name?': 'string' })

export type PolicyAreaSchema = typeof PolicyAreaSchema.infer

export const SubjectsSchema = type({
  'legislativeSubjects?': type(LegislativeSubjectsSchema).array(),
  'policyArea?': PolicyAreaSchema,
})

export type SubjectsSchema = typeof SubjectsSchema.infer

export const BillSummariesArraySchema = type({
  'actionDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'actionDesc?': 'string',
  'text?': 'string',
  'updateDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'versionCode?': 'string',
})

export type BillSummariesArraySchema = typeof BillSummariesArraySchema.infer

export const BillSummariesSchema = type(BillSummariesArraySchema).array()

export type BillSummariesSchema = typeof BillSummariesSchema.infer

export const FormatsSchema = type({ 'type?': 'string', 'url?': 'string.url' })

export type FormatsSchema = typeof FormatsSchema.infer

export const TextVersionsSchema = type({
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'formats?': type(FormatsSchema).array(),
  'type?': 'string',
})

export type TextVersionsSchema = typeof TextVersionsSchema.infer

export const TextSchema = type(TextVersionsSchema).array()

export type TextSchema = typeof TextSchema.infer

export const TitlesArraySchema = type({
  'title?': 'string',
  'updateDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'titleType?': 'string',
  'titleTypeCode?': 'number.integer',
  'billTextVersionCode?': 'string',
  'billTextVersionName?': 'string',
})

export type TitlesArraySchema = typeof TitlesArraySchema.infer

export const TitlesSchema = type(TitlesArraySchema).array()

export type TitlesSchema = typeof TitlesSchema.infer

export const AmendmentSchema = type({
  'congress?': 'number.integer',
  'description?': 'string',
  'latestAction?': type({
    'actionDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    'actionTime?': type(
      /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
    ),
    'text?': 'string',
  }),
  'number?': 'string',
  'purpose?': 'string',
  'type?': 'string',
  'updateDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'url?': 'string.url',
})

export type AmendmentSchema = typeof AmendmentSchema.infer

export const AmendedBillSchema = type({
  'congress?': 'number.integer',
  'number?': 'string',
  'originChamber?': 'string',
  'originChamberCode?': 'string',
  'title?': 'string',
  'type?': 'string',
  'updateDateIncludingText?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'url?': 'string.url',
})

export type AmendedBillSchema = typeof AmendedBillSchema.infer

export const TextVersionSchema = type({ 'count?': 'number.integer', 'url?': 'string.url' })

export type TextVersionSchema = typeof TextVersionSchema.infer

export const AmendmentNumberSchema = type({
  'actions?': type({ 'count?': 'number.integer', 'url?': 'string.url' }),
  'amendedBill?': AmendedBillSchema,
  'chamber?': 'string',
  'congress?': 'number.integer',
  'number?': 'string',
  'sponsors?': type(SponsorSchema).array(),
  'submittedDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'textVersions?': TextVersionSchema,
  'type?': 'string',
  'updateDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type AmendmentNumberSchema = typeof AmendmentNumberSchema.infer

export const RecordedVoteSchema = type({
  'chamber?': 'string',
  'congress?': 'number.integer',
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'rollNumber?': 'number.integer',
  'sessionNumber?': 'number.integer',
  'url?': 'string.url',
})

export type RecordedVoteSchema = typeof RecordedVoteSchema.infer

export const SourceSystemSchema = type({ 'code?': 'number.integer', 'name?': 'string' })

export type SourceSystemSchema = typeof SourceSystemSchema.infer

export const AmendmentActionsSchema = type({
  'actionDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'recordedVotes?': type(RecordedVoteSchema).array(),
  'sourceSystem?': SourceSystemSchema,
  'text?': 'string',
  'type?': 'string',
})

export type AmendmentActionsSchema = typeof AmendmentActionsSchema.infer

export const AmendmentActions2Schema = type(AmendmentActionsSchema).array()

export type AmendmentActions2Schema = typeof AmendmentActions2Schema.infer

export const AmendmentCosponsorsSchema = type(CoSponsorSchema).array()

export type AmendmentCosponsorsSchema = typeof AmendmentCosponsorsSchema.infer

export const AmendmentAmendmentsSchema = type(AmendmentSchema).array()

export type AmendmentAmendmentsSchema = typeof AmendmentAmendmentsSchema.infer

export const AmendmentTextSchema = type(TextVersionsSchema).array()

export type AmendmentTextSchema = typeof AmendmentTextSchema.infer

export const SummaryBillSchema = type({
  'congress?': 'number.integer',
  'number?': 'string',
  'originChamber?': 'string',
  'originChamberCode?': 'string',
  'title?': 'string',
  'type?': 'string',
  'updateDateIncludingText?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'url?': 'string.url',
})

export type SummaryBillSchema = typeof SummaryBillSchema.infer

export const SummariesArraySchema = type({
  'actionDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'actionDesc?': 'string',
  'bill?': SummaryBillSchema,
  'currentChamber?': 'string',
  'currentChamberCode?': 'string',
  'lastSummaryUpdateDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'text?': 'string',
  'updateDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'versionCode?': 'string',
})

export type SummariesArraySchema = typeof SummariesArraySchema.infer

export const SummariesSchema = type(SummariesArraySchema).array()

export type SummariesSchema = typeof SummariesSchema.infer

export const SessionsSchema = type({
  'chamber?': 'string',
  'number?': 'number.integer',
  'startDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'endDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
})

export type SessionsSchema = typeof SessionsSchema.infer

export const CongressSchema = type({
  'endYear?': 'string',
  'name?': 'string',
  'sessions?': type(SessionsSchema).array(),
  'startYear?': 'string',
})

export type CongressSchema = typeof CongressSchema.infer

export const CongressesSchema = type(CongressSchema).array()

export type CongressesSchema = typeof CongressesSchema.infer

export const MemberTermsSchema = type({ 'chamber?': 'string', 'startYear?': 'number.integer' })

export type MemberTermsSchema = typeof MemberTermsSchema.infer

export const MembersSchema = type({
  'bioguideId?': 'string',
  'depiction?': type({ 'attribution?': 'string', 'imageUrl?': 'string.url' }),
  'name?': 'string',
  'partyName?': 'string',
  'state?': 'string',
  'terms?': type({ 'item?': type(MemberTermsSchema).array() }),
  'updateDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'url?': 'string.url',
})

export type MembersSchema = typeof MembersSchema.infer

export const LeadershipSchema = type({ 'congress?': 'number.integer', 'type?': 'string' })

export type LeadershipSchema = typeof LeadershipSchema.infer

export const PartyHistorySchema = type({
  'partyAbbreviation?': 'string',
  'partyName?': 'string',
  'startYear?': 'number.integer',
})

export type PartyHistorySchema = typeof PartyHistorySchema.infer

export const MemberDetailTermsSchema = type({
  'chamber?': 'string',
  'congress?': 'number.integer',
  'endYear?': 'number.integer',
  'memberType?': 'string',
  'startYear?': 'number.integer',
  'stateCode?': 'string',
  'stateName?': 'string',
})

export type MemberDetailTermsSchema = typeof MemberDetailTermsSchema.infer

export const MemberSchema = type({
  'bioguideId?': 'string',
  'birthYear?': 'string',
  'cosponsoredLegislation?': type({ 'count?': 'number.integer', 'url?': 'string' }),
  'depiction?': type({ 'attribution?': 'string', 'imageUrl?': 'string.url' }),
  'directOrderName?': 'string',
  'firstName?': 'string',
  'honorificName?': 'string',
  'invertedOrderName?': 'string',
  'lastname?': 'string',
  'leadership?': type(LeadershipSchema).array(),
  'partyHistory?': type(PartyHistorySchema).array(),
  'sponsoredLegislation?': type({ 'count?': 'number.integer', 'url?': 'string.url' }),
  'state?': 'string',
  'terms?': type(MemberDetailTermsSchema).array(),
  'updateDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type MemberSchema = typeof MemberSchema.infer

export const LatestActionSchema = type({
  'actionDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'text?': 'string',
})

export type LatestActionSchema = typeof LatestActionSchema.infer

export const SponsoredLegislationSchema = type({
  'congress?': 'number.integer',
  'introducedDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'latestAction?': LatestActionSchema,
  'number?': 'string',
  'policyArea?': PolicyAreaSchema,
  'title?': 'string',
  'type?': 'string',
  'url?': 'string.url',
})

export type SponsoredLegislationSchema = typeof SponsoredLegislationSchema.infer

export const MemberSponsoredLegislationSchema = type(SponsoredLegislationSchema).array()

export type MemberSponsoredLegislationSchema = typeof MemberSponsoredLegislationSchema.infer

export const HouseVoteSchema = type({
  'congress?': 'number.integer',
  'identifier?': 'number.integer',
  'legislationNumber?': 'string',
  'legislationType?': 'string',
  'legislationUrl?': 'string.url',
  'result?': 'string',
  'rollCallNumber?': 'number.integer',
  'sessionNumber?': 'number.integer',
  'sourceDataURL?': 'string',
  'startDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updateDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'url?': 'string.url',
  'voteType?': 'string',
})

export type HouseVoteSchema = typeof HouseVoteSchema.infer

export const HouseVoteNumberBaseSchema = type({
  'congress?': 'number.integer',
  'identifier?': 'number.integer',
  'legislationNumber?': 'string',
  'legislationType?': 'string',
  'legislationUrl?': 'string.url',
  'result?': 'string',
  'rollCallNumber?': 'number.integer',
  'sessionNumber?': 'number.integer',
  'sourceDataURL?': 'string',
  'startDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updateDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'voteType?': 'string',
})

export type HouseVoteNumberBaseSchema = typeof HouseVoteNumberBaseSchema.infer

export const PartySchema = type({ 'name?': 'string', 'type?': 'string' })

export type PartySchema = typeof PartySchema.infer

export const VotePartySchema = type({
  'nayTotal?': 'number.integer',
  'notVotingTotal?': 'number.integer',
  'presentTotal?': 'number.integer',
  'voteParty?': 'string',
  'yeaTotal?': 'number.integer',
  'party?': PartySchema,
})

export type VotePartySchema = typeof VotePartySchema.infer

export const HouseVoteResultsSchema = type({
  'bioguideID?': 'string',
  'firstName?': 'string',
  'lastName?': 'string',
  'voteCast?': 'string',
  'voteParty?': 'string',
  'voteState?': 'string',
})

export type HouseVoteResultsSchema = typeof HouseVoteResultsSchema.infer

export const HouseVoteNumberSchema = type(HouseVoteNumberBaseSchema).and(
  type({ 'votePartyTotal?': type(VotePartySchema).array(), 'voteQuestion?': 'string' }),
)

export type HouseVoteNumberSchema = typeof HouseVoteNumberSchema.infer

export const HouseVoteMembersSchema = type(HouseVoteNumberBaseSchema).and(
  type({ 'results?': type(HouseVoteResultsSchema).array(), 'voteQuestion?': 'string' }),
)

export type HouseVoteMembersSchema = typeof HouseVoteMembersSchema.infer

export const SubcommitteesSchema = type({
  'name?': 'string',
  'systemCode?': 'string',
  'url?': 'string.url',
})

export type SubcommitteesSchema = typeof SubcommitteesSchema.infer

export const ParentcommitteeSchema = type({
  'name?': 'string',
  'systemCode?': 'string',
  'url?': 'string.url',
})

export type ParentcommitteeSchema = typeof ParentcommitteeSchema.infer

export const CommitteesSchema = type({
  'chamber?': 'string',
  'committeeTypeCode?': 'string',
  'updateDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'name?': 'string',
  'parent?': ParentcommitteeSchema,
  'subcommittees?': type(SubcommitteesSchema).array(),
  'systemCode?': 'string',
  'url?': 'string.url',
})

export type CommitteesSchema = typeof CommitteesSchema.infer

export const CommitteeHistorySchema = type({
  'libraryOfCongressName?': 'string',
  'officialName?': 'string',
  'startDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updateDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'endDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type CommitteeHistorySchema = typeof CommitteeHistorySchema.infer

export const CommitteeDetailSchema = type({
  'bills?': type({ 'count?': 'number.integer', 'url?': 'string.url' }),
  'communications?': type({ 'count?': 'number.integer', 'url?': 'string.url' }),
  'history?': type(CommitteeHistorySchema).array(),
  'isCurrent?': 'boolean',
  'reports?': type({ 'count?': 'number.integer', 'url?': 'string.url' }),
  'subcommittees?': type(SubcommitteesSchema).array(),
  'systemCode?': 'string',
  'type?': 'string',
  'updateDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type CommitteeDetailSchema = typeof CommitteeDetailSchema.infer

export const CommitteeBillSchema = type({
  'actionDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'congress?': 'number.integer',
  'number?': 'string',
  'relationshipType?': 'string',
  'type?': 'string',
  'updateDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'url?': 'string.url',
})

export type CommitteeBillSchema = typeof CommitteeBillSchema.infer

export const CommitteeReportsSchema = type({
  'chamber?': 'string',
  'citation?': 'string',
  'congress?': 'number.integer',
  'number?': 'number.integer',
  'part?': 'number.integer',
  'type?': 'string',
  'updateDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'url?': 'string.url',
})

export type CommitteeReportsSchema = typeof CommitteeReportsSchema.infer

export const CommitteeBillsSchema = type({
  'bills?': type(CommitteeBillSchema).array(),
  'count?': 'number.integer',
  'url?': 'string.url',
})

export type CommitteeBillsSchema = typeof CommitteeBillsSchema.infer

export const CommitteeReports2Schema = type(CommitteeReportsSchema).array()

export type CommitteeReports2Schema = typeof CommitteeReports2Schema.infer

export const AssociatedBillSchema = type({
  'congress?': 'number.integer',
  'number?': 'string',
  'type?': 'string',
  'url?': 'string.url',
})

export type AssociatedBillSchema = typeof AssociatedBillSchema.infer

export const AssociatedNominationSchema = type({
  'congress?': 'number.integer',
  'number?': 'number.integer',
  'part?': 'string',
  'url?': 'string.url',
})

export type AssociatedNominationSchema = typeof AssociatedNominationSchema.infer

export const AssociatedTreatySchema = type({
  'congress?': 'number.integer',
  'number?': 'number.integer',
  'url?': 'string.url',
})

export type AssociatedTreatySchema = typeof AssociatedTreatySchema.infer

export const AssociatedHearingTranscriptSchema = type({
  'jacketNumber?': 'number.integer',
  'url?': 'string.url',
})

export type AssociatedHearingTranscriptSchema = typeof AssociatedHearingTranscriptSchema.infer

export const CommitteeReportsNumberSchema = type(
  type(CommitteeReportsSchema).and(
    type({
      'associatedBill?': type(AssociatedBillSchema).array(),
      'isConferenceReport?': 'boolean',
      'issueDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'reportType?': 'string',
      'sessionNumber?': 'number.integer',
      'text?': type({ 'count?': 'number.integer', 'url?': 'string.url' }),
      'title?': 'string',
    }),
  ),
).array()

export type CommitteeReportsNumberSchema = typeof CommitteeReportsNumberSchema.infer

export const CommitteereportsformatsSchema = type({
  'isErrata?': 'string',
  'type?': 'string',
  'url?': 'string.url',
})

export type CommitteereportsformatsSchema = typeof CommitteereportsformatsSchema.infer

export const CommitteeReportsTextSchema = type(CommitteereportsformatsSchema).array()

export type CommitteeReportsTextSchema = typeof CommitteeReportsTextSchema.infer

export const NominationTypeSchema = type({ 'isCivilian?': 'boolean', 'isMilitary?': 'boolean' })

export type NominationTypeSchema = typeof NominationTypeSchema.infer

export const CommitteeNominationsSchema = type({
  'citation?': 'string',
  'congress?': 'number.integer',
  'description?': 'string',
  'latestAction?': LatestActionSchema,
  'nominationType?': NominationTypeSchema,
  'number?': 'number.integer',
  'partNumber?': 'string',
  'receivedDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'updateDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'url?': 'string.url',
})

export type CommitteeNominationsSchema = typeof CommitteeNominationsSchema.infer

export const CommitteeNominations2Schema = type(CommitteeNominationsSchema).array()

export type CommitteeNominations2Schema = typeof CommitteeNominations2Schema.infer

export const CommitteeCommunicationSchema = type({
  'communicationType?': type({ 'code?': 'string', 'name?': 'string' }),
  'congress?': 'number.integer',
  'number?': 'number.integer',
  'referralDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'updateDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
})

export type CommitteeCommunicationSchema = typeof CommitteeCommunicationSchema.infer

export const CommitteeHouseCommunicationSchema = type(CommitteeCommunicationSchema).and(
  type({ 'chamber?': 'string', 'url?': 'string.url' }),
)

export type CommitteeHouseCommunicationSchema = typeof CommitteeHouseCommunicationSchema.infer

export const CommitteeSenateCommunicationSchema = type(CommitteeCommunicationSchema).and(
  type({ 'chamber?': 'string', 'url?': 'string.url' }),
)

export type CommitteeSenateCommunicationSchema = typeof CommitteeSenateCommunicationSchema.infer

export const CommitteePrintsSchema = type({
  'chamber?': 'string',
  'congress?': 'number.integer',
  'jacketNumber?': 'number.integer',
  'updateDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'url?': 'string.url',
})

export type CommitteePrintsSchema = typeof CommitteePrintsSchema.infer

export const CommitteePrintCommitteesSchema = type({
  'name?': 'string',
  'systemCode?': 'string',
  'url?': 'string.url',
})

export type CommitteePrintCommitteesSchema = typeof CommitteePrintCommitteesSchema.infer

export const CommitteePrintSchema = type(CommitteePrintsSchema).array()

export type CommitteePrintSchema = typeof CommitteePrintSchema.infer

export const CommitteePrintDetailSchema = type({
  'associatedBills?': type(AssociatedBillSchema).array(),
  'chamber?': 'string',
  'citation?': 'string',
  'committees?': type(CommitteePrintCommitteesSchema).array(),
  'congress?': 'number.integer',
  'jacketNumber?': 'number.integer',
  'text?': type({ 'count?': 'number.integer', 'url?': 'string.url' }),
  'number?': 'string',
  'title?': 'string',
  'updateDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type CommitteePrintDetailSchema = typeof CommitteePrintDetailSchema.infer

export const CommitteePrintTextSchema = type({ 'type?': 'string', 'url?': 'string.url' })

export type CommitteePrintTextSchema = typeof CommitteePrintTextSchema.infer

export const CommitteePrintDetailTextSchema = type(CommitteePrintTextSchema).array()

export type CommitteePrintDetailTextSchema = typeof CommitteePrintDetailTextSchema.infer

export const CommitteeMeetingsSchema = type({
  'chamber?': 'string',
  'congress?': 'number.integer',
  'eventid?': 'string',
  'updateDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'url?': 'string.url',
})

export type CommitteeMeetingsSchema = typeof CommitteeMeetingsSchema.infer

export const CommitteeMeetingSchema = type(CommitteeMeetingsSchema).array()

export type CommitteeMeetingSchema = typeof CommitteeMeetingSchema.infer

export const MeetingdocumentSchema = type({
  'description?': 'string',
  'documentType?': 'string',
  'format?': 'string',
  'name?': 'string',
  'url?': 'string.url',
})

export type MeetingdocumentSchema = typeof MeetingdocumentSchema.infer

export const RelatedItemSchema = type({
  'bills?': type(AssociatedBillSchema).array(),
  'nominations?': type(AssociatedNominationSchema).array(),
  'treaties?': type(AssociatedTreatySchema).array(),
})

export type RelatedItemSchema = typeof RelatedItemSchema.infer

export const VideoSchema = type({ 'name?': 'string', 'url?': 'string.url' })

export type VideoSchema = typeof VideoSchema.infer

export const WitnessDocumentSchema = type({
  'documentType?': 'string',
  'format?': 'string',
  'url?': 'string.url',
})

export type WitnessDocumentSchema = typeof WitnessDocumentSchema.infer

export const WitnessSchema = type({
  'name?': 'string',
  'organization?': 'string',
  'position?': 'string',
})

export type WitnessSchema = typeof WitnessSchema.infer

export const CommitteeMeetingDetailSchema = type({
  'chamber?': 'string',
  'committees?': type(SubcommitteesSchema).array(),
  'congress?': 'number.integer',
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'eventid?': 'string',
  'hearingTranscript?': type(AssociatedHearingTranscriptSchema).array(),
  'location?': type({ 'building?': 'string', 'room?': 'string' }),
  'meetingDocuments?': type(MeetingdocumentSchema).array(),
  'meetingStatus?': "'Canceled' | 'Draft' | 'Postponed' | 'Rescheduled' | 'Scheduled'",
  'relatedItems?': type(RelatedItemSchema).array(),
  'title?': 'string',
  'type?': 'string',
  'updateDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'videos?': type(VideoSchema).array(),
  'witnessDocuments?': type(WitnessDocumentSchema).array(),
  'witnesses?': type(WitnessSchema).array(),
})

export type CommitteeMeetingDetailSchema = typeof CommitteeMeetingDetailSchema.infer

export const HearingSchema = type({
  'chamber?': 'string',
  'congress?': 'number.integer',
  'jacketNumber?': 'number.integer',
  'updateDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'url?': 'string.url',
})

export type HearingSchema = typeof HearingSchema.infer

export const HearingsSchema = type(HearingSchema).array()

export type HearingsSchema = typeof HearingsSchema.infer

export const AssociatedMeetingSchema = type({ 'eventId?': 'string', 'url?': 'string.url' })

export type AssociatedMeetingSchema = typeof AssociatedMeetingSchema.infer

export const HearingDetailSchema = type({
  'associatedMeeting?': AssociatedMeetingSchema,
  'chamber?': 'string',
  'citation?': 'string',
  'committees?': type(SubcommitteesSchema).array(),
  'congress?': 'number.integer',
  'dates?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).array(),
  'formats?': type(FormatsSchema).array(),
  'jacketNumber?': 'number.integer',
  'libraryOfCongressidentifier?': 'string',
  'title?': 'string',
  'updateDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type HearingDetailSchema = typeof HearingDetailSchema.infer

export const IssuesSchema = type({
  'Congress?': 'string',
  'Id?': 'number.integer',
  'Issue?': 'string',
  'Links?': type({
    'Digest?': type({
      'Label?': 'string',
      'Ordinal?': 'number.integer',
      'PDF?': type(type({ 'Part?': 'string', 'Url?': 'string.url' })).array(),
    }),
    'FullRecord?': type({
      'Label?': 'string',
      'Ordinal?': 'number.integer',
      'PDF?': type(type({ 'Part?': 'string', 'Url?': 'string.url' })).array(),
    }),
    'House?': type({
      'Label?': 'string',
      'Ordinal?': 'number.integer',
      'PDF?': type(type({ 'Part?': 'string', 'Url?': 'string.url' })).array(),
    }),
    'Remarks?': type({
      'Label?': 'string',
      'Ordinal?': 'number.integer',
      'PDF?': type(type({ 'Part?': 'string', 'Url?': 'string.url' })).array(),
    }),
    'Senate?': type({
      'Label?': 'string',
      'Ordinal?': 'number.integer',
      'PDF?': type(type({ 'Part?': 'string', 'Url?': 'string.url' })).array(),
    }),
  }),
  'PublishDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'Session?': 'string',
  'Volume?': 'string',
})

export type IssuesSchema = typeof IssuesSchema.infer

export const CongressionalRecordSchema = type({
  'IndexStart?': 'number.integer',
  'Issues?': type(IssuesSchema).array(),
})

export type CongressionalRecordSchema = typeof CongressionalRecordSchema.infer

export const DailyCongressionalRecordSchema = type({
  'congress?': 'string',
  'issueDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'issueNumber?': 'string',
  'sessionNumber?': 'string',
  'updateDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'url?': 'string.url',
  'volumeNumber?': 'string',
})

export type DailyCongressionalRecordSchema = typeof DailyCongressionalRecordSchema.infer

export const DailyCongressionalRecord2Schema = type(DailyCongressionalRecordSchema).array()

export type DailyCongressionalRecord2Schema = typeof DailyCongressionalRecord2Schema.infer

export const FullIssueSchema = type({
  'articles?': type({ 'count?': 'number.integer', 'url?': 'string.url' }),
  'entireIssue?': type(
    type({ 'part?': 'string', 'type?': 'string', 'url?': 'string.url' }),
  ).array(),
  'sections?': type(
    type({
      'endPage?': 'string',
      'name?': 'string',
      'startPage?': 'string',
      'text?': type(type({ 'type?': 'string', 'url?': 'string.url' })).array(),
    }),
  ).array(),
})

export type FullIssueSchema = typeof FullIssueSchema.infer

export const DailyCongressionalRecordIssueSchema = type({
  'issue?': type({
    'congress?': 'number.integer',
    'fullIssue?': FullIssueSchema,
    'issueDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'issueNumber?': 'string',
    'sessionNumber?': 'number.integer',
    'updateDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'url?': 'string.url',
    'volumeNumber?': 'number.integer',
  }),
})

export type DailyCongressionalRecordIssueSchema = typeof DailyCongressionalRecordIssueSchema.infer

export const SectionArticleSchema = type({
  'endPage?': 'string',
  'startPage?': 'string',
  'text?': type(type({ 'type?': 'string', 'url?': 'string.url' })).array(),
  'title?': 'string.url',
})

export type SectionArticleSchema = typeof SectionArticleSchema.infer

export const ArticleSchema = type({
  'name?': 'string',
  'sectionArticles?': type(SectionArticleSchema).array(),
})

export type ArticleSchema = typeof ArticleSchema.infer

export const DailyCongressionalRecordArticlesSchema = type({
  'articles?': type(ArticleSchema).array(),
})

export type DailyCongressionalRecordArticlesSchema =
  typeof DailyCongressionalRecordArticlesSchema.infer

export const BoundCongressionalRecordSchema = type({
  'congress?': 'number.integer',
  'date?': 'string',
  'sessionNumber?': 'number.integer',
  'updateDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'url?': 'string.url',
  'volumeNumber?': 'number.integer',
})

export type BoundCongressionalRecordSchema = typeof BoundCongressionalRecordSchema.infer

export const BoundCongressionalRecord2Schema = type({
  'boundCongressionalRecord?': type(BoundCongressionalRecordSchema).array(),
})

export type BoundCongressionalRecord2Schema = typeof BoundCongressionalRecord2Schema.infer

export const CommunicationTypeSchema = type({ 'code?': 'string', 'name?': 'string' })

export type CommunicationTypeSchema = typeof CommunicationTypeSchema.infer

export const HouseCommunicationSchema = type({
  'chamber?': 'string',
  'communicationType?': CommunicationTypeSchema,
  'congressNumber?': 'number.integer',
  'number?': 'string',
  'updateDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'url?': 'string.url',
})

export type HouseCommunicationSchema = typeof HouseCommunicationSchema.infer

export const HouseCommunicationsSchema = type({
  'houseCommunications?': type(HouseCommunicationSchema).array(),
})

export type HouseCommunicationsSchema = typeof HouseCommunicationsSchema.infer

export const HouseCommunicationTypeNumberSchema = type({
  'abstract?': 'string',
  'chamber?': 'string',
  'committees?': type(
    type(SubcommitteesSchema).and(
      type({
        'referralDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
  ).array(),
  'communicationType?': CommunicationTypeSchema,
  'congress?': 'number.integer',
  'congressionalRecordDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'isRulemaking?': 'string',
  'legalAuthority?': 'string.url',
  'matchingRequirements?': type(
    type({ 'number?': 'number.integer', 'url?': 'string.url' }),
  ).array(),
  'number?': 'number.integer',
  'reportNature?': 'string',
  'sessionNumber?': 'number.integer',
  'submittingAgency?': 'string',
  'submittingOfficial?': 'string',
  'updateDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
})

export type HouseCommunicationTypeNumberSchema = typeof HouseCommunicationTypeNumberSchema.infer

export const HouseRequirementSchema = type({
  'number?': 'number.integer',
  'updateDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'url?': 'string.url',
})

export type HouseRequirementSchema = typeof HouseRequirementSchema.infer

export const HouseRequirementsSchema = type({
  'houseRequirements?': type(HouseRequirementSchema).array(),
})

export type HouseRequirementsSchema = typeof HouseRequirementsSchema.infer

export const MatchCommunicationSchema = type({ 'count?': 'number.integer', 'url?': 'string.url' })

export type MatchCommunicationSchema = typeof MatchCommunicationSchema.infer

export const HouseRequirement2Schema = type({
  'houseRequirement?': type({
    'activeRecord?': 'boolean',
    'frequency?': 'string',
    'legalAuthority?': 'string',
    'matchingCommunications?': MatchCommunicationSchema,
    'nature?': 'string',
    'number?': 'number.integer',
    'parentAgency?': 'string',
    'submittingAgency?': 'string',
    'updateDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  }),
})

export type HouseRequirement2Schema = typeof HouseRequirement2Schema.infer

export const MatchCommunicationsSchema = type({
  'chamber?': 'string',
  'communicationType?': CommunicationTypeSchema,
  'congress?': 'number.integer',
  'number?': 'number.integer',
  'url?': 'string.url',
})

export type MatchCommunicationsSchema = typeof MatchCommunicationsSchema.infer

export const MatchCommunications2Schema = type({
  'matchCommunications?': type(MatchCommunicationsSchema).array(),
})

export type MatchCommunications2Schema = typeof MatchCommunications2Schema.infer

export const SenateCommunicationSchema = type({
  'chamber?': 'string',
  'communicationType?': CommunicationTypeSchema,
  'congress?': 'number.integer',
  'number?': 'string',
  'updateDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'url?': 'string.url',
})

export type SenateCommunicationSchema = typeof SenateCommunicationSchema.infer

export const SenateCommunicationsSchema = type({
  'senateCommunications?': type(SenateCommunicationSchema).array(),
})

export type SenateCommunicationsSchema = typeof SenateCommunicationsSchema.infer

export const SenateCommunicationTypeNumberSchema = type({
  'abstract?': 'string',
  'chamber?': 'string',
  'committees?': type(
    type(SubcommitteesSchema).and(
      type({
        'referralDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
  ).array(),
  'congress?': 'number.integer',
  'congressionalRecordDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'number?': 'number.integer',
  'sessionNumber?': 'number.integer',
  'updateDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
})

export type SenateCommunicationTypeNumberSchema = typeof SenateCommunicationTypeNumberSchema.infer

export const LatestNominationActionSchema = type({
  'actionDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'text?': 'string',
})

export type LatestNominationActionSchema = typeof LatestNominationActionSchema.infer

export const NominationSchema = type({
  'citation?': 'string',
  'congress?': 'number.integer',
  'description?': 'string',
  'latestAction?': LatestNominationActionSchema,
  'nominationType?': NominationTypeSchema,
  'number?': 'number.integer',
  'organization?': 'string',
  'partNumber?': 'string',
  'receivedDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'updateDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'url?': 'string.url',
})

export type NominationSchema = typeof NominationSchema.infer

export const NominationsSchema = type({ 'nominations?': type(NominationSchema).array() })

export type NominationsSchema = typeof NominationsSchema.infer

export const NomineeSchema = type({
  'nomineeCount?': 'number.integer',
  'ordinal?': 'number.integer',
  'organization?': 'string',
  'positionTitle?': 'string',
  'url?': 'string.url',
})

export type NomineeSchema = typeof NomineeSchema.infer

export const Nomination2Schema = type({
  'nomination?': type({
    'actions?': type({ 'count?': 'number.integer', 'url?': 'string.url' }),
    'authorityDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    'citation?': 'string',
    'committees?': type({ 'count?': 'number.integer', 'url?': 'string.url' }),
    'congress?': 'number.integer',
    'description?': 'string',
    'hearings?': type({ 'count?': 'number.integer', 'url?': 'string.url' }),
    'latestAction?': type({
      'actionDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'text?': 'string',
    }),
    'nominationType?': NominationTypeSchema,
    'nominees?': type(NomineeSchema).array(),
    'number?': 'number.integer',
    'partNumber?': 'string',
    'receivedDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    'updateDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  }),
})

export type Nomination2Schema = typeof Nomination2Schema.infer

export const SenatecommitteeSchema = type({
  'name?': 'string',
  'systemCode?': 'string',
  'url?': 'string.url',
})

export type SenatecommitteeSchema = typeof SenatecommitteeSchema.infer

export const NomineeActionSchema = type({
  'actionCode?': 'string',
  'actionDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'committees?': type(SenatecommitteeSchema).array(),
  'text?': 'string',
  'type?': 'string',
})

export type NomineeActionSchema = typeof NomineeActionSchema.infer

export const NominationNomineeSchema = type({ 'nominees?': type(NomineeSchema).array() })

export type NominationNomineeSchema = typeof NominationNomineeSchema.infer

export const NominationActionsSchema = type({ 'actions?': type(NomineeActionSchema).array() })

export type NominationActionsSchema = typeof NominationActionsSchema.infer

export const NominationCommitteeSchema = type({
  'activities?': type(ActivitySchema).array(),
  'chamber?': 'string',
  'name?': 'string',
  'systemCode?': 'string',
  'type?': 'string',
  'url?': 'string.url',
})

export type NominationCommitteeSchema = typeof NominationCommitteeSchema.infer

export const NominationCommitteesSchema = type({
  'committees?': type(NominationCommitteeSchema).array(),
})

export type NominationCommitteesSchema = typeof NominationCommitteesSchema.infer

export const NominationHearingSchema = type({
  'chamber?': 'string',
  'citation?': 'string',
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'jacketNumber?': 'number.integer',
  'number?': 'number.integer',
})

export type NominationHearingSchema = typeof NominationHearingSchema.infer

export const NominationHearing2Schema = type({ 'hearings?': type(NominationHearingSchema).array() })

export type NominationHearing2Schema = typeof NominationHearing2Schema.infer

export const CrsreportSchema = type({
  'contentType?': 'string',
  'id?': 'string',
  'publishDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'status?': 'string',
  'title?': 'string',
  'updateDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'url?': 'string.url',
  'version?': 'number.integer',
})

export type CrsreportSchema = typeof CrsreportSchema.infer

export const CrsReportSchema = type({ 'CRSReports?': type(CrsreportSchema).array() })

export type CrsReportSchema = typeof CrsReportSchema.infer

export const FormatSchema = type({ 'format?': 'string', 'url?': 'string.url' })

export type FormatSchema = typeof FormatSchema.infer

export const RelatedMaterialSchema = type({
  'URL?': 'string',
  'congress?': 'number.integer',
  'number?': 'string',
  'title?': 'string',
  'type?': 'string',
})

export type RelatedMaterialSchema = typeof RelatedMaterialSchema.infer

export const AuthorSchema = type({ 'author?': 'string' })

export type AuthorSchema = typeof AuthorSchema.infer

export const TopicSchema = type({ 'topic?': 'string' })

export type TopicSchema = typeof TopicSchema.infer

export const CrsReportDetailSchema = type({
  'authors?': type(AuthorSchema).array(),
  'contentType?': 'string',
  'formats?': type(FormatSchema).array(),
  'id?': 'string',
  'publishDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'relatedMaterials?': type(RelatedMaterialSchema).array(),
  'status?': 'string',
  'summary?': 'string',
  'title?': 'string',
  'topics?': type(TopicSchema).array(),
  'updateDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'url?': 'string.url',
  'version?': 'number.integer',
})

export type CrsReportDetailSchema = typeof CrsReportDetailSchema.infer

export const TreatySchema = type({
  'congressReceived?': 'number.integer',
  'congressConsidered?': 'number.integer',
  'number?': 'number.integer',
  'parts?': type({}),
  'suffix?': 'string',
  'topic?': 'string',
  'transmittedDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updateDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'url?': 'string.url',
})

export type TreatySchema = typeof TreatySchema.infer

export const Treaty2Schema = type({ 'treaties?': type(TreatySchema).array() })

export type Treaty2Schema = typeof Treaty2Schema.infer

export const TreatyDetailSchema = type({
  'treaty?': type({
    'actions?': type({ 'count?': 'number.integer', 'url?': 'string.url' }),
    'congressConsidered?': 'number.integer',
    'congressReceived?': 'number.integer',
    'countriesParties?': type(type({ 'name?': 'string' })).array(),
    'inForceDate?': 'string',
    'indexTerms?': type(type({ 'name?': 'string' })).array(),
    'number?': 'number.integer',
    'oldNumber?': 'string',
    'oldNumberDisplayName?': 'string',
    'parts?': type({}),
    'relatedDocs?': type(type({})).array(),
    'resolutionText?': 'string',
    'suffix?': 'string',
    'titles?': type(type({ 'title?': 'string', 'titleType?': 'string' })).array(),
    'topic?': 'string',
    'transmitted?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'updateDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  }),
})

export type TreatyDetailSchema = typeof TreatyDetailSchema.infer

export const TreatyActionSchema = type({
  'actionCode?': 'string',
  'actionDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'committee?': SenatecommitteeSchema,
  'text?': 'string',
  'type?': 'string',
})

export type TreatyActionSchema = typeof TreatyActionSchema.infer

export const TreatyActionsSchema = type({ 'actions?': type(TreatyActionSchema).array() })

export type TreatyActionsSchema = typeof TreatyActionsSchema.infer

export const TreatySubcommitteeSchema = type({
  'activities?': type(
    type({
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'name?': 'string',
    }),
  ).array(),
  'name?': 'string',
  'systemCode?': 'string',
  'url?': 'string.url',
})

export type TreatySubcommitteeSchema = typeof TreatySubcommitteeSchema.infer

export const TreatyCommitteeSchema = type({
  'activities?': type(
    type({
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'name?': 'string',
    }),
  ).array(),
  'chamber?': 'string',
  'name?': 'string',
  'subcommittees?': type(TreatySubcommitteeSchema).array(),
  'systemCode?': 'string',
  'type?': 'string',
  'url?': 'string',
})

export type TreatyCommitteeSchema = typeof TreatyCommitteeSchema.infer

export const TreatyCommitteesSchema = type({
  'treatyCommittees?': type(TreatyCommitteeSchema).array(),
})

export type TreatyCommitteesSchema = typeof TreatyCommitteesSchema.infer
