import { defineHandler } from 'hono/factory'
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

export type Bill = typeof BillSchema.infer

export const LawsSchema = type({ 'number?': 'string', 'type?': 'string' })

export type Laws = typeof LawsSchema.infer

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

export type Law = typeof LawSchema.infer

export const CboCostSchema = type({
  'description?': 'string',
  'pubDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'title?': 'string',
  'url?': 'string.url',
})

export type CboCost = typeof CboCostSchema.infer

export const CommitteeReportSchema = type({ 'citation?': 'string', 'url?': 'string.url' })

export type CommitteeReport = typeof CommitteeReportSchema.infer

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

export type Sponsor = typeof SponsorSchema.infer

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

export type LawNumber = typeof LawNumberSchema.infer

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

export type BillDetail = typeof BillDetailSchema.infer

export const ActionsSchema = type({
  'actionCode?': 'string',
  'actionDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'sourceSystem?': type({ 'code?': 'number.integer', 'name?': 'string' }),
  'text?': 'string',
  'type?': 'string',
})

export type Actions = typeof ActionsSchema.infer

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

export type Amendments = typeof AmendmentsSchema.infer

export const ActivitySchema = type({
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'name?': 'string',
})

export type Activity = typeof ActivitySchema.infer

export const CommitteeSchema = type({
  'activities?': type(ActivitySchema).array(),
  'chamber?': 'string',
  'name?': 'string',
  'systemCode?': 'string',
  'type?': 'string',
  'url?': 'string.url',
})

export type Committee = typeof CommitteeSchema.infer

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

export type CoSponsor = typeof CoSponsorSchema.infer

export const RelationshipDetailsSchema = type({ 'identifiedBy?': 'string', 'type?': 'string' })

export type RelationshipDetails = typeof RelationshipDetailsSchema.infer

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

export type RelatedBills = typeof RelatedBillsSchema.infer

export const LegislativeSubjectsSchema = type({
  'name?': 'string',
  'updateDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
})

export type LegislativeSubjects = typeof LegislativeSubjectsSchema.infer

export const PolicyAreaSchema = type({ 'name?': 'string' })

export type PolicyArea = typeof PolicyAreaSchema.infer

export const SubjectsSchema = type({
  'legislativeSubjects?': type(LegislativeSubjectsSchema).array(),
  'policyArea?': PolicyAreaSchema,
})

export type Subjects = typeof SubjectsSchema.infer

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

export type BillSummariesArray = typeof BillSummariesArraySchema.infer

export const BillSummariesSchema = type(BillSummariesArraySchema).array()

export type BillSummaries = typeof BillSummariesSchema.infer

export const FormatsSchema = type({ 'type?': 'string', 'url?': 'string.url' })

export type Formats = typeof FormatsSchema.infer

export const TextVersionsSchema = type({
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'formats?': type(FormatsSchema).array(),
  'type?': 'string',
})

export type TextVersions = typeof TextVersionsSchema.infer

export const TextSchema = type(TextVersionsSchema).array()

export type Text = typeof TextSchema.infer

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

export type TitlesArray = typeof TitlesArraySchema.infer

export const TitlesSchema = type(TitlesArraySchema).array()

export type Titles = typeof TitlesSchema.infer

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

export type Amendment = typeof AmendmentSchema.infer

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

export type AmendedBill = typeof AmendedBillSchema.infer

export const TextVersionSchema = type({ 'count?': 'number.integer', 'url?': 'string.url' })

export type TextVersion = typeof TextVersionSchema.infer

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

export type AmendmentNumber = typeof AmendmentNumberSchema.infer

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

export type RecordedVote = typeof RecordedVoteSchema.infer

export const SourceSystemSchema = type({ 'code?': 'number.integer', 'name?': 'string' })

export type SourceSystem = typeof SourceSystemSchema.infer

export const AmendmentActionsSchema = type({
  'actionDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'recordedVotes?': type(RecordedVoteSchema).array(),
  'sourceSystem?': SourceSystemSchema,
  'text?': 'string',
  'type?': 'string',
})

export type AmendmentActions = typeof AmendmentActionsSchema.infer

export const AmendmentActions2Schema = type(AmendmentActionsSchema).array()

export type AmendmentActions2 = typeof AmendmentActions2Schema.infer

export const AmendmentCosponsorsSchema = type(CoSponsorSchema).array()

export type AmendmentCosponsors = typeof AmendmentCosponsorsSchema.infer

export const AmendmentAmendmentsSchema = type(AmendmentSchema).array()

export type AmendmentAmendments = typeof AmendmentAmendmentsSchema.infer

export const AmendmentTextSchema = type(TextVersionsSchema).array()

export type AmendmentText = typeof AmendmentTextSchema.infer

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

export type SummaryBill = typeof SummaryBillSchema.infer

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

export type SummariesArray = typeof SummariesArraySchema.infer

export const SummariesSchema = type(SummariesArraySchema).array()

export type Summaries = typeof SummariesSchema.infer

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

export type Sessions = typeof SessionsSchema.infer

export const CongressSchema = type({
  'endYear?': 'string',
  'name?': 'string',
  'sessions?': type(SessionsSchema).array(),
  'startYear?': 'string',
})

export type Congress = typeof CongressSchema.infer

export const CongressesSchema = type(CongressSchema).array()

export type Congresses = typeof CongressesSchema.infer

export const MemberTermsSchema = type({ 'chamber?': 'string', 'startYear?': 'number.integer' })

export type MemberTerms = typeof MemberTermsSchema.infer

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

export type Members = typeof MembersSchema.infer

export const LeadershipSchema = type({ 'congress?': 'number.integer', 'type?': 'string' })

export type Leadership = typeof LeadershipSchema.infer

export const PartyHistorySchema = type({
  'partyAbbreviation?': 'string',
  'partyName?': 'string',
  'startYear?': 'number.integer',
})

