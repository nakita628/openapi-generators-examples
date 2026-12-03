import * as v from 'valibot'

export const AltIdentifierSchema = v.pipe(
  v.object({
    identifier: v.pipe(v.string(), v.metadata({ examples: ['NCL000123'] })),
    scheme: v.pipe(v.string(), v.metadata({ examples: ['legacy_openstates'] })),
  }),
  v.metadata({ ref: 'AltIdentifier' }),
)

export type AltIdentifier = v.InferOutput<typeof AltIdentifierSchema>

export const AltNameSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.metadata({ examples: ['Auggie'] })),
    note: v.pipe(v.string(), v.metadata({ examples: ['nickname'] })),
  }),
  v.metadata({ ref: 'AltName' }),
)

export type AltName = v.InferOutput<typeof AltNameSchema>

export const BillAbstractSchema = v.pipe(
  v.object({
    abstract: v.pipe(
      v.string(),
      v.metadata({ examples: ['This bill designates a new state arachnid.'] }),
    ),
    note: v.pipe(v.string(), v.metadata({ examples: ['house abstract'] })),
  }),
  v.metadata({ ref: 'BillAbstract' }),
)

export type BillAbstract = v.InferOutput<typeof BillAbstractSchema>

export const OrganizationSchema = v.pipe(
  v.object({
    classification: v.pipe(v.string(), v.metadata({ examples: ['legislature'] })),
    id: v.pipe(
      v.string(),
      v.metadata({ examples: ['ocd-organization/32aab083-d7a0-44e0-9b95-a7790c542605'] }),
    ),
    name: v.pipe(v.string(), v.metadata({ examples: ['North Carolina General Assembly'] })),
  }),
  v.metadata({ ref: 'Organization' }),
)

export type Organization = v.InferOutput<typeof OrganizationSchema>

export const BillActionSchema = v.pipe(
  v.object({
    classification: v.pipe(v.array(v.string()), v.metadata({ examples: [['passed']] })),
    date: v.pipe(v.string(), v.metadata({ examples: ['2020-03-14'] })),
    description: v.pipe(v.string(), v.metadata({ examples: ['Passed 1st Reading'] })),
    order: v.pipe(v.number(), v.integer()),
    organization: OrganizationSchema,
  }),
  v.metadata({ ref: 'BillAction' }),
)

export type BillAction = v.InferOutput<typeof BillActionSchema>

export const BillDocumentLinkSchema = v.pipe(
  v.object({
    media_type: v.pipe(v.string(), v.metadata({ examples: ['application/pdf'] })),
    url: v.pipe(v.string(), v.metadata({ examples: ['https://example.com/doc.pdf'] })),
  }),
  v.metadata({ ref: 'BillDocumentLink' }),
)

export type BillDocumentLink = v.InferOutput<typeof BillDocumentLinkSchema>

export const BillDocumentOrVersionSchema = v.pipe(
  v.object({
    date: v.pipe(v.string(), v.metadata({ examples: ['2020-10-01'] })),
    links: v.array(BillDocumentLinkSchema),
    note: v.pipe(v.string(), v.metadata({ examples: ['Latest Version'] })),
  }),
  v.metadata({ ref: 'BillDocumentOrVersion' }),
)

export type BillDocumentOrVersion = v.InferOutput<typeof BillDocumentOrVersionSchema>

export const JurisdictionClassificationSchema = v.pipe(
  v.pipe(v.picklist(['state', 'municipality', 'country']), v.description('An enumeration.')),
  v.metadata({ ref: 'JurisdictionClassification' }),
)

export type JurisdictionClassification = v.InferOutput<typeof JurisdictionClassificationSchema>

export const CompactJurisdictionSchema = v.pipe(
  v.object({
    classification: v.pipe(JurisdictionClassificationSchema, v.metadata({ examples: ['state'] })),
    id: v.pipe(
      v.string(),
      v.metadata({ examples: ['ocd-jurisdiction/country:us/state:nc/government'] }),
    ),
    name: v.pipe(v.string(), v.metadata({ examples: ['North Carolina'] })),
  }),
  v.metadata({ ref: 'CompactJurisdiction' }),
)

