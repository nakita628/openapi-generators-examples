import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AltIdentifierSchema = Schema.Struct({
  identifier: Schema.String.annotate({ jsonSchemaExamples: ['NCL000123'] }),
  scheme: Schema.String.annotate({ jsonSchemaExamples: ['legacy_openstates'] }),
})

export type AltIdentifier = Schema.Schema.Type<typeof AltIdentifierSchema>

export const AltNameSchema = Schema.Struct({
  name: Schema.String.annotate({ jsonSchemaExamples: ['Auggie'] }),
  note: Schema.String.annotate({ jsonSchemaExamples: ['nickname'] }),
})

export type AltName = Schema.Schema.Type<typeof AltNameSchema>

export const BillAbstractSchema = Schema.Struct({
  abstract: Schema.String.annotate({
    jsonSchemaExamples: ['This bill designates a new state arachnid.'],
  }),
  note: Schema.String.annotate({ jsonSchemaExamples: ['house abstract'] }),
})

export type BillAbstract = Schema.Schema.Type<typeof BillAbstractSchema>

export const OrganizationSchema = Schema.Struct({
  classification: Schema.String.annotate({ jsonSchemaExamples: ['legislature'] }),
  id: Schema.String.annotate({
    jsonSchemaExamples: ['ocd-organization/32aab083-d7a0-44e0-9b95-a7790c542605'],
  }),
  name: Schema.String.annotate({ jsonSchemaExamples: ['North Carolina General Assembly'] }),
})

export type Organization = Schema.Schema.Type<typeof OrganizationSchema>

export const BillActionSchema = Schema.Struct({
  classification: Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['passed']] }),
  date: Schema.String.annotate({ jsonSchemaExamples: ['2020-03-14'] }),
  description: Schema.String.annotate({ jsonSchemaExamples: ['Passed 1st Reading'] }),
  order: Schema.Number.check(Schema.isInt()),
  organization: OrganizationSchema,
})

export type BillAction = Schema.Schema.Type<typeof BillActionSchema>

export const BillDocumentLinkSchema = Schema.Struct({
  media_type: Schema.String.annotate({ jsonSchemaExamples: ['application/pdf'] }),
  url: Schema.String.annotate({ jsonSchemaExamples: ['https://example.com/doc.pdf'] }),
})

export type BillDocumentLink = Schema.Schema.Type<typeof BillDocumentLinkSchema>

export const BillDocumentOrVersionSchema = Schema.Struct({
  date: Schema.String.annotate({ jsonSchemaExamples: ['2020-10-01'] }),
  links: Schema.Array(BillDocumentLinkSchema),
  note: Schema.String.annotate({ jsonSchemaExamples: ['Latest Version'] }),
})

export type BillDocumentOrVersion = Schema.Schema.Type<typeof BillDocumentOrVersionSchema>

export const JurisdictionClassificationSchema = Schema.Literals([
  'state',
  'municipality',
  'country',
]).annotate({ description: 'An enumeration.' })

export type JurisdictionClassification = Schema.Schema.Type<typeof JurisdictionClassificationSchema>

export const CompactJurisdictionSchema = Schema.Struct({
  classification: JurisdictionClassificationSchema.annotate({ jsonSchemaExamples: ['state'] }),
  id: Schema.String.annotate({
    jsonSchemaExamples: ['ocd-jurisdiction/country:us/state:nc/government'],
  }),
  name: Schema.String.annotate({ jsonSchemaExamples: ['North Carolina'] }),
})

export type CompactJurisdiction = Schema.Schema.Type<typeof CompactJurisdictionSchema>

export const BillIdentifierSchema = Schema.Struct({
  identifier: Schema.String.annotate({ jsonSchemaExamples: ['HB 74'] }),
})

export type BillIdentifier = Schema.Schema.Type<typeof BillIdentifierSchema>

export const BillTitleSchema = Schema.Struct({
  note: Schema.String.annotate({ jsonSchemaExamples: ['short title'] }),
  title: Schema.String.annotate({
    jsonSchemaExamples: ['Designating the scorpion as the state arachnid.'],
  }),
})

export type BillTitle = Schema.Schema.Type<typeof BillTitleSchema>

export const RelatedBillSchema = Schema.Struct({
  identifier: Schema.String.annotate({ jsonSchemaExamples: ['HB 123'] }),
  legislative_session: Schema.String.annotate({ jsonSchemaExamples: ['2022S1'] }),
  relation_type: Schema.String.annotate({ jsonSchemaExamples: ['companion'] }),
})