export type PartyHistory = typeof PartyHistorySchema.infer

export const MemberDetailTermsSchema = type({
  'chamber?': 'string',
  'congress?': 'number.integer',
  'endYear?': 'number.integer',
  'memberType?': 'string',
  'startYear?': 'number.integer',
  'stateCode?': 'string',
  'stateName?': 'string',
})

export type MemberDetailTerms = typeof MemberDetailTermsSchema.infer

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

export type Member = typeof MemberSchema.infer

export const LatestActionSchema = type({
  'actionDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'text?': 'string',
})

export type LatestAction = typeof LatestActionSchema.infer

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

export type SponsoredLegislation = typeof SponsoredLegislationSchema.infer

export const MemberSponsoredLegislationSchema = type(SponsoredLegislationSchema).array()

export type MemberSponsoredLegislation = typeof MemberSponsoredLegislationSchema.infer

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

export type HouseVote = typeof HouseVoteSchema.infer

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

export type HouseVoteNumberBase = typeof HouseVoteNumberBaseSchema.infer

export const PartySchema = type({ 'name?': 'string', 'type?': 'string' })

export type Party = typeof PartySchema.infer

export const VotePartySchema = type({
  'nayTotal?': 'number.integer',
  'notVotingTotal?': 'number.integer',
  'presentTotal?': 'number.integer',
  'voteParty?': 'string',
  'yeaTotal?': 'number.integer',
  'party?': PartySchema,
})

export type VoteParty = typeof VotePartySchema.infer

export const HouseVoteResultsSchema = type({
  'bioguideID?': 'string',
  'firstName?': 'string',
  'lastName?': 'string',
  'voteCast?': 'string',
  'voteParty?': 'string',
  'voteState?': 'string',
})

export type HouseVoteResults = typeof HouseVoteResultsSchema.infer

export const HouseVoteNumberSchema = type(HouseVoteNumberBaseSchema).and(
  type({ 'votePartyTotal?': type(VotePartySchema).array(), 'voteQuestion?': 'string' }),
)

export type HouseVoteNumber = typeof HouseVoteNumberSchema.infer

export const HouseVoteMembersSchema = type(HouseVoteNumberBaseSchema).and(
  type({ 'results?': type(HouseVoteResultsSchema).array(), 'voteQuestion?': 'string' }),
)

export type HouseVoteMembers = typeof HouseVoteMembersSchema.infer

export const SubcommitteesSchema = type({
  'name?': 'string',
  'systemCode?': 'string',
  'url?': 'string.url',
})

export type Subcommittees = typeof SubcommitteesSchema.infer

export const ParentcommitteeSchema = type({
  'name?': 'string',
  'systemCode?': 'string',
  'url?': 'string.url',
})

export type Parentcommittee = typeof ParentcommitteeSchema.infer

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

export type Committees = typeof CommitteesSchema.infer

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

export type CommitteeHistory = typeof CommitteeHistorySchema.infer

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

export type CommitteeDetail = typeof CommitteeDetailSchema.infer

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

export type CommitteeBill = typeof CommitteeBillSchema.infer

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

export type CommitteeReports = typeof CommitteeReportsSchema.infer

export const CommitteeBillsSchema = type({
  'bills?': type(CommitteeBillSchema).array(),
  'count?': 'number.integer',
  'url?': 'string.url',
})

export type CommitteeBills = typeof CommitteeBillsSchema.infer

export const CommitteeReports2Schema = type(CommitteeReportsSchema).array()

export type CommitteeReports2 = typeof CommitteeReports2Schema.infer

export const AssociatedBillSchema = type({
  'congress?': 'number.integer',
  'number?': 'string',
  'type?': 'string',
  'url?': 'string.url',
})

export type AssociatedBill = typeof AssociatedBillSchema.infer

export const AssociatedNominationSchema = type({
  'congress?': 'number.integer',
  'number?': 'number.integer',
  'part?': 'string',
  'url?': 'string.url',
})

export type AssociatedNomination = typeof AssociatedNominationSchema.infer

export const AssociatedTreatySchema = type({
  'congress?': 'number.integer',
  'number?': 'number.integer',
  'url?': 'string.url',
})

export type AssociatedTreaty = typeof AssociatedTreatySchema.infer

export const AssociatedHearingTranscriptSchema = type({
  'jacketNumber?': 'number.integer',
  'url?': 'string.url',
})

export type AssociatedHearingTranscript = typeof AssociatedHearingTranscriptSchema.infer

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

export type CommitteeReportsNumber = typeof CommitteeReportsNumberSchema.infer

export const CommitteereportsformatsSchema = type({
  'isErrata?': 'string',
  'type?': 'string',
  'url?': 'string.url',
})

export type Committeereportsformats = typeof CommitteereportsformatsSchema.infer

export const CommitteeReportsTextSchema = type(CommitteereportsformatsSchema).array()

export type CommitteeReportsText = typeof CommitteeReportsTextSchema.infer

export const NominationTypeSchema = type({ 'isCivilian?': 'boolean', 'isMilitary?': 'boolean' })

export type NominationType = typeof NominationTypeSchema.infer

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

export type CommitteeNominations = typeof CommitteeNominationsSchema.infer

export const CommitteeNominations2Schema = type(CommitteeNominationsSchema).array()

export type CommitteeNominations2 = typeof CommitteeNominations2Schema.infer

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

export type CommitteeCommunication = typeof CommitteeCommunicationSchema.infer

export const CommitteeHouseCommunicationSchema = type(CommitteeCommunicationSchema).and(
  type({ 'chamber?': 'string', 'url?': 'string.url' }),
)

export type CommitteeHouseCommunication = typeof CommitteeHouseCommunicationSchema.infer

export const CommitteeSenateCommunicationSchema = type(CommitteeCommunicationSchema).and(
  type({ 'chamber?': 'string', 'url?': 'string.url' }),
)