export type CompactJurisdiction = v.InferOutput<typeof CompactJurisdictionSchema>

export const BillIdentifierSchema = v.pipe(
  v.object({ identifier: v.pipe(v.string(), v.metadata({ examples: ['HB 74'] })) }),
  v.metadata({ ref: 'BillIdentifier' }),
)

export type BillIdentifier = v.InferOutput<typeof BillIdentifierSchema>

export const BillTitleSchema = v.pipe(
  v.object({
    note: v.pipe(v.string(), v.metadata({ examples: ['short title'] })),
    title: v.pipe(
      v.string(),
      v.metadata({ examples: ['Designating the scorpion as the state arachnid.'] }),
    ),
  }),
  v.metadata({ ref: 'BillTitle' }),
)

export type BillTitle = v.InferOutput<typeof BillTitleSchema>

export const RelatedBillSchema = v.pipe(
  v.object({
    identifier: v.pipe(v.string(), v.metadata({ examples: ['HB 123'] })),
    legislative_session: v.pipe(v.string(), v.metadata({ examples: ['2022S1'] })),
    relation_type: v.pipe(v.string(), v.metadata({ examples: ['companion'] })),
  }),
  v.metadata({ ref: 'RelatedBill' }),
)

export type RelatedBill = v.InferOutput<typeof RelatedBillSchema>

export const LinkSchema = v.pipe(
  v.object({
    note: v.pipe(v.string(), v.metadata({ examples: ['homepage'] })),
    url: v.pipe(v.string(), v.metadata({ examples: ['https://example.com/'] })),
  }),
  v.metadata({ ref: 'Link' }),
)

export type Link = v.InferOutput<typeof LinkSchema>

export const OrgClassificationSchema = v.pipe(
  v.pipe(
    v.picklist(['legislature', 'executive', 'lower', 'upper', 'government']),
    v.description('An enumeration.'),
  ),
  v.metadata({ ref: 'OrgClassification' }),
)

export type OrgClassification = v.InferOutput<typeof OrgClassificationSchema>

export const CurrentRoleSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'CurrentRole' }),
)

export type CurrentRole = v.InferOutput<typeof CurrentRoleSchema>

export const CompactPersonSchema = v.pipe(
  v.object({
    current_role: v.optional(CurrentRoleSchema),
    id: v.pipe(
      v.string(),
      v.metadata({ examples: ['ocd-person/adb58f21-f2fd-4830-85b6-f490b0867d14'] }),
    ),
    name: v.pipe(v.string(), v.metadata({ examples: ['Angela Augusta'] })),
    party: v.pipe(v.string(), v.metadata({ examples: ['Democratic'] })),
  }),
  v.metadata({ ref: 'CompactPerson' }),
)

export type CompactPerson = v.InferOutput<typeof CompactPersonSchema>

export const BillSponsorshipSchema = v.pipe(
  v.object({
    classification: v.pipe(v.string(), v.metadata({ examples: ['primary'] })),
    entity_type: v.pipe(v.string(), v.metadata({ examples: ['person'] })),
    name: v.pipe(v.string(), v.metadata({ examples: ['JONES'] })),
    organization: v.optional(OrganizationSchema),
    person: v.optional(CompactPersonSchema),
    primary: v.boolean(),
  }),
  v.metadata({ ref: 'BillSponsorship' }),
)

export type BillSponsorship = v.InferOutput<typeof BillSponsorshipSchema>

export const VoteCountSchema = v.pipe(
  v.object({
    option: v.pipe(v.string(), v.metadata({ examples: ['yes'] })),
    value: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [48] })),
  }),
  v.metadata({ ref: 'VoteCount' }),
)

export type VoteCount = v.InferOutput<typeof VoteCountSchema>