export type RelatedBill = Schema.Schema.Type<typeof RelatedBillSchema>

export const LinkSchema = Schema.Struct({
  note: Schema.String.annotate({ jsonSchemaExamples: ['homepage'] }),
  url: Schema.String.annotate({ jsonSchemaExamples: ['https://example.com/'] }),
})

export type Link = Schema.Schema.Type<typeof LinkSchema>

export const OrgClassificationSchema = Schema.Literals([
  'legislature',
  'executive',
  'lower',
  'upper',
  'government',
]).annotate({ description: 'An enumeration.' })

export type OrgClassification = Schema.Schema.Type<typeof OrgClassificationSchema>

export const CurrentRoleSchema = Schema.Struct({
  district: Schema.Union([Schema.String, Schema.Number.check(Schema.isInt())])
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({ jsonSchemaExamples: [3] }),
  division_id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    jsonSchemaExamples: ['ocd-division/country:us/state:nc/sldu:3'],
  }),
  org_classification: OrgClassificationSchema.annotate({ jsonSchemaExamples: ['upper'] }),
  title: Schema.String.annotate({ jsonSchemaExamples: ['Senator'] }),
})

export type CurrentRole = Schema.Schema.Type<typeof CurrentRoleSchema>

export const CompactPersonSchema = Schema.Struct({
  current_role: Schema.optionalKey(CurrentRoleSchema),
  id: Schema.String.annotate({
    jsonSchemaExamples: ['ocd-person/adb58f21-f2fd-4830-85b6-f490b0867d14'],
  }),
  name: Schema.String.annotate({ jsonSchemaExamples: ['Angela Augusta'] }),
  party: Schema.String.annotate({ jsonSchemaExamples: ['Democratic'] }),
})

export type CompactPerson = Schema.Schema.Type<typeof CompactPersonSchema>

export const BillSponsorshipSchema = Schema.Struct({
  classification: Schema.String.annotate({ jsonSchemaExamples: ['primary'] }),
  entity_type: Schema.String.annotate({ jsonSchemaExamples: ['person'] }),
  name: Schema.String.annotate({ jsonSchemaExamples: ['JONES'] }),
  organization: Schema.optionalKey(OrganizationSchema),
  person: Schema.optionalKey(CompactPersonSchema),
  primary: Schema.Boolean,
})

export type BillSponsorship = Schema.Schema.Type<typeof BillSponsorshipSchema>

export const VoteCountSchema = Schema.Struct({
  option: Schema.String.annotate({ jsonSchemaExamples: ['yes'] }),
  value: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [48] }),
})

export type VoteCount = Schema.Schema.Type<typeof VoteCountSchema>

export const PersonVoteSchema = Schema.Struct({
  option: Schema.String.annotate({ jsonSchemaExamples: ['no'] }),
  voter: Schema.optionalKey(CompactPersonSchema),
  voter_name: Schema.String.annotate({ jsonSchemaExamples: ['Wu'] }),
})

export type PersonVote = Schema.Schema.Type<typeof PersonVoteSchema>

