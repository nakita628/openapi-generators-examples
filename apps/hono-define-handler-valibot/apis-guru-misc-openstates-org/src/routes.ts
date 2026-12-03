import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AltIdentifierSchema = v.object({
  identifier: v.pipe(v.string(), v.metadata({ examples: ['NCL000123'] })),
  scheme: v.pipe(v.string(), v.metadata({ examples: ['legacy_openstates'] })),
})

export type AltIdentifier = v.InferOutput<typeof AltIdentifierSchema>

export const AltNameSchema = v.object({
  name: v.pipe(v.string(), v.metadata({ examples: ['Auggie'] })),
  note: v.pipe(v.string(), v.metadata({ examples: ['nickname'] })),
})

export type AltName = v.InferOutput<typeof AltNameSchema>

export const BillAbstractSchema = v.object({
  abstract: v.pipe(
    v.string(),
    v.metadata({ examples: ['This bill designates a new state arachnid.'] }),
  ),
  note: v.pipe(v.string(), v.metadata({ examples: ['house abstract'] })),
})

export type BillAbstract = v.InferOutput<typeof BillAbstractSchema>

export const OrganizationSchema = v.object({
  classification: v.pipe(v.string(), v.metadata({ examples: ['legislature'] })),
  id: v.pipe(
    v.string(),
    v.metadata({ examples: ['ocd-organization/32aab083-d7a0-44e0-9b95-a7790c542605'] }),
  ),
  name: v.pipe(v.string(), v.metadata({ examples: ['North Carolina General Assembly'] })),
})

export type Organization = v.InferOutput<typeof OrganizationSchema>

export const BillActionSchema = v.object({
  classification: v.pipe(v.array(v.string()), v.metadata({ examples: [['passed']] })),
  date: v.pipe(v.string(), v.metadata({ examples: ['2020-03-14'] })),
  description: v.pipe(v.string(), v.metadata({ examples: ['Passed 1st Reading'] })),
  order: v.pipe(v.number(), v.integer()),
  organization: OrganizationSchema,
})

export type BillAction = v.InferOutput<typeof BillActionSchema>

export const BillDocumentLinkSchema = v.object({
  media_type: v.pipe(v.string(), v.metadata({ examples: ['application/pdf'] })),
  url: v.pipe(v.string(), v.metadata({ examples: ['https://example.com/doc.pdf'] })),
})

export type BillDocumentLink = v.InferOutput<typeof BillDocumentLinkSchema>

export const BillDocumentOrVersionSchema = v.object({
  date: v.pipe(v.string(), v.metadata({ examples: ['2020-10-01'] })),
  links: v.array(BillDocumentLinkSchema),
  note: v.pipe(v.string(), v.metadata({ examples: ['Latest Version'] })),
})

export type BillDocumentOrVersion = v.InferOutput<typeof BillDocumentOrVersionSchema>

export const JurisdictionClassificationSchema = v.pipe(
  v.picklist(['state', 'municipality', 'country']),
  v.description('An enumeration.'),
)

export type JurisdictionClassification = v.InferOutput<typeof JurisdictionClassificationSchema>

export const CompactJurisdictionSchema = v.object({
  classification: v.pipe(JurisdictionClassificationSchema, v.metadata({ examples: ['state'] })),
  id: v.pipe(
    v.string(),
    v.metadata({ examples: ['ocd-jurisdiction/country:us/state:nc/government'] }),
  ),
  name: v.pipe(v.string(), v.metadata({ examples: ['North Carolina'] })),
})

export type CompactJurisdiction = v.InferOutput<typeof CompactJurisdictionSchema>

export const BillIdentifierSchema = v.object({
  identifier: v.pipe(v.string(), v.metadata({ examples: ['HB 74'] })),
})

export type BillIdentifier = v.InferOutput<typeof BillIdentifierSchema>

export const BillTitleSchema = v.object({
  note: v.pipe(v.string(), v.metadata({ examples: ['short title'] })),
  title: v.pipe(
    v.string(),
    v.metadata({ examples: ['Designating the scorpion as the state arachnid.'] }),
  ),
})

