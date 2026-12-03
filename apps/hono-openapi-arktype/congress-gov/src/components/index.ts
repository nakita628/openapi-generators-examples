import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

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
}).configure({ ref: 'Bill' })

export type Bill = typeof BillSchema.infer

export const LawsSchema = type({ 'number?': 'string', 'type?': 'string' }).configure({
  ref: 'laws',
})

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
}).configure({ ref: 'Law' })

export type Law = typeof LawSchema.infer

export const CboCostSchema = type({
  'description?': 'string',
  'pubDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'title?': 'string',
  'url?': 'string.url',
}).configure({ ref: 'cboCost' })

export type CboCost = typeof CboCostSchema.infer

export const CommitteeReportSchema = type({
  'citation?': 'string',
  'url?': 'string.url',
}).configure({ ref: 'committeeReport' })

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
}).configure({ ref: 'Sponsor' })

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
}).configure({ ref: 'LawNumber' })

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
}).configure({ ref: 'BillDetail' })

export type BillDetail = typeof BillDetailSchema.infer

export const ActionsSchema = type({
  'actionCode?': 'string',
  'actionDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'sourceSystem?': type({ 'code?': 'number.integer', 'name?': 'string' }),
  'text?': 'string',
  'type?': 'string',
}).configure({ ref: 'Actions' })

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
}).configure({ ref: 'Amendments' })

export type Amendments = typeof AmendmentsSchema.infer

export const ActivitySchema = type({
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'name?': 'string',
}).configure({ ref: 'Activity' })

export type Activity = typeof ActivitySchema.infer

export const CommitteeSchema = type({
  'activities?': type(ActivitySchema).array(),
  'chamber?': 'string',
  'name?': 'string',
  'systemCode?': 'string',
  'type?': 'string',
  'url?': 'string.url',
}).configure({ ref: 'Committee' })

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
}).configure({ ref: 'CoSponsor' })

export type CoSponsor = typeof CoSponsorSchema.infer

export const RelationshipDetailsSchema = type({
  'identifiedBy?': 'string',
  'type?': 'string',
}).configure({ ref: 'relationshipDetails' })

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
}).configure({ ref: 'RelatedBills' })

export type RelatedBills = typeof RelatedBillsSchema.infer

export const LegislativeSubjectsSchema = type({
  'name?': 'string',
  'updateDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
}).configure({ ref: 'legislativeSubjects' })

export type LegislativeSubjects = typeof LegislativeSubjectsSchema.infer

export const PolicyAreaSchema = type({ 'name?': 'string' }).configure({ ref: 'policyArea' })

export type PolicyArea = typeof PolicyAreaSchema.infer

export const SubjectsSchema = type({
  'legislativeSubjects?': type(LegislativeSubjectsSchema).array(),
  'policyArea?': PolicyAreaSchema,
}).configure({ ref: 'Subjects' })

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
}).configure({ ref: 'billSummariesArray' })

export type BillSummariesArray = typeof BillSummariesArraySchema.infer

export const BillSummariesSchema = type(BillSummariesArraySchema)
  .array()
  .configure({ ref: 'BillSummaries' })

export type BillSummaries = typeof BillSummariesSchema.infer

export const FormatsSchema = type({ 'type?': 'string', 'url?': 'string.url' }).configure({
  ref: 'formats',
})

export type Formats = typeof FormatsSchema.infer

export const TextVersionsSchema = type({
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'formats?': type(FormatsSchema).array(),
  'type?': 'string',
}).configure({ ref: 'textVersions' })

export type TextVersions = typeof TextVersionsSchema.infer

export const TextSchema = type(TextVersionsSchema).array().configure({ ref: 'Text' })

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
}).configure({ ref: 'titlesArray' })

export type TitlesArray = typeof TitlesArraySchema.infer

export const TitlesSchema = type(TitlesArraySchema).array().configure({ ref: 'Titles' })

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
}).configure({ ref: 'Amendment' })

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
}).configure({ ref: 'amendedBill' })

export type AmendedBill = typeof AmendedBillSchema.infer

export const TextVersionSchema = type({
  'count?': 'number.integer',
  'url?': 'string.url',
}).configure({ ref: 'textVersion' })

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
}).configure({ ref: 'AmendmentNumber' })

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
}).configure({ ref: 'recordedVote' })