export type CommitteeSenateCommunication = typeof CommitteeSenateCommunicationSchema.infer

export const CommitteePrintsSchema = type({
  'chamber?': 'string',
  'congress?': 'number.integer',
  'jacketNumber?': 'number.integer',
  'updateDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'url?': 'string.url',
})

export type CommitteePrints = typeof CommitteePrintsSchema.infer

export const CommitteePrintCommitteesSchema = type({
  'name?': 'string',
  'systemCode?': 'string',
  'url?': 'string.url',
})

export type CommitteePrintCommittees = typeof CommitteePrintCommitteesSchema.infer

export const CommitteePrintSchema = type(CommitteePrintsSchema).array()

export type CommitteePrint = typeof CommitteePrintSchema.infer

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

export type CommitteePrintDetail = typeof CommitteePrintDetailSchema.infer

export const CommitteePrintTextSchema = type({ 'type?': 'string', 'url?': 'string.url' })

export type CommitteePrintText = typeof CommitteePrintTextSchema.infer

export const CommitteePrintDetailTextSchema = type(CommitteePrintTextSchema).array()

export type CommitteePrintDetailText = typeof CommitteePrintDetailTextSchema.infer

export const CommitteeMeetingsSchema = type({
  'chamber?': 'string',
  'congress?': 'number.integer',
  'eventid?': 'string',
  'updateDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'url?': 'string.url',
})

export type CommitteeMeetings = typeof CommitteeMeetingsSchema.infer

export const CommitteeMeetingSchema = type(CommitteeMeetingsSchema).array()

export type CommitteeMeeting = typeof CommitteeMeetingSchema.infer

export const MeetingdocumentSchema = type({
  'description?': 'string',
  'documentType?': 'string',
  'format?': 'string',
  'name?': 'string',
  'url?': 'string.url',
})

export type Meetingdocument = typeof MeetingdocumentSchema.infer

export const RelatedItemSchema = type({
  'bills?': type(AssociatedBillSchema).array(),
  'nominations?': type(AssociatedNominationSchema).array(),
  'treaties?': type(AssociatedTreatySchema).array(),
})

export type RelatedItem = typeof RelatedItemSchema.infer

export const VideoSchema = type({ 'name?': 'string', 'url?': 'string.url' })

export type Video = typeof VideoSchema.infer

export const WitnessDocumentSchema = type({
  'documentType?': 'string',
  'format?': 'string',
  'url?': 'string.url',
})

export type WitnessDocument = typeof WitnessDocumentSchema.infer

export const WitnessSchema = type({
  'name?': 'string',
  'organization?': 'string',
  'position?': 'string',
})

export type Witness = typeof WitnessSchema.infer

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

export type CommitteeMeetingDetail = typeof CommitteeMeetingDetailSchema.infer

export const HearingSchema = type({
  'chamber?': 'string',
  'congress?': 'number.integer',
  'jacketNumber?': 'number.integer',
  'updateDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'url?': 'string.url',
})

export type Hearing = typeof HearingSchema.infer

export const HearingsSchema = type(HearingSchema).array()

export type Hearings = typeof HearingsSchema.infer

export const AssociatedMeetingSchema = type({ 'eventId?': 'string', 'url?': 'string.url' })

export type AssociatedMeeting = typeof AssociatedMeetingSchema.infer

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

export type HearingDetail = typeof HearingDetailSchema.infer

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

export type Issues = typeof IssuesSchema.infer

export const CongressionalRecordSchema = type({
  'IndexStart?': 'number.integer',
  'Issues?': type(IssuesSchema).array(),
})

export type CongressionalRecord = typeof CongressionalRecordSchema.infer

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

export type DailyCongressionalRecord = typeof DailyCongressionalRecordSchema.infer

export const DailyCongressionalRecord2Schema = type(DailyCongressionalRecordSchema).array()

export type DailyCongressionalRecord2 = typeof DailyCongressionalRecord2Schema.infer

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

export type FullIssue = typeof FullIssueSchema.infer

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

export type DailyCongressionalRecordIssue = typeof DailyCongressionalRecordIssueSchema.infer

export const SectionArticleSchema = type({
  'endPage?': 'string',
  'startPage?': 'string',
  'text?': type(type({ 'type?': 'string', 'url?': 'string.url' })).array(),
  'title?': 'string.url',
})

export type SectionArticle = typeof SectionArticleSchema.infer

export const ArticleSchema = type({
  'name?': 'string',
  'sectionArticles?': type(SectionArticleSchema).array(),
})

export type Article = typeof ArticleSchema.infer

export const DailyCongressionalRecordArticlesSchema = type({
  'articles?': type(ArticleSchema).array(),
})

export type DailyCongressionalRecordArticles = typeof DailyCongressionalRecordArticlesSchema.infer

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

export type BoundCongressionalRecord = typeof BoundCongressionalRecordSchema.infer

export const BoundCongressionalRecord2Schema = type({
  'boundCongressionalRecord?': type(BoundCongressionalRecordSchema).array(),
})

export type BoundCongressionalRecord2 = typeof BoundCongressionalRecord2Schema.infer

export const CommunicationTypeSchema = type({ 'code?': 'string', 'name?': 'string' })

export type CommunicationType = typeof CommunicationTypeSchema.infer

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

export type HouseCommunication = typeof HouseCommunicationSchema.infer

export const HouseCommunicationsSchema = type({
  'houseCommunications?': type(HouseCommunicationSchema).array(),
})

export type HouseCommunications = typeof HouseCommunicationsSchema.infer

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

export type HouseCommunicationTypeNumber = typeof HouseCommunicationTypeNumberSchema.infer

export const HouseRequirementSchema = type({
  'number?': 'number.integer',
  'updateDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'url?': 'string.url',
})

export type HouseRequirement = typeof HouseRequirementSchema.infer