export type BillTitle = v.InferOutput<typeof BillTitleSchema>

export const RelatedBillSchema = v.object({
  identifier: v.pipe(v.string(), v.metadata({ examples: ['HB 123'] })),
  legislative_session: v.pipe(v.string(), v.metadata({ examples: ['2022S1'] })),
  relation_type: v.pipe(v.string(), v.metadata({ examples: ['companion'] })),
})

export type RelatedBill = v.InferOutput<typeof RelatedBillSchema>

export const LinkSchema = v.object({
  note: v.pipe(v.string(), v.metadata({ examples: ['homepage'] })),
  url: v.pipe(v.string(), v.metadata({ examples: ['https://example.com/'] })),
})

export type Link = v.InferOutput<typeof LinkSchema>

export const OrgClassificationSchema = v.pipe(
  v.picklist(['legislature', 'executive', 'lower', 'upper', 'government']),
  v.description('An enumeration.'),
)

export type OrgClassification = v.InferOutput<typeof OrgClassificationSchema>

export const CurrentRoleSchema = v.object({
  district: v.pipe(
    v.optional(v.union([v.string(), v.pipe(v.number(), v.integer())]), ''),
    v.metadata({ examples: [3] }),
  ),
  division_id: v.pipe(
    v.optional(v.string(), ''),
    v.metadata({ examples: ['ocd-division/country:us/state:nc/sldu:3'] }),
  ),
  org_classification: v.pipe(OrgClassificationSchema, v.metadata({ examples: ['upper'] })),
  title: v.pipe(v.string(), v.metadata({ examples: ['Senator'] })),
})

export type CurrentRole = v.InferOutput<typeof CurrentRoleSchema>

export const CompactPersonSchema = v.object({
  current_role: v.optional(CurrentRoleSchema),
  id: v.pipe(
    v.string(),
    v.metadata({ examples: ['ocd-person/adb58f21-f2fd-4830-85b6-f490b0867d14'] }),
  ),
  name: v.pipe(v.string(), v.metadata({ examples: ['Angela Augusta'] })),
  party: v.pipe(v.string(), v.metadata({ examples: ['Democratic'] })),
})

export type CompactPerson = v.InferOutput<typeof CompactPersonSchema>

export const BillSponsorshipSchema = v.object({
  classification: v.pipe(v.string(), v.metadata({ examples: ['primary'] })),
  entity_type: v.pipe(v.string(), v.metadata({ examples: ['person'] })),
  name: v.pipe(v.string(), v.metadata({ examples: ['JONES'] })),
  organization: v.optional(OrganizationSchema),
  person: v.optional(CompactPersonSchema),
  primary: v.boolean(),
})

export type BillSponsorship = v.InferOutput<typeof BillSponsorshipSchema>

export const VoteCountSchema = v.object({
  option: v.pipe(v.string(), v.metadata({ examples: ['yes'] })),
  value: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [48] })),
})

export type VoteCount = v.InferOutput<typeof VoteCountSchema>

export const PersonVoteSchema = v.object({
  option: v.pipe(v.string(), v.metadata({ examples: ['no'] })),
  voter: v.optional(CompactPersonSchema),
  voter_name: v.pipe(v.string(), v.metadata({ examples: ['Wu'] })),
})

export type PersonVote = v.InferOutput<typeof PersonVoteSchema>

export const VoteEventSchema = v.object({
  counts: v.array(VoteCountSchema),
  extras: v.object({}),
  id: v.string(),
  identifier: v.pipe(v.string(), v.metadata({ examples: ['HV #3312'] })),
  motion_classification: v.pipe(
    v.optional(v.array(v.string()), []),
    v.metadata({ examples: [['passage']] }),
  ),
  motion_text: v.pipe(v.string(), v.metadata({ examples: ['Shall the bill be passed?'] })),
  organization: OrganizationSchema,
  result: v.pipe(v.string(), v.metadata({ examples: ['pass'] })),
  sources: v.array(LinkSchema),
  start_date: v.pipe(v.string(), v.metadata({ examples: ['2020-09-18'] })),
  votes: v.array(PersonVoteSchema),
})