export const PersonVoteSchema = v.pipe(
  v.object({
    option: v.pipe(v.string(), v.metadata({ examples: ['no'] })),
    voter: v.optional(CompactPersonSchema),
    voter_name: v.pipe(v.string(), v.metadata({ examples: ['Wu'] })),
  }),
  v.metadata({ ref: 'PersonVote' }),
)

export type PersonVote = v.InferOutput<typeof PersonVoteSchema>

export const VoteEventSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'VoteEvent' }),
)

export type VoteEvent = v.InferOutput<typeof VoteEventSchema>

export const BillSchema = v.pipe(
  v.object({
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
    latest_action_date: v.pipe(
      v.optional(v.string(), ''),
      v.metadata({ examples: ['2020-02-01'] }),
    ),
    latest_action_description: v.pipe(
      v.optional(v.string(), ''),
      v.metadata({ examples: ['Introduced in House'] }),
    ),
    latest_passage_date: v.pipe(
      v.optional(v.string(), ''),
      v.metadata({ examples: ['2020-03-01'] }),
    ),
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
  }),
  v.metadata({ ref: 'Bill' }),
)

export type Bill = v.InferOutput<typeof BillSchema>

export const BillIncludeSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BillInclude' }),
)

export type BillInclude = v.InferOutput<typeof BillIncludeSchema>

export const PaginationMetaSchema = v.pipe(
  v.object({
    max_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3] })),
    page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
    total_items: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [52] })),
  }),
  v.metadata({ ref: 'PaginationMeta' }),
)

export type PaginationMeta = v.InferOutput<typeof PaginationMetaSchema>

export const BillListSchema = v.pipe(
  v.object({ pagination: PaginationMetaSchema, results: v.array(BillSchema) }),
  v.metadata({ ref: 'BillList' }),
)

export type BillList = v.InferOutput<typeof BillListSchema>

export const BillSortOptionSchema = v.pipe(
  v.pipe(
    v.picklist([
      'updated_asc',
      'updated_desc',
      'first_action_asc',
      'first_action_desc',
      'latest_action_asc',
      'latest_action_desc',
    ]),
    v.description('An enumeration.'),
  ),
  v.metadata({ ref: 'BillSortOption' }),
)

export type BillSortOption = v.InferOutput<typeof BillSortOptionSchema>

export const PostSchema = v.pipe(
  v.object({
    division_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['ocd-division/country:us/state:mn/sldu:4'] }),
    ),
    label: v.pipe(v.string(), v.metadata({ examples: ['2'] })),
    maximum_memberships: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    role: v.pipe(v.string(), v.metadata({ examples: ['Senator'] })),
  }),
  v.metadata({ ref: 'Post' }),
)

export type Post = v.InferOutput<typeof PostSchema>

export const ChamberSchema = v.pipe(
  v.object({
    classification: v.pipe(v.string(), v.metadata({ examples: ['legislature'] })),
    districts: v.optional(v.array(PostSchema)),
    id: v.pipe(
      v.string(),
      v.metadata({ examples: ['ocd-organization/32aab083-d7a0-44e0-9b95-a7790c542605'] }),
    ),
    name: v.pipe(v.string(), v.metadata({ examples: ['North Carolina General Assembly'] })),
  }),
  v.metadata({ ref: 'Chamber' }),
)

export type Chamber = v.InferOutput<typeof ChamberSchema>

export const CommitteeClassificationSchema = v.pipe(
  v.pipe(v.picklist(['committee', 'subcommittee']), v.description('An enumeration.')),
  v.metadata({ ref: 'CommitteeClassification' }),
)

export type CommitteeClassification = v.InferOutput<typeof CommitteeClassificationSchema>

export const CommitteeMembershipSchema = v.pipe(
  v.object({ person: v.optional(CompactPersonSchema), person_name: v.string(), role: v.string() }),
  v.metadata({ ref: 'CommitteeMembership' }),
)

export type CommitteeMembership = v.InferOutput<typeof CommitteeMembershipSchema>

export const CommitteeSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'Committee' }),
)

export type Committee = v.InferOutput<typeof CommitteeSchema>