export const VoteEventSchema = Schema.Struct({
  counts: Schema.Array(VoteCountSchema),
  extras: Schema.Struct({}),
  id: Schema.String,
  identifier: Schema.String.annotate({ jsonSchemaExamples: ['HV #3312'] }),
  motion_classification: Schema.Array(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({ jsonSchemaExamples: [['passage']] }),
  motion_text: Schema.String.annotate({ jsonSchemaExamples: ['Shall the bill be passed?'] }),
  organization: OrganizationSchema,
  result: Schema.String.annotate({ jsonSchemaExamples: ['pass'] }),
  sources: Schema.Array(LinkSchema),
  start_date: Schema.String.annotate({ jsonSchemaExamples: ['2020-09-18'] }),
  votes: Schema.Array(PersonVoteSchema),
})

export type VoteEvent = Schema.Schema.Type<typeof VoteEventSchema>

export const BillSchema = Schema.Struct({
  abstracts: Schema.optionalKey(Schema.Array(BillAbstractSchema)),
  actions: Schema.optionalKey(Schema.Array(BillActionSchema)),
  classification: Schema.Array(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({ jsonSchemaExamples: [['resolution']] }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  documents: Schema.optionalKey(Schema.Array(BillDocumentOrVersionSchema)),
  extras: Schema.Struct({})
    .pipe(Schema.withDecodingDefault(Effect.succeed({})))
    .annotate({ jsonSchemaExamples: [{}] }),
  first_action_date: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    jsonSchemaExamples: ['2020-01-01'],
  }),
  from_organization: OrganizationSchema,
  id: Schema.String.annotate({
    jsonSchemaExamples: ['ocd-bill/f0049138-1ad8-4506-a2a4-f4dd1251bbba'],
  }),
  identifier: Schema.String.annotate({ jsonSchemaExamples: ['SB 113'] }),
  jurisdiction: CompactJurisdictionSchema,
  latest_action_date: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    jsonSchemaExamples: ['2020-02-01'],
  }),
  latest_action_description: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('')),
  ).annotate({ jsonSchemaExamples: ['Introduced in House'] }),
  latest_passage_date: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    jsonSchemaExamples: ['2020-03-01'],
  }),
  openstates_url: Schema.String.annotate({
    jsonSchemaExamples: ['https://openstates.org/nc/bills/2019/HB1105/'],
  }),
  other_identifiers: Schema.optionalKey(Schema.Array(BillIdentifierSchema)),
  other_titles: Schema.optionalKey(Schema.Array(BillTitleSchema)),
  related_bills: Schema.optionalKey(Schema.Array(RelatedBillSchema)),
  session: Schema.String.annotate({ jsonSchemaExamples: ['2020'] }),
  sources: Schema.optionalKey(Schema.Array(LinkSchema)),
  sponsorships: Schema.optionalKey(Schema.Array(BillSponsorshipSchema)),
  subject: Schema.Array(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({ jsonSchemaExamples: [['SCORPIONS', 'SYMBOLS']] }),
  title: Schema.String.annotate({ jsonSchemaExamples: ['Adopting a State Scorpion'] }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  versions: Schema.optionalKey(Schema.Array(BillDocumentOrVersionSchema)),
  votes: Schema.optionalKey(Schema.Array(VoteEventSchema)),
})

export type Bill = Schema.Schema.Type<typeof BillSchema>

export const BillIncludeSchema = Schema.Literals([
  'sponsorships',
  'abstracts',
  'other_titles',
  'other_identifiers',
  'actions',
  'sources',
  'documents',
  'versions',
  'votes',
  'related_bills',
]).annotate({ description: 'An enumeration.' })

export type BillInclude = Schema.Schema.Type<typeof BillIncludeSchema>

export const PaginationMetaSchema = Schema.Struct({
  max_page: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [3] }),
  page: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  per_page: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
  total_items: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [52] }),
})

export type PaginationMeta = Schema.Schema.Type<typeof PaginationMetaSchema>

export const BillListSchema = Schema.Struct({
  pagination: PaginationMetaSchema,
  results: Schema.Array(BillSchema),
})

export type BillList = Schema.Schema.Type<typeof BillListSchema>

export const BillSortOptionSchema = Schema.Literals([
  'updated_asc',
  'updated_desc',
  'first_action_asc',
  'first_action_desc',
  'latest_action_asc',
  'latest_action_desc',
]).annotate({ description: 'An enumeration.' })

export type BillSortOption = Schema.Schema.Type<typeof BillSortOptionSchema>

export const PostSchema = Schema.Struct({
  division_id: Schema.String.annotate({
    jsonSchemaExamples: ['ocd-division/country:us/state:mn/sldu:4'],
  }),
  label: Schema.String.annotate({ jsonSchemaExamples: ['2'] }),
  maximum_memberships: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  role: Schema.String.annotate({ jsonSchemaExamples: ['Senator'] }),
})

export type Post = Schema.Schema.Type<typeof PostSchema>

export const ChamberSchema = Schema.Struct({
  classification: Schema.String.annotate({ jsonSchemaExamples: ['legislature'] }),
  districts: Schema.optionalKey(Schema.Array(PostSchema)),
  id: Schema.String.annotate({
    jsonSchemaExamples: ['ocd-organization/32aab083-d7a0-44e0-9b95-a7790c542605'],
  }),
  name: Schema.String.annotate({ jsonSchemaExamples: ['North Carolina General Assembly'] }),
})

export type Chamber = Schema.Schema.Type<typeof ChamberSchema>

export const CommitteeClassificationSchema = Schema.Literals([
  'committee',
  'subcommittee',
]).annotate({ description: 'An enumeration.' })