export type VoteEvent = v.InferOutput<typeof VoteEventSchema>

export const BillSchema = v.object({
  abstracts: v.optional(v.array(BillAbstractSchema)),
  actions: v.optional(v.array(BillActionSchema)),
  classification: v.pipe(
    v.optional(v.array(v.string()), []),
    v.metadata({ examples: [['resolution']] }),
  ),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  documents: v.optional(v.array(BillDocumentOrVersionSchema)),
  extras: v.pipe(v.optional(v.object({}), {}), v.metadata({ examples: [{}] })),
  first_action_date: v.pipe(v.optional(v.string(), ''), v.metadata({ examples: ['2020-01-01'] })),
  from_organization: OrganizationSchema,
  id: v.pipe(
    v.string(),
    v.metadata({ examples: ['ocd-bill/f0049138-1ad8-4506-a2a4-f4dd1251bbba'] }),
  ),
  identifier: v.pipe(v.string(), v.metadata({ examples: ['SB 113'] })),
  jurisdiction: CompactJurisdictionSchema,
  latest_action_date: v.pipe(v.optional(v.string(), ''), v.metadata({ examples: ['2020-02-01'] })),
  latest_action_description: v.pipe(
    v.optional(v.string(), ''),
    v.metadata({ examples: ['Introduced in House'] }),
  ),
  latest_passage_date: v.pipe(v.optional(v.string(), ''), v.metadata({ examples: ['2020-03-01'] })),
  openstates_url: v.pipe(
    v.string(),
    v.metadata({ examples: ['https://openstates.org/nc/bills/2019/HB1105/'] }),
  ),
  other_identifiers: v.optional(v.array(BillIdentifierSchema)),
  other_titles: v.optional(v.array(BillTitleSchema)),
  related_bills: v.optional(v.array(RelatedBillSchema)),
  session: v.pipe(v.string(), v.metadata({ examples: ['2020'] })),
  sources: v.optional(v.array(LinkSchema)),
  sponsorships: v.optional(v.array(BillSponsorshipSchema)),
  subject: v.pipe(
    v.optional(v.array(v.string()), []),
    v.metadata({ examples: [['SCORPIONS', 'SYMBOLS']] }),
  ),
  title: v.pipe(v.string(), v.metadata({ examples: ['Adopting a State Scorpion'] })),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  versions: v.optional(v.array(BillDocumentOrVersionSchema)),
  votes: v.optional(v.array(VoteEventSchema)),
})

export type Bill = v.InferOutput<typeof BillSchema>

export const BillIncludeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('An enumeration.'),
)

export type BillInclude = v.InferOutput<typeof BillIncludeSchema>

export const PaginationMetaSchema = v.object({
  max_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3] })),
  page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
  per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
  total_items: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [52] })),
})

export type PaginationMeta = v.InferOutput<typeof PaginationMetaSchema>

export const BillListSchema = v.object({
  pagination: PaginationMetaSchema,
  results: v.array(BillSchema),
})

export type BillList = v.InferOutput<typeof BillListSchema>

export const BillSortOptionSchema = v.pipe(
  v.picklist([
    'updated_asc',
    'updated_desc',
    'first_action_asc',
    'first_action_desc',
    'latest_action_asc',
    'latest_action_desc',
  ]),
  v.description('An enumeration.'),
)

export type BillSortOption = v.InferOutput<typeof BillSortOptionSchema>

export const PostSchema = v.object({
  division_id: v.pipe(
    v.string(),
    v.metadata({ examples: ['ocd-division/country:us/state:mn/sldu:4'] }),
  ),
  label: v.pipe(v.string(), v.metadata({ examples: ['2'] })),
  maximum_memberships: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
  role: v.pipe(v.string(), v.metadata({ examples: ['Senator'] })),
})

export type Post = v.InferOutput<typeof PostSchema>