export type RecordedVote = typeof RecordedVoteSchema.infer

export const SourceSystemSchema = type({ 'code?': 'number.integer', 'name?': 'string' }).configure({
  ref: 'sourceSystem',
})

export type SourceSystem = typeof SourceSystemSchema.infer

export const AmendmentActionsSchema = type({
  'actionDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'recordedVotes?': type(RecordedVoteSchema).array(),
  'sourceSystem?': SourceSystemSchema,
  'text?': 'string',
  'type?': 'string',
}).configure({ ref: 'amendmentActions' })

export type AmendmentActions = typeof AmendmentActionsSchema.infer

export const AmendmentActions2Schema = type(AmendmentActionsSchema)
  .array()
  .configure({ ref: 'AmendmentActions' })

export type AmendmentActions2 = typeof AmendmentActions2Schema.infer

export const AmendmentCosponsorsSchema = type(CoSponsorSchema)
  .array()
  .configure({ ref: 'AmendmentCosponsors' })

export type AmendmentCosponsors = typeof AmendmentCosponsorsSchema.infer

export const AmendmentAmendmentsSchema = type(AmendmentSchema)
  .array()
  .configure({ ref: 'AmendmentAmendments' })

export type AmendmentAmendments = typeof AmendmentAmendmentsSchema.infer

export const AmendmentTextSchema = type(TextVersionsSchema)
  .array()
  .configure({ ref: 'AmendmentText' })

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
}).configure({ ref: 'summaryBill' })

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
}).configure({ ref: 'summariesArray' })

export type SummariesArray = typeof SummariesArraySchema.infer

export const SummariesSchema = type(SummariesArraySchema).array().configure({ ref: 'Summaries' })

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
}).configure({ ref: 'Sessions' })

export type Sessions = typeof SessionsSchema.infer

export const CongressSchema = type({
  'endYear?': 'string',
  'name?': 'string',
  'sessions?': type(SessionsSchema).array(),
  'startYear?': 'string',
}).configure({ ref: 'Congress' })

export type Congress = typeof CongressSchema.infer

export const CongressesSchema = type(CongressSchema).array().configure({ ref: 'Congresses' })

export type Congresses = typeof CongressesSchema.infer

export const MemberTermsSchema = type({
  'chamber?': 'string',
  'startYear?': 'number.integer',
}).configure({ ref: 'memberTerms' })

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
}).configure({ ref: 'Members' })

export type Members = typeof MembersSchema.infer

export const LeadershipSchema = type({
  'congress?': 'number.integer',
  'type?': 'string',
}).configure({ ref: 'leadership' })

export type Leadership = typeof LeadershipSchema.infer

export const PartyHistorySchema = type({
  'partyAbbreviation?': 'string',
  'partyName?': 'string',
  'startYear?': 'number.integer',
}).configure({ ref: 'partyHistory' })

export type PartyHistory = typeof PartyHistorySchema.infer

export const MemberDetailTermsSchema = type({
  'chamber?': 'string',
  'congress?': 'number.integer',
  'endYear?': 'number.integer',
  'memberType?': 'string',
  'startYear?': 'number.integer',
  'stateCode?': 'string',
  'stateName?': 'string',
}).configure({ ref: 'memberDetailTerms' })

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
}).configure({ ref: 'Member' })

export type Member = typeof MemberSchema.infer

export const LatestActionSchema = type({
  'actionDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'text?': 'string',
}).configure({ ref: 'latestAction' })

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
}).configure({ ref: 'sponsoredLegislation' })

export type SponsoredLegislation = typeof SponsoredLegislationSchema.infer

export const MemberSponsoredLegislationSchema = type(SponsoredLegislationSchema)
  .array()
  .configure({ ref: 'MemberSponsoredLegislation' })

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
}).configure({ ref: 'HouseVote' })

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
}).configure({ ref: 'HouseVoteNumberBase' })

export type HouseVoteNumberBase = typeof HouseVoteNumberBaseSchema.infer

export const PartySchema = type({ 'name?': 'string', 'type?': 'string' }).configure({
  ref: 'party',
})

export type Party = typeof PartySchema.infer