export const HouseRequirementsSchema = type({
  'houseRequirements?': type(HouseRequirementSchema).array(),
})

export type HouseRequirements = typeof HouseRequirementsSchema.infer

export const MatchCommunicationSchema = type({ 'count?': 'number.integer', 'url?': 'string.url' })

export type MatchCommunication = typeof MatchCommunicationSchema.infer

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

export type HouseRequirement2 = typeof HouseRequirement2Schema.infer

export const MatchCommunicationsSchema = type({
  'chamber?': 'string',
  'communicationType?': CommunicationTypeSchema,
  'congress?': 'number.integer',
  'number?': 'number.integer',
  'url?': 'string.url',
})

export type MatchCommunications = typeof MatchCommunicationsSchema.infer

export const MatchCommunications2Schema = type({
  'matchCommunications?': type(MatchCommunicationsSchema).array(),
})

export type MatchCommunications2 = typeof MatchCommunications2Schema.infer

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

export type SenateCommunication = typeof SenateCommunicationSchema.infer

export const SenateCommunicationsSchema = type({
  'senateCommunications?': type(SenateCommunicationSchema).array(),
})

export type SenateCommunications = typeof SenateCommunicationsSchema.infer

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

export type SenateCommunicationTypeNumber = typeof SenateCommunicationTypeNumberSchema.infer

export const LatestNominationActionSchema = type({
  'actionDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'text?': 'string',
})

export type LatestNominationAction = typeof LatestNominationActionSchema.infer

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

export type Nomination = typeof NominationSchema.infer

export const NominationsSchema = type({ 'nominations?': type(NominationSchema).array() })

export type Nominations = typeof NominationsSchema.infer

export const NomineeSchema = type({
  'nomineeCount?': 'number.integer',
  'ordinal?': 'number.integer',
  'organization?': 'string',
  'positionTitle?': 'string',
  'url?': 'string.url',
})

export type Nominee = typeof NomineeSchema.infer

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

export type Nomination2 = typeof Nomination2Schema.infer

export const SenatecommitteeSchema = type({
  'name?': 'string',
  'systemCode?': 'string',
  'url?': 'string.url',
})

export type Senatecommittee = typeof SenatecommitteeSchema.infer

export const NomineeActionSchema = type({
  'actionCode?': 'string',
  'actionDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'committees?': type(SenatecommitteeSchema).array(),
  'text?': 'string',
  'type?': 'string',
})

export type NomineeAction = typeof NomineeActionSchema.infer

export const NominationNomineeSchema = type({ 'nominees?': type(NomineeSchema).array() })

export type NominationNominee = typeof NominationNomineeSchema.infer

export const NominationActionsSchema = type({ 'actions?': type(NomineeActionSchema).array() })

export type NominationActions = typeof NominationActionsSchema.infer

export const NominationCommitteeSchema = type({
  'activities?': type(ActivitySchema).array(),
  'chamber?': 'string',
  'name?': 'string',
  'systemCode?': 'string',
  'type?': 'string',
  'url?': 'string.url',
})

export type NominationCommittee = typeof NominationCommitteeSchema.infer

export const NominationCommitteesSchema = type({
  'committees?': type(NominationCommitteeSchema).array(),
})

export type NominationCommittees = typeof NominationCommitteesSchema.infer

export const NominationHearingSchema = type({
  'chamber?': 'string',
  'citation?': 'string',
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'jacketNumber?': 'number.integer',
  'number?': 'number.integer',
})

export type NominationHearing = typeof NominationHearingSchema.infer

export const NominationHearing2Schema = type({ 'hearings?': type(NominationHearingSchema).array() })

export type NominationHearing2 = typeof NominationHearing2Schema.infer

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

export type Crsreport = typeof CrsreportSchema.infer

export const CrsReportSchema = type({ 'CRSReports?': type(CrsreportSchema).array() })

export type CrsReport = typeof CrsReportSchema.infer

export const FormatSchema = type({ 'format?': 'string', 'url?': 'string.url' })

export type Format = typeof FormatSchema.infer

export const RelatedMaterialSchema = type({
  'URL?': 'string',
  'congress?': 'number.integer',
  'number?': 'string',
  'title?': 'string',
  'type?': 'string',
})

export type RelatedMaterial = typeof RelatedMaterialSchema.infer

export const AuthorSchema = type({ 'author?': 'string' })

export type Author = typeof AuthorSchema.infer

export const TopicSchema = type({ 'topic?': 'string' })

export type Topic = typeof TopicSchema.infer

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

export type CrsReportDetail = typeof CrsReportDetailSchema.infer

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

export type Treaty = typeof TreatySchema.infer

export const Treaty2Schema = type({ 'treaties?': type(TreatySchema).array() })

export type Treaty2 = typeof Treaty2Schema.infer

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

export type TreatyDetail = typeof TreatyDetailSchema.infer

export const TreatyActionSchema = type({
  'actionCode?': 'string',
  'actionDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'committee?': SenatecommitteeSchema,
  'text?': 'string',
  'type?': 'string',
})

export type TreatyAction = typeof TreatyActionSchema.infer

export const TreatyActionsSchema = type({ 'actions?': type(TreatyActionSchema).array() })

export type TreatyActions = typeof TreatyActionsSchema.infer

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

export type TreatySubcommittee = typeof TreatySubcommitteeSchema.infer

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

export type TreatyCommittee = typeof TreatyCommitteeSchema.infer

export const TreatyCommitteesSchema = type({
  'treatyCommittees?': type(TreatyCommitteeSchema).array(),
})

export type TreatyCommittees = typeof TreatyCommitteesSchema.infer

export const FormatParamsSchema = type("'xml' | 'json'")
export const OffsetParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const LimitParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const FromDateTimeParamsSchema = type('string')
export const ToDateTimeParamsSchema = type('string')
export const SortParamsSchema = type('string')
export const CongressParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
  )