export type CommitteeClassification = Schema.Schema.Type<typeof CommitteeClassificationSchema>

export const CommitteeMembershipSchema = Schema.Struct({
  person: Schema.optionalKey(CompactPersonSchema),
  person_name: Schema.String,
  role: Schema.String,
})

export type CommitteeMembership = Schema.Schema.Type<typeof CommitteeMembershipSchema>

export const CommitteeSchema = Schema.Struct({
  classification: CommitteeClassificationSchema,
  extras: Schema.Struct({}).annotate({ jsonSchemaExamples: [{ room: 'Room 4B' }] }),
  id: Schema.String.annotate({
    jsonSchemaExamples: ['ocd-organization/aabbbbcc-dddd-eeee-ffff-0123456789ab'],
  }),
  links: Schema.optionalKey(Schema.Array(LinkSchema)),
  memberships: Schema.optionalKey(Schema.Array(CommitteeMembershipSchema)),
  name: Schema.String.annotate({ jsonSchemaExamples: ['Health & Public Services'] }),
  other_names: Schema.optionalKey(Schema.Array(AltNameSchema)),
  parent_id: Schema.String.annotate({
    jsonSchemaExamples: ['ocd-organization/aabbbbcc-dddd-eeee-ffff-999988887777'],
  }),
  sources: Schema.optionalKey(Schema.Array(LinkSchema)),
})

export type Committee = Schema.Schema.Type<typeof CommitteeSchema>

export const CommitteeIncludeSchema = Schema.Literals(['memberships', 'links', 'sources']).annotate(
  { description: 'An enumeration.' },
)

export type CommitteeInclude = Schema.Schema.Type<typeof CommitteeIncludeSchema>

export const CommitteeListSchema = Schema.Struct({
  pagination: PaginationMetaSchema,
  results: Schema.Array(CommitteeSchema),
})

export type CommitteeList = Schema.Schema.Type<typeof CommitteeListSchema>

export const CompactBillSchema = Schema.Struct({
  id: Schema.String.annotate({
    jsonSchemaExamples: ['ocd-bill/12345678-0000-1111-2222-333344445555'],
  }),
  identifier: Schema.String,
  session: Schema.String,
  title: Schema.String,
})

export type CompactBill = Schema.Schema.Type<typeof CompactBillSchema>

export const CompactVoteEventSchema = Schema.Struct({
  id: Schema.String.annotate({
    jsonSchemaExamples: ['ocd-vote/12345678-0000-1111-2222-333344445555'],
  }),
  motion_text: Schema.String.annotate({ jsonSchemaExamples: ['Shall the bill be passed?'] }),
})

export type CompactVoteEvent = Schema.Schema.Type<typeof CompactVoteEventSchema>

export const DataExportSchema = Schema.Struct({
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  data_type: Schema.String,
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  url: Schema.String,
})

export type DataExport = Schema.Schema.Type<typeof DataExportSchema>

export const EventMediaSchema = Schema.Struct({
  classification: Schema.String,
  date: Schema.String,
  links: Schema.Array(LinkSchema),
  note: Schema.String,
  offset: Schema.Number.check(Schema.isInt()),
})

export type EventMedia = Schema.Schema.Type<typeof EventMediaSchema>

export const EventRelatedEntitySchema = Schema.Struct({
  bill: Schema.optionalKey(CompactBillSchema),
  entity_type: Schema.String.annotate({ jsonSchemaExamples: ['person'] }),
  name: Schema.String.annotate({ jsonSchemaExamples: ['JONES'] }),
  note: Schema.String,
  organization: Schema.optionalKey(OrganizationSchema),
  person: Schema.optionalKey(CompactPersonSchema),
  vote: Schema.optionalKey(CompactVoteEventSchema),
})

export type EventRelatedEntity = Schema.Schema.Type<typeof EventRelatedEntitySchema>

export const EventAgendaItemSchema = Schema.Struct({
  classification: Schema.Array(Schema.String),
  description: Schema.String,
  extras: Schema.Struct({}),
  media: Schema.Array(EventMediaSchema),
  notes: Schema.Array(Schema.String),
  order: Schema.Number.check(Schema.isInt()),
  related_entities: Schema.Array(EventRelatedEntitySchema),
  subjects: Schema.Array(Schema.String),
})

export type EventAgendaItem = Schema.Schema.Type<typeof EventAgendaItemSchema>