export const VotePartySchema = type({
  'nayTotal?': 'number.integer',
  'notVotingTotal?': 'number.integer',
  'presentTotal?': 'number.integer',
  'voteParty?': 'string',
  'yeaTotal?': 'number.integer',
  'party?': PartySchema,
}).configure({ ref: 'voteParty' })

export type VoteParty = typeof VotePartySchema.infer

export const HouseVoteResultsSchema = type({
  'bioguideID?': 'string',
  'firstName?': 'string',
  'lastName?': 'string',
  'voteCast?': 'string',
  'voteParty?': 'string',
  'voteState?': 'string',
}).configure({ ref: 'houseVoteResults' })

export type HouseVoteResults = typeof HouseVoteResultsSchema.infer

export const HouseVoteNumberSchema = type(HouseVoteNumberBaseSchema)
  .and(type({ 'votePartyTotal?': type(VotePartySchema).array(), 'voteQuestion?': 'string' }))
  .configure({ ref: 'HouseVoteNumber' })

export type HouseVoteNumber = typeof HouseVoteNumberSchema.infer

export const HouseVoteMembersSchema = type(HouseVoteNumberBaseSchema)
  .and(type({ 'results?': type(HouseVoteResultsSchema).array(), 'voteQuestion?': 'string' }))
  .configure({ ref: 'HouseVoteMembers' })

export type HouseVoteMembers = typeof HouseVoteMembersSchema.infer

export const SubcommitteesSchema = type({
  'name?': 'string',
  'systemCode?': 'string',
  'url?': 'string.url',
}).configure({ ref: 'subcommittees' })

export type Subcommittees = typeof SubcommitteesSchema.infer

export const ParentcommitteeSchema = type({
  'name?': 'string',
  'systemCode?': 'string',
  'url?': 'string.url',
}).configure({ ref: 'parentcommittee' })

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
}).configure({ ref: 'Committees' })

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
}).configure({ ref: 'committeeHistory' })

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
}).configure({ ref: 'CommitteeDetail' })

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
}).configure({ ref: 'committeeBill' })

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
}).configure({ ref: 'committeeReports' })

export type CommitteeReports = typeof CommitteeReportsSchema.infer

export const CommitteeBillsSchema = type({
  'bills?': type(CommitteeBillSchema).array(),
  'count?': 'number.integer',
  'url?': 'string.url',
}).configure({ ref: 'CommitteeBills' })

export type CommitteeBills = typeof CommitteeBillsSchema.infer

export const CommitteeReports2Schema = type(CommitteeReportsSchema)
  .array()
  .configure({ ref: 'CommitteeReports' })

export type CommitteeReports2 = typeof CommitteeReports2Schema.infer

export const AssociatedBillSchema = type({
  'congress?': 'number.integer',
  'number?': 'string',
  'type?': 'string',
  'url?': 'string.url',
}).configure({ ref: 'associatedBill' })

export type AssociatedBill = typeof AssociatedBillSchema.infer

export const AssociatedNominationSchema = type({
  'congress?': 'number.integer',
  'number?': 'number.integer',
  'part?': 'string',
  'url?': 'string.url',
}).configure({ ref: 'associatedNomination' })

export type AssociatedNomination = typeof AssociatedNominationSchema.infer

export const AssociatedTreatySchema = type({
  'congress?': 'number.integer',
  'number?': 'number.integer',
  'url?': 'string.url',
}).configure({ ref: 'associatedTreaty' })

export type AssociatedTreaty = typeof AssociatedTreatySchema.infer

export const AssociatedHearingTranscriptSchema = type({
  'jacketNumber?': 'number.integer',
  'url?': 'string.url',
}).configure({ ref: 'associatedHearingTranscript' })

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
)
  .array()
  .configure({ ref: 'CommitteeReportsNumber' })

export type CommitteeReportsNumber = typeof CommitteeReportsNumberSchema.infer

export const CommitteereportsformatsSchema = type({
  'isErrata?': 'string',
  'type?': 'string',
  'url?': 'string.url',
}).configure({ ref: 'committeereportsformats' })

export type Committeereportsformats = typeof CommitteereportsformatsSchema.infer

export const CommitteeReportsTextSchema = type(CommitteereportsformatsSchema)
  .array()
  .configure({ ref: 'CommitteeReportsText' })