export const BillTypeParamsSchema = type(
  "'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'",
)
export const BillNumberParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 1')
export const LawTypeParamsSchema = type('string')
export const LawNumberParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const AmendmentTypeParamsSchema = type('string')
export const AmendmentNumberParamsSchema = type('string')
export const CurrentMemberParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const BioguideIdParamsSchema = type('string')
export const StateCodeParamsSchema = type('string')
export const DistrictParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const SessionParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('1 | 2')
export const VoteNumberParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const HousechamberParamsSchema = type('string')
export const SenatechamberParamsSchema = type('string')
export const ChamberParamsSchema = type("'house' | 'senate' | 'joint'")
export const CommitteeCodeParamsSchema = type('string')
export const ConferenceParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const ReportTypeParamsSchema = type("'hrpt' | 'srpt' | 'erpt'")
export const ReportNumberParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const CrsReportNumberParamsSchema = type('string')
export const JacketNumberParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const EventIdParamsSchema = type('string')
export const YParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const MParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const DParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const VolumeNumberParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const IssueNumberParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const YearParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const MonthParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const DayParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const CommunicationTypeParamsSchema = type("'ec' | 'ml' | 'pm' | 'pt'")
export const SenateCommunicationTypeParamsSchema = type("'ec' | 'pm' | 'pom'")
export const CommunicationNumberParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const RequirementNumberParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const NominationNumberParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const OrdinalParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const TreatyNumberParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const TreatySuffixParamsSchema = type('string')

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', in: 'query', name: 'api_key' }

export const getBillHandler = defineHandler({
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDateTime?': 'string',
      'toDateTime?': 'string',
    })['~standard'],
  },
  response: { '~standard': BillSchema['~standard'] },
})

export const getBillCongressHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDateTime?': 'string',
      'toDateTime?': 'string',
    })['~standard'],
  },
  response: { '~standard': BillSchema['~standard'] },
})

export const getBillCongressBillTypeHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      billType: "'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'",
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDateTime?': 'string',
      'toDateTime?': 'string',
    })['~standard'],
  },
  response: { '~standard': BillSchema['~standard'] },
})

export const getBillCongressBillTypeBillNumberHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      billType: "'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'",
      billNumber: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDateTime?': 'string',
      'toDateTime?': 'string',
    })['~standard'],
  },
  response: { '~standard': BillDetailSchema['~standard'] },
})

export const getBillCongressBillTypeBillNumberActionsHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      billType: "'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'",
      billNumber: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDateTime?': 'string',
      'toDateTime?': 'string',
    })['~standard'],
  },
  response: { '~standard': ActionsSchema['~standard'] },
})

export const getBillCongressBillTypeBillNumberAmendmentsHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      billType: "'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'",
      billNumber: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDateTime?': 'string',
      'toDateTime?': 'string',
    })['~standard'],
  },
  response: { '~standard': AmendmentsSchema['~standard'] },
})

export const getBillCongressBillTypeBillNumberCommitteesHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      billType: "'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'",
      billNumber: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CommitteeSchema['~standard'] },
})

export const getBillCongressBillTypeBillNumberCosponsorsHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      billType: "'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'",
      billNumber: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDateTime?': 'string',
      'toDateTime?': 'string',
      'sort?': 'string',
    })['~standard'],
  },
  response: { '~standard': CoSponsorSchema['~standard'] },
})

export const getBillCongressBillTypeBillNumberRelatedbillsHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      billType: "'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'",
      billNumber: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': RelatedBillsSchema['~standard'] },
})

export const getBillCongressBillTypeBillNumberSubjectsHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      billType: "'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'",
      billNumber: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDateTime?': 'string',
      'toDateTime?': 'string',
    })['~standard'],
  },
  response: { '~standard': SubjectsSchema['~standard'] },
})

export const getBillCongressBillTypeBillNumberSummariesHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      billType: "'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'",
      billNumber: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': BillSummariesSchema['~standard'] },
})

export const getBillCongressBillTypeBillNumberTextHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      billType: "'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'",
      billNumber: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': TextSchema['~standard'] },
})

export const getBillCongressBillTypeBillNumberTitlesHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      billType: "'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'",
      billNumber: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDateTime?': 'string',
      'toDateTime?': 'string',
    })['~standard'],
  },
  response: { '~standard': TitlesSchema['~standard'] },
})

export const getLawCongressHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': LawSchema['~standard'] },
})

export const getLawCongressLawTypeHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      lawType: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': LawSchema['~standard'] },
})

export const getLawCongressLawTypeLawNumberHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      lawType: 'string',
      lawNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': LawNumberSchema['~standard'] },
})

export const getAmendmentHandler = defineHandler({
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDateTime?': 'string',
      'toDateTime?': 'string',
    })['~standard'],
  },
  response: { '~standard': AmendmentSchema['~standard'] },
})

export const getAmendmentCongressHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDateTime?': 'string',
      'toDateTime?': 'string',
    })['~standard'],
  },
  response: { '~standard': AmendmentSchema['~standard'] },
})

export const getAmendmentCongressAmendmentTypeHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      amendmentType: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDateTime?': 'string',
      'toDateTime?': 'string',
    })['~standard'],
  },
  response: { '~standard': AmendmentSchema['~standard'] },
})

export const getAmendmentCongressAmendmentTypeAmendmentNumberHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      amendmentType: 'string',
      amendmentNumber: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDateTime?': 'string',
      'toDateTime?': 'string',
    })['~standard'],
  },
  response: { '~standard': AmendmentNumberSchema['~standard'] },
})

export const getAmendmentCongressAmendmentTypeAmendmentNumberActionsHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      amendmentType: 'string',
      amendmentNumber: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': AmendmentActionsSchema['~standard'] },
})