export const EventDocumentSchema = Schema.Struct({
  classification: Schema.String,
  date: Schema.String,
  links: Schema.Array(LinkSchema),
  note: Schema.String,
})

export type EventDocument = Schema.Schema.Type<typeof EventDocumentSchema>

export const EventLocationSchema = Schema.Struct({ name: Schema.String, url: Schema.String })

export type EventLocation = Schema.Schema.Type<typeof EventLocationSchema>

export const EventParticipantSchema = Schema.Struct({
  entity_type: Schema.String.annotate({ jsonSchemaExamples: ['person'] }),
  name: Schema.String.annotate({ jsonSchemaExamples: ['JONES'] }),
  note: Schema.String,
  organization: Schema.optionalKey(OrganizationSchema),
  person: Schema.optionalKey(CompactPersonSchema),
})

export type EventParticipant = Schema.Schema.Type<typeof EventParticipantSchema>

export const EventSchema = Schema.Struct({
  agenda: Schema.optionalKey(Schema.Array(EventAgendaItemSchema)),
  all_day: Schema.Boolean,
  classification: Schema.String,
  deleted: Schema.Boolean,
  description: Schema.String,
  documents: Schema.optionalKey(Schema.Array(EventDocumentSchema)),
  end_date: Schema.String,
  id: Schema.String,
  jurisdiction: CompactJurisdictionSchema,
  links: Schema.optionalKey(Schema.Array(LinkSchema)),
  location: Schema.optionalKey(EventLocationSchema),
  media: Schema.optionalKey(Schema.Array(EventMediaSchema)),
  name: Schema.String,
  participants: Schema.optionalKey(Schema.Array(EventParticipantSchema)),
  sources: Schema.optionalKey(Schema.Array(LinkSchema)),
  start_date: Schema.String,
  status: Schema.String,
  upstream_id: Schema.String,
})

export type Event = Schema.Schema.Type<typeof EventSchema>

export const EventIncludeSchema = Schema.Literals([
  'links',
  'sources',
  'media',
  'documents',
  'participants',
  'agenda',
]).annotate({ description: 'An enumeration.' })

export type EventInclude = Schema.Schema.Type<typeof EventIncludeSchema>

export const EventListSchema = Schema.Struct({
  pagination: PaginationMetaSchema,
  results: Schema.Array(EventSchema),
})

export type EventList = Schema.Schema.Type<typeof EventListSchema>

export const ValidationErrorSchema = Schema.Struct({
  loc: Schema.Array(Schema.Union([Schema.String, Schema.Number.check(Schema.isInt())])),
  msg: Schema.String,
  type: Schema.String,
})

export type ValidationError = Schema.Schema.Type<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = Schema.Struct({
  detail: Schema.optionalKey(Schema.Array(ValidationErrorSchema)),
})

export type HTTPValidationError = Schema.Schema.Type<typeof HTTPValidationErrorSchema>

export const RunPlanSchema = Schema.Struct({
  end_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  start_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  success: Schema.Boolean,
})

export type RunPlan = Schema.Schema.Type<typeof RunPlanSchema>

export const LegislativeSessionSchema = Schema.Struct({
  classification: Schema.String,
  downloads: Schema.optionalKey(Schema.Array(DataExportSchema)),
  end_date: Schema.String,
  identifier: Schema.String,
  name: Schema.String,
  start_date: Schema.String,
})

export type LegislativeSession = Schema.Schema.Type<typeof LegislativeSessionSchema>

export const JurisdictionSchema = Schema.Struct({
  classification: JurisdictionClassificationSchema.annotate({ jsonSchemaExamples: ['state'] }),
  division_id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    jsonSchemaExamples: ['ocd-division/country:us/state:nc'],
  }),
  id: Schema.String.annotate({
    jsonSchemaExamples: ['ocd-jurisdiction/country:us/state:nc/government'],
  }),
  latest_bill_update: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  latest_people_update: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  latest_runs: Schema.optionalKey(Schema.Array(RunPlanSchema)),
  legislative_sessions: Schema.optionalKey(Schema.Array(LegislativeSessionSchema)),
  name: Schema.String.annotate({ jsonSchemaExamples: ['North Carolina'] }),
  organizations: Schema.optionalKey(Schema.Array(ChamberSchema)),
  url: Schema.String.annotate({ jsonSchemaExamples: ['https://nc.gov'] }),
})