export type CommitteeReportsText = typeof CommitteeReportsTextSchema.infer

export const NominationTypeSchema = type({
  'isCivilian?': 'boolean',
  'isMilitary?': 'boolean',
}).configure({ ref: 'nominationType' })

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
}).configure({ ref: 'committeeNominations' })

export type CommitteeNominations = typeof CommitteeNominationsSchema.infer

export const CommitteeNominations2Schema = type(CommitteeNominationsSchema)
  .array()
  .configure({ ref: 'CommitteeNominations' })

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
}).configure({ ref: 'CommitteeCommunication' })

export type CommitteeCommunication = typeof CommitteeCommunicationSchema.infer

export const CommitteeHouseCommunicationSchema = type(CommitteeCommunicationSchema)
  .and(type({ 'chamber?': 'string', 'url?': 'string.url' }))
  .configure({ ref: 'CommitteeHouseCommunication' })

export type CommitteeHouseCommunication = typeof CommitteeHouseCommunicationSchema.infer

export const CommitteeSenateCommunicationSchema = type(CommitteeCommunicationSchema)
  .and(type({ 'chamber?': 'string', 'url?': 'string.url' }))
  .configure({ ref: 'CommitteeSenateCommunication' })

export type CommitteeSenateCommunication = typeof CommitteeSenateCommunicationSchema.infer

export const CommitteePrintsSchema = type({
  'chamber?': 'string',
  'congress?': 'number.integer',
  'jacketNumber?': 'number.integer',
  'updateDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'url?': 'string.url',
}).configure({ ref: 'committeePrints' })

export type CommitteePrints = typeof CommitteePrintsSchema.infer

export const CommitteePrintCommitteesSchema = type({
  'name?': 'string',
  'systemCode?': 'string',
  'url?': 'string.url',
}).configure({ ref: 'committeePrintCommittees' })

export type CommitteePrintCommittees = typeof CommitteePrintCommitteesSchema.infer

export const CommitteePrintSchema = type(CommitteePrintsSchema)
  .array()
  .configure({ ref: 'CommitteePrint' })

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
}).configure({ ref: 'CommitteePrintDetail' })

export type CommitteePrintDetail = typeof CommitteePrintDetailSchema.infer

export const CommitteePrintTextSchema = type({ 'type?': 'string', 'url?': 'string.url' }).configure(
  { ref: 'committeePrintText' },
)

export type CommitteePrintText = typeof CommitteePrintTextSchema.infer

export const CommitteePrintDetailTextSchema = type(CommitteePrintTextSchema)
  .array()
  .configure({ ref: 'CommitteePrintDetailText' })

export type CommitteePrintDetailText = typeof CommitteePrintDetailTextSchema.infer

export const CommitteeMeetingsSchema = type({
  'chamber?': 'string',
  'congress?': 'number.integer',
  'eventid?': 'string',
  'updateDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'url?': 'string.url',
}).configure({ ref: 'committeeMeetings' })

export type CommitteeMeetings = typeof CommitteeMeetingsSchema.infer

export const CommitteeMeetingSchema = type(CommitteeMeetingsSchema)
  .array()
  .configure({ ref: 'CommitteeMeeting' })

export type CommitteeMeeting = typeof CommitteeMeetingSchema.infer

export const MeetingdocumentSchema = type({
  'description?': 'string',
  'documentType?': 'string',
  'format?': 'string',
  'name?': 'string',
  'url?': 'string.url',
}).configure({ ref: 'meetingdocument' })

export type Meetingdocument = typeof MeetingdocumentSchema.infer

export const RelatedItemSchema = type({
  'bills?': type(AssociatedBillSchema).array(),
  'nominations?': type(AssociatedNominationSchema).array(),
  'treaties?': type(AssociatedTreatySchema).array(),
}).configure({ ref: 'relatedItem' })

export type RelatedItem = typeof RelatedItemSchema.infer

export const VideoSchema = type({ 'name?': 'string', 'url?': 'string.url' }).configure({
  ref: 'video',
})

export type Video = typeof VideoSchema.infer

export const WitnessDocumentSchema = type({
  'documentType?': 'string',
  'format?': 'string',
  'url?': 'string.url',
}).configure({ ref: 'witnessDocument' })