export const ChamberSchema = v.object({
  classification: v.pipe(v.string(), v.metadata({ examples: ['legislature'] })),
  districts: v.optional(v.array(PostSchema)),
  id: v.pipe(
    v.string(),
    v.metadata({ examples: ['ocd-organization/32aab083-d7a0-44e0-9b95-a7790c542605'] }),
  ),
  name: v.pipe(v.string(), v.metadata({ examples: ['North Carolina General Assembly'] })),
})

export type Chamber = v.InferOutput<typeof ChamberSchema>

export const CommitteeClassificationSchema = v.pipe(
  v.picklist(['committee', 'subcommittee']),
  v.description('An enumeration.'),
)

export type CommitteeClassification = v.InferOutput<typeof CommitteeClassificationSchema>

export const CommitteeMembershipSchema = v.object({
  person: v.optional(CompactPersonSchema),
  person_name: v.string(),
  role: v.string(),
})

export type CommitteeMembership = v.InferOutput<typeof CommitteeMembershipSchema>

export const CommitteeSchema = v.object({
  classification: CommitteeClassificationSchema,
  extras: v.pipe(v.object({}), v.metadata({ examples: [{ room: 'Room 4B' }] })),
  id: v.pipe(
    v.string(),
    v.metadata({ examples: ['ocd-organization/aabbbbcc-dddd-eeee-ffff-0123456789ab'] }),
  ),
  links: v.optional(v.array(LinkSchema)),
  memberships: v.optional(v.array(CommitteeMembershipSchema)),
  name: v.pipe(v.string(), v.metadata({ examples: ['Health & Public Services'] })),
  other_names: v.optional(v.array(AltNameSchema)),
  parent_id: v.pipe(
    v.string(),
    v.metadata({ examples: ['ocd-organization/aabbbbcc-dddd-eeee-ffff-999988887777'] }),
  ),
  sources: v.optional(v.array(LinkSchema)),
})

export type Committee = v.InferOutput<typeof CommitteeSchema>

export const CommitteeIncludeSchema = v.pipe(
  v.picklist(['memberships', 'links', 'sources']),
  v.description('An enumeration.'),
)

export type CommitteeInclude = v.InferOutput<typeof CommitteeIncludeSchema>

export const CommitteeListSchema = v.object({
  pagination: PaginationMetaSchema,
  results: v.array(CommitteeSchema),
})

export type CommitteeList = v.InferOutput<typeof CommitteeListSchema>

export const CompactBillSchema = v.object({
  id: v.pipe(
    v.string(),
    v.metadata({ examples: ['ocd-bill/12345678-0000-1111-2222-333344445555'] }),
  ),
  identifier: v.string(),
  session: v.string(),
  title: v.string(),
})

export type CompactBill = v.InferOutput<typeof CompactBillSchema>

export const CompactVoteEventSchema = v.object({
  id: v.pipe(
    v.string(),
    v.metadata({ examples: ['ocd-vote/12345678-0000-1111-2222-333344445555'] }),
  ),
  motion_text: v.pipe(v.string(), v.metadata({ examples: ['Shall the bill be passed?'] })),
})

export type CompactVoteEvent = v.InferOutput<typeof CompactVoteEventSchema>

export const DataExportSchema = v.object({
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  data_type: v.string(),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  url: v.string(),
})

export type DataExport = v.InferOutput<typeof DataExportSchema>

export const EventMediaSchema = v.object({
  classification: v.string(),
  date: v.string(),
  links: v.array(LinkSchema),
  note: v.string(),
  offset: v.pipe(v.number(), v.integer()),
})

export type EventMedia = v.InferOutput<typeof EventMediaSchema>

export const EventRelatedEntitySchema = v.object({
  bill: v.optional(CompactBillSchema),
  entity_type: v.pipe(v.string(), v.metadata({ examples: ['person'] })),
  name: v.pipe(v.string(), v.metadata({ examples: ['JONES'] })),
  note: v.string(),
  organization: v.optional(OrganizationSchema),
  person: v.optional(CompactPersonSchema),
  vote: v.optional(CompactVoteEventSchema),
})