export const getAmendmentCongressAmendmentTypeAmendmentNumberCosponsorsHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      amendmentType: 'string',
      amendmentNumber: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': AmendmentCosponsorsSchema['~standard'] },
})

export const getAmendmentCongressAmendmentTypeAmendmentNumberAmendmentsHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      amendmentType: 'string',
      amendmentNumber: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': AmendmentAmendmentsSchema['~standard'] },
})

export const getAmendmentCongressAmendmentTypeAmendmentNumberTextHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      amendmentType: 'string',
      amendmentNumber: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': AmendmentTextSchema['~standard'] },
})

export const getSummariesHandler = defineHandler({
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDateTime?': 'string',
      'toDateTime?': 'string',
      'sort?': 'string',
    })['~standard'],
  },
  response: { '~standard': SummariesSchema['~standard'] },
})

export const getSummariesCongressHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDateTime?': 'string',
      'toDateTime?': 'string',
      'sort?': 'string',
    })['~standard'],
  },
  response: { '~standard': SummariesSchema['~standard'] },
})

export const getSummariesCongressBillTypeHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      billType: "'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'",
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDateTime?': 'string',
      'toDateTime?': 'string',
      'sort?': 'string',
    })['~standard'],
  },
  response: { '~standard': SummariesSchema['~standard'] },
})

export const getCongressHandler = defineHandler({
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CongressesSchema['~standard'] },
})

export const getCongressCongressHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CongressesSchema['~standard'] },
})

export const getCongressCurrentHandler = defineHandler({
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CongressesSchema['~standard'] },
})

export const getMemberHandler = defineHandler({
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDateTime?': 'string',
      'toDateTime?': 'string',
      'currentMember?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': MembersSchema['~standard'] },
})

export const getMemberBioguideIdHandler = defineHandler({
  param: { '~standard': type({ bioguideId: 'string' })['~standard'] },
  query: { '~standard': type({ 'format?': "'xml' | 'json'" })['~standard'] },
  response: { '~standard': MemberSchema['~standard'] },
})

export const getMemberBioguideIdSponsoredLegislationHandler = defineHandler({
  param: { '~standard': type({ bioguideId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': MemberSponsoredLegislationSchema['~standard'] },
})

export const getMemberBioguideIdCosponsoredLegislationHandler = defineHandler({
  param: { '~standard': type({ bioguideId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': MemberSponsoredLegislationSchema['~standard'] },
})

export const getMemberCongressCongressHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'currentMember?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': MembersSchema['~standard'] },
})

export const getMemberStateCodeHandler = defineHandler({
  param: { '~standard': type({ stateCode: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'currentMember?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': MembersSchema['~standard'] },
})

export const getMemberStateCodeDistrictHandler = defineHandler({
  param: {
    '~standard': type({
      stateCode: 'string',
      district: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'currentMember?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': MembersSchema['~standard'] },
})

export const getMemberCongressCongressStateCodeDistrictHandler = defineHandler({
  param: {
    '~standard': type({
      stateCode: 'string',
      district: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'currentMember?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': MembersSchema['~standard'] },
})

export const getHouseVoteHandler = defineHandler({
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': HouseVoteSchema['~standard'] },
})

export const getHouseVoteCongressHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': HouseVoteSchema['~standard'] },
})

export const getHouseVoteCongressSessionHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      session: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1 | 2'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': HouseVoteSchema['~standard'] },
})

export const getHouseVoteCongressSessionVoteNumberHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      session: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1 | 2'),
      voteNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': HouseVoteNumberSchema['~standard'] },
})

export const getHouseVoteCongressSessionVoteNumberMembersHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      session: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1 | 2'),
      voteNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': HouseVoteMembersSchema['~standard'] },
})

export const getCommitteeHandler = defineHandler({
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDateTime?': 'string',
      'toDateTime?': 'string',
    })['~standard'],
  },
  response: { '~standard': CommitteesSchema['~standard'] },
})

export const getCommitteeChamberHandler = defineHandler({
  param: { '~standard': type({ chamber: "'house' | 'senate' | 'joint'" })['~standard'] },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDateTime?': 'string',
      'toDateTime?': 'string',
    })['~standard'],
  },
  response: { '~standard': CommitteesSchema['~standard'] },
})

export const getCommitteeCongressHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDateTime?': 'string',
      'toDateTime?': 'string',
    })['~standard'],
  },
  response: { '~standard': CommitteesSchema['~standard'] },
})

export const getCommitteeCongressChamberHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      chamber: "'house' | 'senate' | 'joint'",
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDateTime?': 'string',
      'toDateTime?': 'string',
    })['~standard'],
  },
  response: { '~standard': CommitteesSchema['~standard'] },
})

export const getCommitteeChamberCommitteeCodeHandler = defineHandler({
  param: {
    '~standard': type({ chamber: "'house' | 'senate' | 'joint'", committeeCode: 'string' })[
      '~standard'
    ],
  },
  query: { '~standard': type({ 'format?': "'xml' | 'json'" })['~standard'] },
  response: { '~standard': CommitteeDetailSchema['~standard'] },
})

export const getCommitteeCongressChamberCommitteeCodeHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      chamber: "'house' | 'senate' | 'joint'",
      committeeCode: 'string',
    })['~standard'],
  },
  query: { '~standard': type({ 'format?': "'xml' | 'json'" })['~standard'] },
  response: { '~standard': CommitteeDetailSchema['~standard'] },
})

export const getCommitteeChamberCommitteeCodeBillsHandler = defineHandler({
  param: {
    '~standard': type({ chamber: "'house' | 'senate' | 'joint'", committeeCode: 'string' })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDateTime?': 'string',
      'toDateTime?': 'string',
    })['~standard'],
  },
  response: { '~standard': CommitteeBillsSchema['~standard'] },
})