export type WitnessDocument = typeof WitnessDocumentSchema.infer

export const WitnessSchema = type({
  'name?': 'string',
  'organization?': 'string',
  'position?': 'string',
}).configure({ ref: 'witness' })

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
}).configure({ ref: 'CommitteeMeetingDetail' })

export type CommitteeMeetingDetail = typeof CommitteeMeetingDetailSchema.infer

export const HearingSchema = type({
  'chamber?': 'string',
  'congress?': 'number.integer',
  'jacketNumber?': 'number.integer',
  'updateDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'url?': 'string.url',
}).configure({ ref: 'hearing' })

export type Hearing = typeof HearingSchema.infer

export const HearingsSchema = type(HearingSchema).array().configure({ ref: 'Hearings' })

export type Hearings = typeof HearingsSchema.infer

export const AssociatedMeetingSchema = type({
  'eventId?': 'string',
  'url?': 'string.url',
}).configure({ ref: 'associatedMeeting' })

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
}).configure({ ref: 'HearingDetail' })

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
}).configure({ ref: 'issues' })

export type Issues = typeof IssuesSchema.infer

export const CongressionalRecordSchema = type({
  'IndexStart?': 'number.integer',
  'Issues?': type(IssuesSchema).array(),
}).configure({ ref: 'CongressionalRecord' })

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
}).configure({ ref: 'dailyCongressionalRecord' })

export type DailyCongressionalRecord = typeof DailyCongressionalRecordSchema.infer

export const DailyCongressionalRecord2Schema = type(DailyCongressionalRecordSchema)
  .array()
  .configure({ ref: 'DailyCongressionalRecord' })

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
}).configure({ ref: 'fullIssue' })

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
}).configure({ ref: 'DailyCongressionalRecordIssue' })

export type DailyCongressionalRecordIssue = typeof DailyCongressionalRecordIssueSchema.infer

export const SectionArticleSchema = type({
  'endPage?': 'string',
  'startPage?': 'string',
  'text?': type(type({ 'type?': 'string', 'url?': 'string.url' })).array(),
  'title?': 'string.url',
}).configure({ ref: 'sectionArticle' })

export type SectionArticle = typeof SectionArticleSchema.infer

export const ArticleSchema = type({
  'name?': 'string',
  'sectionArticles?': type(SectionArticleSchema).array(),
}).configure({ ref: 'article' })

export type Article = typeof ArticleSchema.infer

export const DailyCongressionalRecordArticlesSchema = type({
  'articles?': type(ArticleSchema).array(),
}).configure({ ref: 'DailyCongressionalRecordArticles' })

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
}).configure({ ref: 'boundCongressionalRecord' })

export type BoundCongressionalRecord = typeof BoundCongressionalRecordSchema.infer

export const BoundCongressionalRecord2Schema = type({
  'boundCongressionalRecord?': type(BoundCongressionalRecordSchema).array(),
}).configure({ ref: 'BoundCongressionalRecord' })

export type BoundCongressionalRecord2 = typeof BoundCongressionalRecord2Schema.infer

export const CommunicationTypeSchema = type({ 'code?': 'string', 'name?': 'string' }).configure({
  ref: 'communicationType',
})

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
}).configure({ ref: 'houseCommunication' })

export type HouseCommunication = typeof HouseCommunicationSchema.infer

export const HouseCommunicationsSchema = type({
  'houseCommunications?': type(HouseCommunicationSchema).array(),
}).configure({ ref: 'HouseCommunications' })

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
}).configure({ ref: 'HouseCommunicationTypeNumber' })

export type HouseCommunicationTypeNumber = typeof HouseCommunicationTypeNumberSchema.infer

export const HouseRequirementSchema = type({
  'number?': 'number.integer',
  'updateDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'url?': 'string.url',
}).configure({ ref: 'houseRequirement' })

export type HouseRequirement = typeof HouseRequirementSchema.infer

export const HouseRequirementsSchema = type({
  'houseRequirements?': type(HouseRequirementSchema).array(),
}).configure({ ref: 'HouseRequirements' })

export type HouseRequirements = typeof HouseRequirementsSchema.infer