export type EventRelatedEntity = v.InferOutput<typeof EventRelatedEntitySchema>

export const EventAgendaItemSchema = v.object({
  classification: v.array(v.string()),
  description: v.string(),
  extras: v.object({}),
  media: v.array(EventMediaSchema),
  notes: v.array(v.string()),
  order: v.pipe(v.number(), v.integer()),
  related_entities: v.array(EventRelatedEntitySchema),
  subjects: v.array(v.string()),
})

export type EventAgendaItem = v.InferOutput<typeof EventAgendaItemSchema>

export const EventDocumentSchema = v.object({
  classification: v.string(),
  date: v.string(),
  links: v.array(LinkSchema),
  note: v.string(),
})

export type EventDocument = v.InferOutput<typeof EventDocumentSchema>

export const EventLocationSchema = v.object({ name: v.string(), url: v.string() })

export type EventLocation = v.InferOutput<typeof EventLocationSchema>

export const EventParticipantSchema = v.object({
  entity_type: v.pipe(v.string(), v.metadata({ examples: ['person'] })),
  name: v.pipe(v.string(), v.metadata({ examples: ['JONES'] })),
  note: v.string(),
  organization: v.optional(OrganizationSchema),
  person: v.optional(CompactPersonSchema),
})

export type EventParticipant = v.InferOutput<typeof EventParticipantSchema>

export const EventSchema = v.object({
  agenda: v.optional(v.array(EventAgendaItemSchema)),
  all_day: v.boolean(),
  classification: v.string(),
  deleted: v.boolean(),
  description: v.string(),
  documents: v.optional(v.array(EventDocumentSchema)),
  end_date: v.string(),
  id: v.string(),
  jurisdiction: CompactJurisdictionSchema,
  links: v.optional(v.array(LinkSchema)),
  location: v.optional(EventLocationSchema),
  media: v.optional(v.array(EventMediaSchema)),
  name: v.string(),
  participants: v.optional(v.array(EventParticipantSchema)),
  sources: v.optional(v.array(LinkSchema)),
  start_date: v.string(),
  status: v.string(),
  upstream_id: v.string(),
})

export type Event = v.InferOutput<typeof EventSchema>

export const EventIncludeSchema = v.pipe(
  v.picklist(['links', 'sources', 'media', 'documents', 'participants', 'agenda']),
  v.description('An enumeration.'),
)

export type EventInclude = v.InferOutput<typeof EventIncludeSchema>

export const EventListSchema = v.object({
  pagination: PaginationMetaSchema,
  results: v.array(EventSchema),
})

export type EventList = v.InferOutput<typeof EventListSchema>

export const ValidationErrorSchema = v.object({
  loc: v.array(v.union([v.string(), v.pipe(v.number(), v.integer())])),
  msg: v.string(),
  type: v.string(),
})

export type ValidationError = v.InferOutput<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = v.partial(
  v.object({ detail: v.array(ValidationErrorSchema) }),
)

export type HTTPValidationError = v.InferOutput<typeof HTTPValidationErrorSchema>

export const RunPlanSchema = v.object({
  end_time: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  start_time: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  success: v.boolean(),
})

export type RunPlan = v.InferOutput<typeof RunPlanSchema>

export const LegislativeSessionSchema = v.object({
  classification: v.string(),
  downloads: v.optional(v.array(DataExportSchema)),
  end_date: v.string(),
  identifier: v.string(),
  name: v.string(),
  start_date: v.string(),
})

export type LegislativeSession = v.InferOutput<typeof LegislativeSessionSchema>