export const CommitteeIncludeSchema = v.pipe(
  v.pipe(v.picklist(['memberships', 'links', 'sources']), v.description('An enumeration.')),
  v.metadata({ ref: 'CommitteeInclude' }),
)

export type CommitteeInclude = v.InferOutput<typeof CommitteeIncludeSchema>

export const CommitteeListSchema = v.pipe(
  v.object({ pagination: PaginationMetaSchema, results: v.array(CommitteeSchema) }),
  v.metadata({ ref: 'CommitteeList' }),
)

export type CommitteeList = v.InferOutput<typeof CommitteeListSchema>

export const CompactBillSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.metadata({ examples: ['ocd-bill/12345678-0000-1111-2222-333344445555'] }),
    ),
    identifier: v.string(),
    session: v.string(),
    title: v.string(),
  }),
  v.metadata({ ref: 'CompactBill' }),
)

export type CompactBill = v.InferOutput<typeof CompactBillSchema>

export const CompactVoteEventSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.metadata({ examples: ['ocd-vote/12345678-0000-1111-2222-333344445555'] }),
    ),
    motion_text: v.pipe(v.string(), v.metadata({ examples: ['Shall the bill be passed?'] })),
  }),
  v.metadata({ ref: 'CompactVoteEvent' }),
)

export type CompactVoteEvent = v.InferOutput<typeof CompactVoteEventSchema>

export const DataExportSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DataExport' }),
)

export type DataExport = v.InferOutput<typeof DataExportSchema>

export const EventMediaSchema = v.pipe(
  v.object({
    classification: v.string(),
    date: v.string(),
    links: v.array(LinkSchema),
    note: v.string(),
    offset: v.pipe(v.number(), v.integer()),
  }),
  v.metadata({ ref: 'EventMedia' }),
)

export type EventMedia = v.InferOutput<typeof EventMediaSchema>

export const EventRelatedEntitySchema = v.pipe(
  v.object({
    bill: v.optional(CompactBillSchema),
    entity_type: v.pipe(v.string(), v.metadata({ examples: ['person'] })),
    name: v.pipe(v.string(), v.metadata({ examples: ['JONES'] })),
    note: v.string(),
    organization: v.optional(OrganizationSchema),
    person: v.optional(CompactPersonSchema),
    vote: v.optional(CompactVoteEventSchema),
  }),
  v.metadata({ ref: 'EventRelatedEntity' }),
)

export type EventRelatedEntity = v.InferOutput<typeof EventRelatedEntitySchema>

export const EventAgendaItemSchema = v.pipe(
  v.object({
    classification: v.array(v.string()),
    description: v.string(),
    extras: v.object({}),
    media: v.array(EventMediaSchema),
    notes: v.array(v.string()),
    order: v.pipe(v.number(), v.integer()),
    related_entities: v.array(EventRelatedEntitySchema),
    subjects: v.array(v.string()),
  }),
  v.metadata({ ref: 'EventAgendaItem' }),
)

export type EventAgendaItem = v.InferOutput<typeof EventAgendaItemSchema>

export const EventDocumentSchema = v.pipe(
  v.object({
    classification: v.string(),
    date: v.string(),
    links: v.array(LinkSchema),
    note: v.string(),
  }),
  v.metadata({ ref: 'EventDocument' }),
)

export type EventDocument = v.InferOutput<typeof EventDocumentSchema>

export const EventLocationSchema = v.pipe(
  v.object({ name: v.string(), url: v.string() }),
  v.metadata({ ref: 'EventLocation' }),
)

export type EventLocation = v.InferOutput<typeof EventLocationSchema>

export const EventParticipantSchema = v.pipe(
  v.object({
    entity_type: v.pipe(v.string(), v.metadata({ examples: ['person'] })),
    name: v.pipe(v.string(), v.metadata({ examples: ['JONES'] })),
    note: v.string(),
    organization: v.optional(OrganizationSchema),
    person: v.optional(CompactPersonSchema),
  }),
  v.metadata({ ref: 'EventParticipant' }),
)