export const MatchCommunicationSchema = type({
  'count?': 'number.integer',
  'url?': 'string.url',
}).configure({ ref: 'matchCommunication' })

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
}).configure({ ref: 'HouseRequirement' })

export type HouseRequirement2 = typeof HouseRequirement2Schema.infer

export const MatchCommunicationsSchema = type({
  'chamber?': 'string',
  'communicationType?': CommunicationTypeSchema,
  'congress?': 'number.integer',
  'number?': 'number.integer',
  'url?': 'string.url',
}).configure({ ref: 'matchCommunications' })

export type MatchCommunications = typeof MatchCommunicationsSchema.infer

export const MatchCommunications2Schema = type({
  'matchCommunications?': type(MatchCommunicationsSchema).array(),
}).configure({ ref: 'MatchCommunications' })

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
}).configure({ ref: 'senateCommunication' })

export type SenateCommunication = typeof SenateCommunicationSchema.infer

export const SenateCommunicationsSchema = type({
  'senateCommunications?': type(SenateCommunicationSchema).array(),
}).configure({ ref: 'SenateCommunications' })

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
}).configure({ ref: 'SenateCommunicationTypeNumber' })

export type SenateCommunicationTypeNumber = typeof SenateCommunicationTypeNumberSchema.infer

export const LatestNominationActionSchema = type({
  'actionDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'text?': 'string',
}).configure({ ref: 'latestNominationAction' })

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
}).configure({ ref: 'nomination' })

export type Nomination = typeof NominationSchema.infer

export const NominationsSchema = type({ 'nominations?': type(NominationSchema).array() }).configure(
  { ref: 'Nominations' },
)

export type Nominations = typeof NominationsSchema.infer

export const NomineeSchema = type({
  'nomineeCount?': 'number.integer',
  'ordinal?': 'number.integer',
  'organization?': 'string',
  'positionTitle?': 'string',
  'url?': 'string.url',
}).configure({ ref: 'nominee' })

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
}).configure({ ref: 'Nomination' })

export type Nomination2 = typeof Nomination2Schema.infer

export const SenatecommitteeSchema = type({
  'name?': 'string',
  'systemCode?': 'string',
  'url?': 'string.url',
}).configure({ ref: 'senatecommittee' })

export type Senatecommittee = typeof SenatecommitteeSchema.infer

export const NomineeActionSchema = type({
  'actionCode?': 'string',
  'actionDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'committees?': type(SenatecommitteeSchema).array(),
  'text?': 'string',
  'type?': 'string',
}).configure({ ref: 'nomineeAction' })

export type NomineeAction = typeof NomineeActionSchema.infer

export const NominationNomineeSchema = type({ 'nominees?': type(NomineeSchema).array() }).configure(
  { ref: 'NominationNominee' },
)

export type NominationNominee = typeof NominationNomineeSchema.infer

export const NominationActionsSchema = type({
  'actions?': type(NomineeActionSchema).array(),
}).configure({ ref: 'NominationActions' })

export type NominationActions = typeof NominationActionsSchema.infer

export const NominationCommitteeSchema = type({
  'activities?': type(ActivitySchema).array(),
  'chamber?': 'string',
  'name?': 'string',
  'systemCode?': 'string',
  'type?': 'string',
  'url?': 'string.url',
}).configure({ ref: 'nominationCommittee' })

export type NominationCommittee = typeof NominationCommitteeSchema.infer

export const NominationCommitteesSchema = type({
  'committees?': type(NominationCommitteeSchema).array(),
}).configure({ ref: 'NominationCommittees' })

export type NominationCommittees = typeof NominationCommitteesSchema.infer

export const NominationHearingSchema = type({
  'chamber?': 'string',
  'citation?': 'string',
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'jacketNumber?': 'number.integer',
  'number?': 'number.integer',
}).configure({ ref: 'nominationHearing' })

export type NominationHearing = typeof NominationHearingSchema.infer

export const NominationHearing2Schema = type({
  'hearings?': type(NominationHearingSchema).array(),
}).configure({ ref: 'NominationHearing' })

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
}).configure({ ref: 'crsreport' })

export type Crsreport = typeof CrsreportSchema.infer

export const CrsReportSchema = type({ 'CRSReports?': type(CrsreportSchema).array() }).configure({
  ref: 'CrsReport',
})