export const JurisdictionSchema = v.object({
  classification: v.pipe(JurisdictionClassificationSchema, v.metadata({ examples: ['state'] })),
  division_id: v.pipe(
    v.optional(v.string(), ''),
    v.metadata({ examples: ['ocd-division/country:us/state:nc'] }),
  ),
  id: v.pipe(
    v.string(),
    v.metadata({ examples: ['ocd-jurisdiction/country:us/state:nc/government'] }),
  ),
  latest_bill_update: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  latest_people_update: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  latest_runs: v.optional(v.array(RunPlanSchema)),
  legislative_sessions: v.optional(v.array(LegislativeSessionSchema)),
  name: v.pipe(v.string(), v.metadata({ examples: ['North Carolina'] })),
  organizations: v.optional(v.array(ChamberSchema)),
  url: v.pipe(v.string(), v.metadata({ examples: ['https://nc.gov'] })),
})

export type Jurisdiction = v.InferOutput<typeof JurisdictionSchema>

export const JurisdictionIncludeSchema = v.pipe(
  v.picklist(['organizations', 'legislative_sessions', 'latest_runs']),
  v.description('An enumeration.'),
)

export type JurisdictionInclude = v.InferOutput<typeof JurisdictionIncludeSchema>

export const JurisdictionListSchema = v.object({
  pagination: PaginationMetaSchema,
  results: v.array(JurisdictionSchema),
})

export type JurisdictionList = v.InferOutput<typeof JurisdictionListSchema>

export const OfficeSchema = v.object({
  address: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['212 Maple Lane; Raleigh NC; 27526'] })),
  ),
  classification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['capitol'] }))),
  fax: v.optional(v.pipe(v.string(), v.metadata({ examples: ['919-555-1234'] }))),
  name: v.pipe(v.string(), v.metadata({ examples: ['District Office'] })),
  voice: v.optional(v.pipe(v.string(), v.metadata({ examples: ['919-555-0064'] }))),
})

export type Office = v.InferOutput<typeof OfficeSchema>

export const PersonSchema = v.object({
  birth_date: v.pipe(v.string(), v.metadata({ examples: ['1960-05-04'] })),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  current_role: v.optional(CurrentRoleSchema),
  death_date: v.pipe(v.string(), v.metadata({ examples: ['2019-04-10'] })),
  email: v.pipe(v.string(), v.metadata({ examples: ['aperson@example.com'] })),
  extras: v.pipe(v.object({}), v.metadata({ examples: [{ profession: 'Doctor' }] })),
  family_name: v.pipe(v.string(), v.metadata({ examples: ['Augusta'] })),
  gender: v.pipe(v.string(), v.metadata({ examples: ['female'] })),
  given_name: v.pipe(v.string(), v.metadata({ examples: ['Angela'] })),
  id: v.pipe(
    v.string(),
    v.metadata({ examples: ['ocd-person/adb58f21-f2fd-4830-85b6-f490b0867d14'] }),
  ),
  image: v.pipe(v.string(), v.metadata({ examples: ['https://example.com/ncimg/3.png'] })),
  jurisdiction: CompactJurisdictionSchema,
  links: v.optional(v.array(LinkSchema)),
  name: v.pipe(v.string(), v.metadata({ examples: ['Angela Augusta'] })),
  offices: v.optional(v.array(OfficeSchema)),
  openstates_url: v.pipe(
    v.string(),
    v.metadata({
      examples: ['https://openstates.org/person/amos-l-quick-iii-28NRPPfJA6FGVl9RrjpKjl/'],
    }),
  ),
  other_identifiers: v.optional(v.array(AltIdentifierSchema)),
  other_names: v.optional(v.array(AltNameSchema)),
  party: v.pipe(v.string(), v.metadata({ examples: ['Democratic'] })),
  sources: v.optional(v.array(LinkSchema)),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type Person = v.InferOutput<typeof PersonSchema>

export const PersonIncludeSchema = v.pipe(
  v.picklist(['other_names', 'other_identifiers', 'links', 'sources', 'offices']),
  v.description('An enumeration.'),
)

export type PersonInclude = v.InferOutput<typeof PersonIncludeSchema>

export const PersonListSchema = v.object({
  pagination: PaginationMetaSchema,
  results: v.array(PersonSchema),
})

export type PersonList = v.InferOutput<typeof PersonListSchema>

export const getBillsHandler = defineHandler({
  query: v.object({
    jurisdiction: v.optional(
      v.pipe(v.string(), v.description('Filter by jurisdiction name or ID.')),
    ),
    session: v.optional(v.pipe(v.string(), v.description('Filter by session identifier.'))),
    chamber: v.optional(v.pipe(v.string(), v.description('Filter by chamber of origination.'))),
    identifier: v.pipe(
      v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        [],
      ),
      v.description('Filter to only include bills with this identifier.'),
    ),
    classification: v.optional(
      v.pipe(v.string(), v.description('Filter by classification, e.g. bill or resolution')),
    ),
    subject: v.pipe(
      v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        [],
      ),
      v.description('Filter by one or more subjects.'),
    ),
    updated_since: v.optional(
      v.pipe(
        v.string(),
        v.description('Filter to only include bills with updates since a given date.'),
      ),
    ),
    created_since: v.optional(
      v.pipe(v.string(), v.description('Filter to only include bills created since a given date.')),
    ),
    action_since: v.optional(
      v.pipe(
        v.string(),
        v.description('Filter to only include bills with an action since a given date.'),
      ),
    ),
    sort: v.pipe(
      v.optional(BillSortOptionSchema, 'updated_desc'),
      v.description('Desired sort order for bill results.'),
    ),
    sponsor: v.optional(
      v.pipe(
        v.string(),
        v.description('Filter to only include bills sponsored by a given name or person ID.'),
      ),
    ),
    sponsor_classification: v.optional(
      v.pipe(
        v.string(),
        v.description('Filter matched sponsors to only include particular types of sponsorships.'),
      ),
    ),
    q: v.optional(v.pipe(v.string(), v.description('Filter by full text search term.'))),
    include: v.pipe(
      v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(BillIncludeSchema),
        ),
        [],
      ),
      v.description('Additional information to include in response.'),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    apikey: v.optional(v.string()),
  }),
  header: v.partial(v.object({ 'x-api-key': v.string() })),
  response: BillListSchema,
})