export const getCommitteeChamberCommitteeCodeReportsHandler = defineHandler({
  param: {
    '~standard': type({ chamber: "'house' | 'senate' | 'joint'", committeeCode: 'string' })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDateTime?': 'string',
      'toDateTime?': 'string',
    })['~standard'],
  },
  response: { '~standard': CommitteeReportsSchema['~standard'] },
})

export const getCommitteeChamberCommitteeCodeNominationsHandler = defineHandler({
  param: {
    '~standard': type({ chamber: "'house' | 'senate' | 'joint'", committeeCode: 'string' })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CommitteeNominationsSchema['~standard'] },
})

export const getCommitteeChamberCommitteeCodeHouseCommunicationHandler = defineHandler({
  param: { '~standard': type({ chamber: 'string', committeeCode: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CommitteeHouseCommunicationSchema['~standard'] },
})

export const getCommitteeChamberCommitteeCodeSenateCommunicationHandler = defineHandler({
  param: { '~standard': type({ chamber: 'string', committeeCode: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CommitteeSenateCommunicationSchema['~standard'] },
})

export const getCommitteeReportHandler = defineHandler({
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'conference?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDateTime?': 'string',
      'toDateTime?': 'string',
    })['~standard'],
  },
  response: { '~standard': CommitteeReportsSchema['~standard'] },
})

export const getCommitteeReportCongressHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'conference?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDateTime?': 'string',
      'toDateTime?': 'string',
    })['~standard'],
  },
  response: { '~standard': CommitteeReportsSchema['~standard'] },
})

export const getCommitteeReportCongressReportTypeHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      reportType: "'hrpt' | 'srpt' | 'erpt'",
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'conference?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDateTime?': 'string',
      'toDateTime?': 'string',
    })['~standard'],
  },
  response: { '~standard': CommitteeReportsSchema['~standard'] },
})

export const getCommitteeReportCongressReportTypeReportNumberHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      reportType: "'hrpt' | 'srpt' | 'erpt'",
      reportNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'format?': "'xml' | 'json'" })['~standard'] },
  response: { '~standard': CommitteeReportsNumberSchema['~standard'] },
})

export const getCommitteeReportCongressReportTypeReportNumberTextHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      reportType: "'hrpt' | 'srpt' | 'erpt'",
      reportNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CommitteeReportsTextSchema['~standard'] },
})

export const getCommitteePrintHandler = defineHandler({
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDateTime?': 'string',
      'toDateTime?': 'string',
    })['~standard'],
  },
  response: { '~standard': CommitteePrintSchema['~standard'] },
})

export const getCommitteePrintCongressHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDateTime?': 'string',
      'toDateTime?': 'string',
    })['~standard'],
  },
  response: { '~standard': CommitteePrintSchema['~standard'] },
})

export const getCommitteePrintCongressChamberHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      chamber: "'house' | 'senate' | 'joint'",
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDateTime?': 'string',
      'toDateTime?': 'string',
    })['~standard'],
  },
  response: { '~standard': CommitteePrintSchema['~standard'] },
})

export const getCommitteePrintCongressChamberJacketNumberHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      chamber: "'house' | 'senate' | 'joint'",
      jacketNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'format?': "'xml' | 'json'" })['~standard'] },
  response: { '~standard': CommitteePrintDetailSchema['~standard'] },
})

export const getCommitteePrintCongressChamberJacketNumberTextHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      chamber: "'house' | 'senate' | 'joint'",
      jacketNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CommitteePrintDetailTextSchema['~standard'] },
})

export const getCommitteeMeetingHandler = defineHandler({
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDateTime?': 'string',
      'toDateTime?': 'string',
    })['~standard'],
  },
  response: { '~standard': CommitteeMeetingSchema['~standard'] },
})

export const getCommitteeMeetingCongressHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDateTime?': 'string',
      'toDateTime?': 'string',
    })['~standard'],
  },
  response: { '~standard': CommitteeMeetingSchema['~standard'] },
})

export const getCommitteeMeetingCongressChamberHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      chamber: "'house' | 'senate' | 'joint'",
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDateTime?': 'string',
      'toDateTime?': 'string',
    })['~standard'],
  },
  response: { '~standard': CommitteeMeetingSchema['~standard'] },
})

export const getCommitteeMeetingCongressChamberEventIdHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      chamber: "'house' | 'senate' | 'joint'",
      eventId: 'string',
    })['~standard'],
  },
  query: { '~standard': type({ 'format?': "'xml' | 'json'" })['~standard'] },
  response: { '~standard': CommitteeMeetingDetailSchema['~standard'] },
})

export const getHearingHandler = defineHandler({
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': HearingsSchema['~standard'] },
})

export const getHearingCongressHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': HearingsSchema['~standard'] },
})

export const getHearingCongressChamberHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      chamber: "'house' | 'senate' | 'joint'",
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': HearingsSchema['~standard'] },
})

export const getHearingCongressChamberJacketNumberHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      chamber: "'house' | 'senate' | 'joint'",
      jacketNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': HearingDetailSchema['~standard'] },
})

export const getCongressionalRecordHandler = defineHandler({
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'y?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'm?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'd?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CongressionalRecordSchema['~standard'] },
})

export const getDailyCongressionalRecordHandler = defineHandler({
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': DailyCongressionalRecordSchema['~standard'] },
})