export type Jurisdiction = Schema.Schema.Type<typeof JurisdictionSchema>

export const JurisdictionIncludeSchema = Schema.Literals([
  'organizations',
  'legislative_sessions',
  'latest_runs',
]).annotate({ description: 'An enumeration.' })

export type JurisdictionInclude = Schema.Schema.Type<typeof JurisdictionIncludeSchema>

export const JurisdictionListSchema = Schema.Struct({
  pagination: PaginationMetaSchema,
  results: Schema.Array(JurisdictionSchema),
})

export type JurisdictionList = Schema.Schema.Type<typeof JurisdictionListSchema>

export const OfficeSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['212 Maple Lane; Raleigh NC; 27526'] }),
  ),
  classification: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['capitol'] })),
  fax: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['919-555-1234'] })),
  name: Schema.String.annotate({ jsonSchemaExamples: ['District Office'] }),
  voice: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['919-555-0064'] })),
})

export type Office = Schema.Schema.Type<typeof OfficeSchema>

export const PersonSchema = Schema.Struct({
  birth_date: Schema.String.annotate({ jsonSchemaExamples: ['1960-05-04'] }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  current_role: Schema.optionalKey(CurrentRoleSchema),
  death_date: Schema.String.annotate({ jsonSchemaExamples: ['2019-04-10'] }),
  email: Schema.String.annotate({ jsonSchemaExamples: ['aperson@example.com'] }),
  extras: Schema.Struct({}).annotate({ jsonSchemaExamples: [{ profession: 'Doctor' }] }),
  family_name: Schema.String.annotate({ jsonSchemaExamples: ['Augusta'] }),
  gender: Schema.String.annotate({ jsonSchemaExamples: ['female'] }),
  given_name: Schema.String.annotate({ jsonSchemaExamples: ['Angela'] }),
  id: Schema.String.annotate({
    jsonSchemaExamples: ['ocd-person/adb58f21-f2fd-4830-85b6-f490b0867d14'],
  }),
  image: Schema.String.annotate({ jsonSchemaExamples: ['https://example.com/ncimg/3.png'] }),
  jurisdiction: CompactJurisdictionSchema,
  links: Schema.optionalKey(Schema.Array(LinkSchema)),
  name: Schema.String.annotate({ jsonSchemaExamples: ['Angela Augusta'] }),
  offices: Schema.optionalKey(Schema.Array(OfficeSchema)),
  openstates_url: Schema.String.annotate({
    jsonSchemaExamples: ['https://openstates.org/person/amos-l-quick-iii-28NRPPfJA6FGVl9RrjpKjl/'],
  }),
  other_identifiers: Schema.optionalKey(Schema.Array(AltIdentifierSchema)),
  other_names: Schema.optionalKey(Schema.Array(AltNameSchema)),
  party: Schema.String.annotate({ jsonSchemaExamples: ['Democratic'] }),
  sources: Schema.optionalKey(Schema.Array(LinkSchema)),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type Person = Schema.Schema.Type<typeof PersonSchema>

export const PersonIncludeSchema = Schema.Literals([
  'other_names',
  'other_identifiers',
  'links',
  'sources',
  'offices',
]).annotate({ description: 'An enumeration.' })

export type PersonInclude = Schema.Schema.Type<typeof PersonIncludeSchema>

export const PersonListSchema = Schema.Struct({
  pagination: PaginationMetaSchema,
  results: Schema.Array(PersonSchema),
})

export type PersonList = Schema.Schema.Type<typeof PersonListSchema>

export const getBillsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      jurisdiction: Schema.optionalKey(
        Schema.String.annotate({ description: 'Filter by jurisdiction name or ID.' }),
      ),
      session: Schema.optionalKey(
        Schema.String.annotate({ description: 'Filter by session identifier.' }),
      ),
      chamber: Schema.optionalKey(
        Schema.String.annotate({ description: 'Filter by chamber of origination.' }),
      ),
      identifier: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
        .annotate({ description: 'Filter to only include bills with this identifier.' }),
      classification: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Filter by classification, e.g. bill or resolution',
        }),
      ),
      subject: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
        .annotate({ description: 'Filter by one or more subjects.' }),
      updated_since: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Filter to only include bills with updates since a given date.',
        }),
      ),
      created_since: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Filter to only include bills created since a given date.',
        }),
      ),
      action_since: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Filter to only include bills with an action since a given date.',
        }),
      ),
      sort: BillSortOptionSchema.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('updated_desc')),
      ).annotate({ description: 'Desired sort order for bill results.' }),
      sponsor: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Filter to only include bills sponsored by a given name or person ID.',
        }),
      ),
      sponsor_classification: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Filter matched sponsors to only include particular types of sponsorships.',
        }),
      ),
      q: Schema.optionalKey(
        Schema.String.annotate({ description: 'Filter by full text search term.' }),
      ),
      include: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(BillIncludeSchema)),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
        .annotate({ description: 'Additional information to include in response.' }),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      apikey: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(BillListSchema),
})

export const getBillsOcdBillOpenstatesBillIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ openstates_bill_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(BillIncludeSchema)),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
      apikey: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(BillSchema),
})

export const getBillsJurisdictionSessionBillIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ jurisdiction: Schema.String, session: Schema.String, bill_id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(BillIncludeSchema)),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
      apikey: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(BillSchema),
})

export const getCommitteesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      jurisdiction: Schema.optionalKey(
        Schema.String.annotate({ description: 'Filter by jurisdiction name or ID.' }),
      ),
      classification: Schema.optionalKey(CommitteeClassificationSchema),
      parent: Schema.optionalKey(
        Schema.String.annotate({ description: 'ocd-organization ID of parent committee.' }),
      ),
      chamber: Schema.optionalKey(
        OrgClassificationSchema.annotate({
          description: 'Chamber of committee, generally upper or lower.',
        }),
      ),
      include: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(CommitteeIncludeSchema)),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
        .annotate({ description: 'Additional includes for the Committee response.' }),
      apikey: Schema.optionalKey(Schema.String),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(CommitteeListSchema),
})

export const getCommitteesCommitteeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ committee_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(CommitteeIncludeSchema)),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
        .annotate({ description: 'Additional includes for the Committee response.' }),
      apikey: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(CommitteeSchema),
})

export const getEventsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      jurisdiction: Schema.optionalKey(
        Schema.String.annotate({ description: 'Filter by jurisdiction name or ID.' }),
      ),
      deleted: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({ description: 'Return events marked as deleted?' }),
      before: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Limit results to those starting before a given datetime.',
        }),
      ),
      after: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Limit results to those starting before a given datetime.',
        }),
      ),
      require_bills: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({ description: 'Limit results to events with associated bills.' }),
      include: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(EventIncludeSchema)),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
        .annotate({ description: 'Additional includes for the Event response.' }),
      apikey: Schema.optionalKey(Schema.String),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(EventListSchema),
})

export const getEventsEventIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ event_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(EventIncludeSchema)),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
        .annotate({ description: 'Additional includes for the Event response.' }),
      apikey: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(EventSchema),
})

export const getJurisdictionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      classification: Schema.optionalKey(
        JurisdictionClassificationSchema.annotate({
          description: 'Filter returned jurisdictions by type.',
        }),
      ),
      include: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(JurisdictionIncludeSchema)),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
        .annotate({ description: 'Additional information to include in response.' }),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(52))),
      apikey: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(JurisdictionListSchema),
})

export const getJurisdictionsJurisdictionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jurisdiction_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(JurisdictionIncludeSchema)),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
        .annotate({ description: 'Additional includes for the Jurisdiction response.' }),
      apikey: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(JurisdictionSchema),
})

export const getMetricsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getPeopleHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      jurisdiction: Schema.optionalKey(
        Schema.String.annotate({ description: 'Filter by jurisdiction name or id.' }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({ description: 'Filter by name, case-insensitive match.' }),
      ),
      id: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
        .annotate({
          description: 'Filter by id, can be specified multiple times for multiple people.',
        }),
      org_classification: Schema.optionalKey(
        OrgClassificationSchema.annotate({ description: 'Filter by current role.' }),
      ),
      district: Schema.optionalKey(
        Schema.String.annotate({ description: 'Filter by district name.' }),
      ),
      include: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(PersonIncludeSchema)),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
        .annotate({ description: 'Additional information to include in response.' }),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      apikey: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(PersonListSchema),
})

export const getPeopleGeoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      lat: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ description: 'Latitude of point.' }),
      lng: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ description: 'Longitude of point.' }),
      include: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(PersonIncludeSchema)),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
        .annotate({ description: 'Additional information to include in the response.' }),
      apikey: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(PersonListSchema),
})