export const getBillsOcdBillOpenstatesBillIdHandler = defineHandler({
  param: v.object({ openstates_bill_id: v.string() }),
  query: v.object({
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(BillIncludeSchema),
      ),
      [],
    ),
    apikey: v.optional(v.string()),
  }),
  header: v.partial(v.object({ 'x-api-key': v.string() })),
  response: BillSchema,
})

export const getBillsJurisdictionSessionBillIdHandler = defineHandler({
  param: v.object({ jurisdiction: v.string(), session: v.string(), bill_id: v.string() }),
  query: v.object({
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(BillIncludeSchema),
      ),
      [],
    ),
    apikey: v.optional(v.string()),
  }),
  header: v.partial(v.object({ 'x-api-key': v.string() })),
  response: BillSchema,
})

export const getCommitteesHandler = defineHandler({
  query: v.object({
    jurisdiction: v.optional(
      v.pipe(v.string(), v.description('Filter by jurisdiction name or ID.')),
    ),
    classification: v.optional(CommitteeClassificationSchema),
    parent: v.optional(
      v.pipe(v.string(), v.description('ocd-organization ID of parent committee.')),
    ),
    chamber: v.optional(
      v.pipe(
        OrgClassificationSchema,
        v.description('Chamber of committee, generally upper or lower.'),
      ),
    ),
    include: v.pipe(
      v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(CommitteeIncludeSchema),
        ),
        [],
      ),
      v.description('Additional includes for the Committee response.'),
    ),
    apikey: v.optional(v.string()),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
  }),
  header: v.partial(v.object({ 'x-api-key': v.string() })),
  response: CommitteeListSchema,
})

export const getCommitteesCommitteeIdHandler = defineHandler({
  param: v.object({ committee_id: v.string() }),
  query: v.object({
    include: v.pipe(
      v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(CommitteeIncludeSchema),
        ),
        [],
      ),
      v.description('Additional includes for the Committee response.'),
    ),
    apikey: v.optional(v.string()),
  }),
  header: v.partial(v.object({ 'x-api-key': v.string() })),
  response: CommitteeSchema,
})