export type CrsReport = typeof CrsReportSchema.infer

export const FormatSchema = type({ 'format?': 'string', 'url?': 'string.url' }).configure({
  ref: 'format',
})

export type Format = typeof FormatSchema.infer

export const RelatedMaterialSchema = type({
  'URL?': 'string',
  'congress?': 'number.integer',
  'number?': 'string',
  'title?': 'string',
  'type?': 'string',
}).configure({ ref: 'relatedMaterial' })

export type RelatedMaterial = typeof RelatedMaterialSchema.infer

export const AuthorSchema = type({ 'author?': 'string' }).configure({ ref: 'author' })

export type Author = typeof AuthorSchema.infer

export const TopicSchema = type({ 'topic?': 'string' }).configure({ ref: 'topic' })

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
}).configure({ ref: 'CrsReportDetail' })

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
}).configure({ ref: 'treaty' })

export type Treaty = typeof TreatySchema.infer

export const Treaty2Schema = type({ 'treaties?': type(TreatySchema).array() }).configure({
  ref: 'Treaty',
})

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
}).configure({ ref: 'TreatyDetail' })

export type TreatyDetail = typeof TreatyDetailSchema.infer

export const TreatyActionSchema = type({
  'actionCode?': 'string',
  'actionDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'committee?': SenatecommitteeSchema,
  'text?': 'string',
  'type?': 'string',
}).configure({ ref: 'treatyAction' })

export type TreatyAction = typeof TreatyActionSchema.infer

export const TreatyActionsSchema = type({ 'actions?': type(TreatyActionSchema).array() }).configure(
  { ref: 'TreatyActions' },
)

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
}).configure({ ref: 'treatySubcommittee' })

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
}).configure({ ref: 'treatyCommittee' })

export type TreatyCommittee = typeof TreatyCommitteeSchema.infer

export const TreatyCommitteesSchema = type({
  'treatyCommittees?': type(TreatyCommitteeSchema).array(),
}).configure({ ref: 'TreatyCommittees' })

export type TreatyCommittees = typeof TreatyCommitteesSchema.infer

export const FormatParamsSchema = resolver(type("'xml' | 'json'"))
export const OffsetParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const LimitParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const FromDateTimeParamsSchema = resolver(type('string'))
export const ToDateTimeParamsSchema = resolver(type('string'))
export const SortParamsSchema = resolver(type('string'))
export const CongressParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
    ),
)
export const BillTypeParamsSchema = resolver(
  type("'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'"),
)
export const BillNumberParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 1'),
)
export const LawTypeParamsSchema = resolver(type('string'))
export const LawNumberParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const AmendmentTypeParamsSchema = resolver(type('string'))
export const AmendmentNumberParamsSchema = resolver(type('string'))
export const CurrentMemberParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const BioguideIdParamsSchema = resolver(type('string'))
export const StateCodeParamsSchema = resolver(type('string'))
export const DistrictParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const SessionParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('1 | 2'),
)
export const VoteNumberParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const HousechamberParamsSchema = resolver(type('string'))
export const SenatechamberParamsSchema = resolver(type('string'))
export const ChamberParamsSchema = resolver(type("'house' | 'senate' | 'joint'"))
export const CommitteeCodeParamsSchema = resolver(type('string'))
export const ConferenceParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const ReportTypeParamsSchema = resolver(type("'hrpt' | 'srpt' | 'erpt'"))
export const ReportNumberParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const CrsReportNumberParamsSchema = resolver(type('string'))
export const JacketNumberParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const EventIdParamsSchema = resolver(type('string'))
export const YParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const MParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const DParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const VolumeNumberParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const IssueNumberParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const YearParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const MonthParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const DayParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const CommunicationTypeParamsSchema = resolver(type("'ec' | 'ml' | 'pm' | 'pt'"))
export const SenateCommunicationTypeParamsSchema = resolver(type("'ec' | 'pm' | 'pom'"))
export const CommunicationNumberParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const RequirementNumberParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const NominationNumberParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const OrdinalParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const TreatyNumberParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const TreatySuffixParamsSchema = resolver(type('string'))

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', in: 'query', name: 'api_key' }