export const getDailyCongressionalRecordVolumeNumberHandler = defineHandler({
  param: {
    '~standard': type({
      volumeNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': DailyCongressionalRecordSchema['~standard'] },
})

export const getDailyCongressionalRecordVolumeNumberIssueNumberHandler = defineHandler({
  param: {
    '~standard': type({
      volumeNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      issueNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': DailyCongressionalRecordIssueSchema['~standard'] },
})

export const getDailyCongressionalRecordVolumeNumberIssueNumberArticlesHandler = defineHandler({
  param: {
    '~standard': type({
      volumeNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      issueNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': DailyCongressionalRecordArticlesSchema['~standard'] },
})

export const getBoundCongressionalRecordHandler = defineHandler({
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': BoundCongressionalRecordSchema['~standard'] },
})

export const getBoundCongressionalRecordYearHandler = defineHandler({
  param: {
    '~standard': type({
      year: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': BoundCongressionalRecordSchema['~standard'] },
})

export const getBoundCongressionalRecordYearMonthHandler = defineHandler({
  param: {
    '~standard': type({
      year: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      month: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': BoundCongressionalRecordSchema['~standard'] },
})

export const getBoundCongressionalRecordYearMonthDayHandler = defineHandler({
  param: {
    '~standard': type({
      year: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      month: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      day: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': BoundCongressionalRecordSchema['~standard'] },
})

export const getHouseCommunicationHandler = defineHandler({
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': HouseCommunicationsSchema['~standard'] },
})

export const getHouseCommunicationCongressHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': HouseCommunicationsSchema['~standard'] },
})

export const getHouseCommunicationCongressCommunicationTypeHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      communicationType: "'ec' | 'ml' | 'pm' | 'pt'",
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': HouseCommunicationsSchema['~standard'] },
})

export const getHouseCommunicationCongressCommunicationTypeCommunicationNumberHandler =
  defineHandler({
    param: {
      '~standard': type({
        congress: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
          ),
        communicationType: "'ec' | 'ml' | 'pm' | 'pt'",
        communicationNumber: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    query: { '~standard': type({ 'format?': "'xml' | 'json'" })['~standard'] },
    response: { '~standard': HouseCommunicationTypeNumberSchema['~standard'] },
  })

export const getHouseRequirementHandler = defineHandler({
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': HouseRequirementsSchema['~standard'] },
})

export const getHouseRequirementRequirementNumberHandler = defineHandler({
  param: {
    '~standard': type({
      requirementNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'format?': "'xml' | 'json'" })['~standard'] },
  response: { '~standard': HouseRequirementSchema['~standard'] },
})

export const getHouseRequirementRequirementNumberMatchingCommunicationsHandler = defineHandler({
  param: {
    '~standard': type({
      requirementNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': MatchCommunicationsSchema['~standard'] },
})

export const getSenateCommunicationHandler = defineHandler({
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': SenateCommunicationsSchema['~standard'] },
})

export const getSenateCommunicationCongressHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': SenateCommunicationsSchema['~standard'] },
})

export const getSenateCommunicationCongressCommunicationTypeHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      communicationType: "'ec' | 'pm' | 'pom'",
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': SenateCommunicationsSchema['~standard'] },
})

export const getSenateCommunicationCongressCommunicationTypeCommunicationNumberHandler =
  defineHandler({
    param: {
      '~standard': type({
        congress: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
          ),
        communicationType: "'ec' | 'pm' | 'pom'",
        communicationNumber: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    query: { '~standard': type({ 'format?': "'xml' | 'json'" })['~standard'] },
    response: { '~standard': SenateCommunicationTypeNumberSchema['~standard'] },
  })

export const getNominationHandler = defineHandler({
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDateTime?': 'string',
      'toDateTime?': 'string',
    })['~standard'],
  },
  response: { '~standard': NominationsSchema['~standard'] },
})

export const getNominationCongressHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDateTime?': 'string',
      'toDateTime?': 'string',
    })['~standard'],
  },
  response: { '~standard': NominationsSchema['~standard'] },
})

export const getNominationCongressNominationNumberHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      nominationNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'format?': "'xml' | 'json'" })['~standard'] },
  response: { '~standard': NominationSchema['~standard'] },
})

export const getNominationCongressNominationNumberOrdinalHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      nominationNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      ordinal: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': NominationNomineeSchema['~standard'] },
})

export const getNominationCongressNominationNumberActionsHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      nominationNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': NominationActionsSchema['~standard'] },
})

export const getNominationCongressNominationNumberCommitteesHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      nominationNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': NominationCommitteesSchema['~standard'] },
})

export const getNominationCongressNominationNumberHearingsHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      nominationNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': NominationHearingSchema['~standard'] },
})

export const getCrsreportHandler = defineHandler({
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDateTime?': 'string',
      'toDateTime?': 'string',
    })['~standard'],
  },
  response: { '~standard': CrsReportSchema['~standard'] },
})

export const getCrsreportReportNumberHandler = defineHandler({
  param: { '~standard': type({ reportNumber: 'string' })['~standard'] },
  query: { '~standard': type({ 'format?': "'xml' | 'json'" })['~standard'] },
  response: { '~standard': CrsReportDetailSchema['~standard'] },
})

export const getTreatyHandler = defineHandler({
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDateTime?': 'string',
      'toDateTime?': 'string',
    })['~standard'],
  },
  response: { '~standard': TreatySchema['~standard'] },
})

export const getTreatyCongressHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDateTime?': 'string',
      'toDateTime?': 'string',
    })['~standard'],
  },
  response: { '~standard': TreatySchema['~standard'] },
})

export const getTreatyCongressTreatyNumberHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      treatyNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'format?': "'xml' | 'json'" })['~standard'] },
  response: { '~standard': TreatyDetailSchema['~standard'] },
})

export const getTreatyCongressTreatyNumberTreatySuffixHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      treatyNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      treatySuffix: 'string',
    })['~standard'],
  },
  query: { '~standard': type({ 'format?': "'xml' | 'json'" })['~standard'] },
  response: { '~standard': TreatyDetailSchema['~standard'] },
})

export const getTreatyCongressTreatyNumberActionsHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      treatyNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': TreatyActionsSchema['~standard'] },
})

export const getTreatyCongressTreatyNumberTreatySuffixActionsHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      treatyNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      treatySuffix: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': TreatyActionsSchema['~standard'] },
})

export const getTreatyCongressTreatyNumberCommitteesHandler = defineHandler({
  param: {
    '~standard': type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      treatyNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': TreatyCommitteesSchema['~standard'] },
})