export const getEventsHandler = defineHandler({
  query: v.object({
    jurisdiction: v.optional(
      v.pipe(v.string(), v.description('Filter by jurisdiction name or ID.')),
    ),
    deleted: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description('Return events marked as deleted?'),
    ),
    before: v.optional(
      v.pipe(v.string(), v.description('Limit results to those starting before a given datetime.')),
    ),
    after: v.optional(
      v.pipe(v.string(), v.description('Limit results to those starting before a given datetime.')),
    ),
    require_bills: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description('Limit results to events with associated bills.'),
    ),
    include: v.pipe(
      v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(EventIncludeSchema),
        ),
        [],
      ),
      v.description('Additional includes for the Event response.'),
    ),
    apikey: v.optional(v.string()),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
  }),
  header: v.partial(v.object({ 'x-api-key': v.string() })),
  response: EventListSchema,
})

export const getEventsEventIdHandler = defineHandler({
  param: v.object({ event_id: v.string() }),
  query: v.object({
    include: v.pipe(
      v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(EventIncludeSchema),
        ),
        [],
      ),
      v.description('Additional includes for the Event response.'),
    ),
    apikey: v.optional(v.string()),
  }),
  header: v.partial(v.object({ 'x-api-key': v.string() })),
  response: EventSchema,
})

export const getJurisdictionsHandler = defineHandler({
  query: v.object({
    classification: v.optional(
      v.pipe(
        JurisdictionClassificationSchema,
        v.description('Filter returned jurisdictions by type.'),
      ),
    ),
    include: v.pipe(
      v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(JurisdictionIncludeSchema),
        ),
        [],
      ),
      v.description('Additional information to include in response.'),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '52',
      ),
      v.metadata({ default: 52 }),
    ),
    apikey: v.optional(v.string()),
  }),
  header: v.partial(v.object({ 'x-api-key': v.string() })),
  response: JurisdictionListSchema,
})

export const getJurisdictionsJurisdictionIdHandler = defineHandler({
  param: v.object({ jurisdiction_id: v.string() }),
  query: v.object({
    include: v.pipe(
      v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(JurisdictionIncludeSchema),
        ),
        [],
      ),
      v.description('Additional includes for the Jurisdiction response.'),
    ),
    apikey: v.optional(v.string()),
  }),
  header: v.partial(v.object({ 'x-api-key': v.string() })),
  response: JurisdictionSchema,
})

export const getMetricsHandler = defineHandler({ response: v.any() })

export const getPeopleHandler = defineHandler({
  query: v.object({
    jurisdiction: v.optional(
      v.pipe(v.string(), v.description('Filter by jurisdiction name or id.')),
    ),
    name: v.optional(v.pipe(v.string(), v.description('Filter by name, case-insensitive match.'))),
    id: v.pipe(
      v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        [],
      ),
      v.description('Filter by id, can be specified multiple times for multiple people.'),
    ),
    org_classification: v.optional(
      v.pipe(OrgClassificationSchema, v.description('Filter by current role.')),
    ),
    district: v.optional(v.pipe(v.string(), v.description('Filter by district name.'))),
    include: v.pipe(
      v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(PersonIncludeSchema),
        ),
        [],
      ),
      v.description('Additional information to include in response.'),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    apikey: v.optional(v.string()),
  }),
  header: v.partial(v.object({ 'x-api-key': v.string() })),
  response: PersonListSchema,
})

export const getPeopleGeoHandler = defineHandler({
  query: v.object({
    lat: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.description('Latitude of point.'),
    ),
    lng: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.description('Longitude of point.'),
    ),
    include: v.pipe(
      v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(PersonIncludeSchema),
        ),
        [],
      ),
      v.description('Additional information to include in the response.'),
    ),
    apikey: v.optional(v.string()),
  }),
  header: v.partial(v.object({ 'x-api-key': v.string() })),
  response: PersonListSchema,
})