export type EventParticipant = v.InferOutput<typeof EventParticipantSchema>

export const EventSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'Event' }),
)

export type Event = v.InferOutput<typeof EventSchema>

export const EventIncludeSchema = v.pipe(
  v.pipe(
    v.picklist(['links', 'sources', 'media', 'documents', 'participants', 'agenda']),
    v.description('An enumeration.'),
  ),
  v.metadata({ ref: 'EventInclude' }),
)

export type EventInclude = v.InferOutput<typeof EventIncludeSchema>

export const EventListSchema = v.pipe(
  v.object({ pagination: PaginationMetaSchema, results: v.array(EventSchema) }),
  v.metadata({ ref: 'EventList' }),
)

export type EventList = v.InferOutput<typeof EventListSchema>

export const ValidationErrorSchema = v.pipe(
  v.object({
    loc: v.array(v.union([v.string(), v.pipe(v.number(), v.integer())])),
    msg: v.string(),
    type: v.string(),
  }),
  v.metadata({ ref: 'ValidationError' }),
)

export type ValidationError = v.InferOutput<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = v.pipe(
  v.partial(v.object({ detail: v.array(ValidationErrorSchema) })),
  v.metadata({ ref: 'HTTPValidationError' }),
)

export type HTTPValidationError = v.InferOutput<typeof HTTPValidationErrorSchema>

export const RunPlanSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'RunPlan' }),
)

export type RunPlan = v.InferOutput<typeof RunPlanSchema>

export const LegislativeSessionSchema = v.pipe(
  v.object({
    classification: v.string(),
    downloads: v.optional(v.array(DataExportSchema)),
    end_date: v.string(),
    identifier: v.string(),
    name: v.string(),
    start_date: v.string(),
  }),
  v.metadata({ ref: 'LegislativeSession' }),
)

export type LegislativeSession = v.InferOutput<typeof LegislativeSessionSchema>

export const JurisdictionSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'Jurisdiction' }),
)

export type Jurisdiction = v.InferOutput<typeof JurisdictionSchema>

export const JurisdictionIncludeSchema = v.pipe(
  v.pipe(
    v.picklist(['organizations', 'legislative_sessions', 'latest_runs']),
    v.description('An enumeration.'),
  ),
  v.metadata({ ref: 'JurisdictionInclude' }),
)

export type JurisdictionInclude = v.InferOutput<typeof JurisdictionIncludeSchema>

export const JurisdictionListSchema = v.pipe(
  v.object({ pagination: PaginationMetaSchema, results: v.array(JurisdictionSchema) }),
  v.metadata({ ref: 'JurisdictionList' }),
)

export type JurisdictionList = v.InferOutput<typeof JurisdictionListSchema>

export const OfficeSchema = v.pipe(
  v.object({
    address: v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['212 Maple Lane; Raleigh NC; 27526'] })),
    ),
    classification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['capitol'] }))),
    fax: v.optional(v.pipe(v.string(), v.metadata({ examples: ['919-555-1234'] }))),
    name: v.pipe(v.string(), v.metadata({ examples: ['District Office'] })),
    voice: v.optional(v.pipe(v.string(), v.metadata({ examples: ['919-555-0064'] }))),
  }),
  v.metadata({ ref: 'Office' }),
)

export type Office = v.InferOutput<typeof OfficeSchema>

export const PersonSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'Person' }),
)

export type Person = v.InferOutput<typeof PersonSchema>

export const PersonIncludeSchema = v.pipe(
  v.pipe(
    v.picklist(['other_names', 'other_identifiers', 'links', 'sources', 'offices']),
    v.description('An enumeration.'),
  ),
  v.metadata({ ref: 'PersonInclude' }),
)

export type PersonInclude = v.InferOutput<typeof PersonIncludeSchema>

export const PersonListSchema = v.pipe(
  v.object({ pagination: PaginationMetaSchema, results: v.array(PersonSchema) }),
  v.metadata({ ref: 'PersonList' }),
)

export type PersonList = v.InferOutput<typeof PersonListSchema>
