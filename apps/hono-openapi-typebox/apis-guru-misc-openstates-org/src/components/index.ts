import { Type, type Static } from 'typebox'

export const AltIdentifierSchema = Type.Object(
  {
    identifier: Type.String({ examples: ['NCL000123'] }),
    scheme: Type.String({ examples: ['legacy_openstates'] }),
  },
  { ref: 'AltIdentifier' },
)

export type AltIdentifier = Static<typeof AltIdentifierSchema>

export const AltNameSchema = Type.Object(
  { name: Type.String({ examples: ['Auggie'] }), note: Type.String({ examples: ['nickname'] }) },
  { ref: 'AltName' },
)

export type AltName = Static<typeof AltNameSchema>

export const BillAbstractSchema = Type.Object(
  {
    abstract: Type.String({ examples: ['This bill designates a new state arachnid.'] }),
    note: Type.String({ examples: ['house abstract'] }),
  },
  { ref: 'BillAbstract' },
)

export type BillAbstract = Static<typeof BillAbstractSchema>

export const OrganizationSchema = Type.Object(
  {
    classification: Type.String({ examples: ['legislature'] }),
    id: Type.String({ examples: ['ocd-organization/32aab083-d7a0-44e0-9b95-a7790c542605'] }),
    name: Type.String({ examples: ['North Carolina General Assembly'] }),
  },
  { ref: 'Organization' },
)

export type Organization = Static<typeof OrganizationSchema>

export const BillActionSchema = Type.Object(
  {
    classification: Type.Array(Type.String(), { examples: [['passed']] }),
    date: Type.String({ examples: ['2020-03-14'] }),
    description: Type.String({ examples: ['Passed 1st Reading'] }),
    order: Type.Integer(),
    organization: OrganizationSchema,
  },
  { ref: 'BillAction' },
)

export type BillAction = Static<typeof BillActionSchema>

export const BillDocumentLinkSchema = Type.Object(
  {
    media_type: Type.String({ examples: ['application/pdf'] }),
    url: Type.String({ examples: ['https://example.com/doc.pdf'] }),
  },
  { ref: 'BillDocumentLink' },
)

export type BillDocumentLink = Static<typeof BillDocumentLinkSchema>

export const BillDocumentOrVersionSchema = Type.Object(
  {
    date: Type.String({ examples: ['2020-10-01'] }),
    links: Type.Array(BillDocumentLinkSchema),
    note: Type.String({ examples: ['Latest Version'] }),
  },
  { ref: 'BillDocumentOrVersion' },
)

export type BillDocumentOrVersion = Static<typeof BillDocumentOrVersionSchema>

export const JurisdictionClassificationSchema = Type.Union(
  [Type.Literal('state'), Type.Literal('municipality'), Type.Literal('country')],
  { ref: 'JurisdictionClassification', description: 'An enumeration.' },
)

export type JurisdictionClassification = Static<typeof JurisdictionClassificationSchema>

export const CompactJurisdictionSchema = Type.Object(
  {
    classification: JurisdictionClassificationSchema,
    id: Type.String({ examples: ['ocd-jurisdiction/country:us/state:nc/government'] }),
    name: Type.String({ examples: ['North Carolina'] }),
  },
  { ref: 'CompactJurisdiction' },
)

export type CompactJurisdiction = Static<typeof CompactJurisdictionSchema>

export const BillIdentifierSchema = Type.Object(
  { identifier: Type.String({ examples: ['HB 74'] }) },
  { ref: 'BillIdentifier' },
)

export type BillIdentifier = Static<typeof BillIdentifierSchema>

export const BillTitleSchema = Type.Object(
  {
    note: Type.String({ examples: ['short title'] }),
    title: Type.String({ examples: ['Designating the scorpion as the state arachnid.'] }),
  },
  { ref: 'BillTitle' },
)

export type BillTitle = Static<typeof BillTitleSchema>

export const RelatedBillSchema = Type.Object(
  {
    identifier: Type.String({ examples: ['HB 123'] }),
    legislative_session: Type.String({ examples: ['2022S1'] }),
    relation_type: Type.String({ examples: ['companion'] }),
  },
  { ref: 'RelatedBill' },
)

export type RelatedBill = Static<typeof RelatedBillSchema>

export const LinkSchema = Type.Object(
  {
    note: Type.String({ examples: ['homepage'] }),
    url: Type.String({ examples: ['https://example.com/'] }),
  },
  { ref: 'Link' },
)

export type Link = Static<typeof LinkSchema>

export const OrgClassificationSchema = Type.Union(
  [
    Type.Literal('legislature'),
    Type.Literal('executive'),
    Type.Literal('lower'),
    Type.Literal('upper'),
    Type.Literal('government'),
  ],
  { ref: 'OrgClassification', description: 'An enumeration.' },
)

export type OrgClassification = Static<typeof OrgClassificationSchema>

export const CurrentRoleSchema = Type.Object(
  {
    district: Type.Optional(
      Type.Union([Type.String(), Type.Integer()], { examples: [3], default: '' }),
    ),
    division_id: Type.Optional(
      Type.String({ examples: ['ocd-division/country:us/state:nc/sldu:3'], default: '' }),
    ),
    org_classification: OrgClassificationSchema,
    title: Type.String({ examples: ['Senator'] }),
  },
  { ref: 'CurrentRole' },
)

export type CurrentRole = Static<typeof CurrentRoleSchema>

export const CompactPersonSchema = Type.Object(
  {
    current_role: Type.Optional(CurrentRoleSchema),
    id: Type.String({ examples: ['ocd-person/adb58f21-f2fd-4830-85b6-f490b0867d14'] }),
    name: Type.String({ examples: ['Angela Augusta'] }),
    party: Type.String({ examples: ['Democratic'] }),
  },
  { ref: 'CompactPerson' },
)

export type CompactPerson = Static<typeof CompactPersonSchema>

export const BillSponsorshipSchema = Type.Object(
  {
    classification: Type.String({ examples: ['primary'] }),
    entity_type: Type.String({ examples: ['person'] }),
    name: Type.String({ examples: ['JONES'] }),
    organization: Type.Optional(OrganizationSchema),
    person: Type.Optional(CompactPersonSchema),
    primary: Type.Boolean(),
  },
  { ref: 'BillSponsorship' },
)

export type BillSponsorship = Static<typeof BillSponsorshipSchema>

export const VoteCountSchema = Type.Object(
  { option: Type.String({ examples: ['yes'] }), value: Type.Integer({ examples: [48] }) },
  { ref: 'VoteCount' },
)

export type VoteCount = Static<typeof VoteCountSchema>

export const PersonVoteSchema = Type.Object(
  {
    option: Type.String({ examples: ['no'] }),
    voter: Type.Optional(CompactPersonSchema),
    voter_name: Type.String({ examples: ['Wu'] }),
  },
  { ref: 'PersonVote' },
)

export type PersonVote = Static<typeof PersonVoteSchema>

export const VoteEventSchema = Type.Object(
  {
    counts: Type.Array(VoteCountSchema),
    extras: Type.Object({}),
    id: Type.String(),
    identifier: Type.String({ examples: ['HV #3312'] }),
    motion_classification: Type.Optional(
      Type.Array(Type.String(), { examples: [['passage']], default: [] }),
    ),
    motion_text: Type.String({ examples: ['Shall the bill be passed?'] }),
    organization: OrganizationSchema,
    result: Type.String({ examples: ['pass'] }),
    sources: Type.Array(LinkSchema),
    start_date: Type.String({ examples: ['2020-09-18'] }),
    votes: Type.Array(PersonVoteSchema),
  },
  { ref: 'VoteEvent' },
)

export type VoteEvent = Static<typeof VoteEventSchema>

export const BillSchema = Type.Object(
  {
    abstracts: Type.Optional(Type.Array(BillAbstractSchema)),
    actions: Type.Optional(Type.Array(BillActionSchema)),
    classification: Type.Optional(
      Type.Array(Type.String(), { examples: [['resolution']], default: [] }),
    ),
    created_at: Type.String({ format: 'date-time' }),
    documents: Type.Optional(Type.Array(BillDocumentOrVersionSchema)),
    extras: Type.Optional(Type.Object({}, { examples: [{}], default: {} })),
    first_action_date: Type.Optional(Type.String({ examples: ['2020-01-01'], default: '' })),
    from_organization: OrganizationSchema,
    id: Type.String({ examples: ['ocd-bill/f0049138-1ad8-4506-a2a4-f4dd1251bbba'] }),
    identifier: Type.String({ examples: ['SB 113'] }),
    jurisdiction: CompactJurisdictionSchema,
    latest_action_date: Type.Optional(Type.String({ examples: ['2020-02-01'], default: '' })),
    latest_action_description: Type.Optional(
      Type.String({ examples: ['Introduced in House'], default: '' }),
    ),
    latest_passage_date: Type.Optional(Type.String({ examples: ['2020-03-01'], default: '' })),
    openstates_url: Type.String({ examples: ['https://openstates.org/nc/bills/2019/HB1105/'] }),
    other_identifiers: Type.Optional(Type.Array(BillIdentifierSchema)),
    other_titles: Type.Optional(Type.Array(BillTitleSchema)),
    related_bills: Type.Optional(Type.Array(RelatedBillSchema)),
    session: Type.String({ examples: ['2020'] }),
    sources: Type.Optional(Type.Array(LinkSchema)),
    sponsorships: Type.Optional(Type.Array(BillSponsorshipSchema)),
    subject: Type.Optional(
      Type.Array(Type.String(), { examples: [['SCORPIONS', 'SYMBOLS']], default: [] }),
    ),
    title: Type.String({ examples: ['Adopting a State Scorpion'] }),
    updated_at: Type.String({ format: 'date-time' }),
    versions: Type.Optional(Type.Array(BillDocumentOrVersionSchema)),
    votes: Type.Optional(Type.Array(VoteEventSchema)),
  },
  { ref: 'Bill' },
)

export type Bill = Static<typeof BillSchema>

export const BillIncludeSchema = Type.Union(
  [
    Type.Literal('sponsorships'),
    Type.Literal('abstracts'),
    Type.Literal('other_titles'),
    Type.Literal('other_identifiers'),
    Type.Literal('actions'),
    Type.Literal('sources'),
    Type.Literal('documents'),
    Type.Literal('versions'),
    Type.Literal('votes'),
    Type.Literal('related_bills'),
  ],
  { ref: 'BillInclude', description: 'An enumeration.' },
)

export type BillInclude = Static<typeof BillIncludeSchema>

export const PaginationMetaSchema = Type.Object(
  {
    max_page: Type.Integer({ examples: [3] }),
    page: Type.Integer({ examples: [1] }),
    per_page: Type.Integer({ examples: [20] }),
    total_items: Type.Integer({ examples: [52] }),
  },
  { ref: 'PaginationMeta' },
)

export type PaginationMeta = Static<typeof PaginationMetaSchema>

export const BillListSchema = Type.Object(
  { pagination: PaginationMetaSchema, results: Type.Array(BillSchema) },
  { ref: 'BillList' },
)

export type BillList = Static<typeof BillListSchema>

export const BillSortOptionSchema = Type.Union(
  [
    Type.Literal('updated_asc'),
    Type.Literal('updated_desc'),
    Type.Literal('first_action_asc'),
    Type.Literal('first_action_desc'),
    Type.Literal('latest_action_asc'),
    Type.Literal('latest_action_desc'),
  ],
  { ref: 'BillSortOption', description: 'An enumeration.' },
)

export type BillSortOption = Static<typeof BillSortOptionSchema>

export const PostSchema = Type.Object(
  {
    division_id: Type.String({ examples: ['ocd-division/country:us/state:mn/sldu:4'] }),
    label: Type.String({ examples: ['2'] }),
    maximum_memberships: Type.Integer({ examples: [1] }),
    role: Type.String({ examples: ['Senator'] }),
  },
  { ref: 'Post' },
)

export type Post = Static<typeof PostSchema>

export const ChamberSchema = Type.Object(
  {
    classification: Type.String({ examples: ['legislature'] }),
    districts: Type.Optional(Type.Array(PostSchema)),
    id: Type.String({ examples: ['ocd-organization/32aab083-d7a0-44e0-9b95-a7790c542605'] }),
    name: Type.String({ examples: ['North Carolina General Assembly'] }),
  },
  { ref: 'Chamber' },
)

export type Chamber = Static<typeof ChamberSchema>

export const CommitteeClassificationSchema = Type.Union(
  [Type.Literal('committee'), Type.Literal('subcommittee')],
  { ref: 'CommitteeClassification', description: 'An enumeration.' },
)

export type CommitteeClassification = Static<typeof CommitteeClassificationSchema>

export const CommitteeMembershipSchema = Type.Object(
  { person: Type.Optional(CompactPersonSchema), person_name: Type.String(), role: Type.String() },
  { ref: 'CommitteeMembership' },
)

export type CommitteeMembership = Static<typeof CommitteeMembershipSchema>

export const CommitteeSchema = Type.Object(
  {
    classification: CommitteeClassificationSchema,
    extras: Type.Object({}, { examples: [{ room: 'Room 4B' }] }),
    id: Type.String({ examples: ['ocd-organization/aabbbbcc-dddd-eeee-ffff-0123456789ab'] }),
    links: Type.Optional(Type.Array(LinkSchema)),
    memberships: Type.Optional(Type.Array(CommitteeMembershipSchema)),
    name: Type.String({ examples: ['Health & Public Services'] }),
    other_names: Type.Optional(Type.Array(AltNameSchema)),
    parent_id: Type.String({ examples: ['ocd-organization/aabbbbcc-dddd-eeee-ffff-999988887777'] }),
    sources: Type.Optional(Type.Array(LinkSchema)),
  },
  { ref: 'Committee' },
)

export type Committee = Static<typeof CommitteeSchema>

export const CommitteeIncludeSchema = Type.Union(
  [Type.Literal('memberships'), Type.Literal('links'), Type.Literal('sources')],
  { ref: 'CommitteeInclude', description: 'An enumeration.' },
)

export type CommitteeInclude = Static<typeof CommitteeIncludeSchema>

export const CommitteeListSchema = Type.Object(
  { pagination: PaginationMetaSchema, results: Type.Array(CommitteeSchema) },
  { ref: 'CommitteeList' },
)

export type CommitteeList = Static<typeof CommitteeListSchema>

export const CompactBillSchema = Type.Object(
  {
    id: Type.String({ examples: ['ocd-bill/12345678-0000-1111-2222-333344445555'] }),
    identifier: Type.String(),
    session: Type.String(),
    title: Type.String(),
  },
  { ref: 'CompactBill' },
)

export type CompactBill = Static<typeof CompactBillSchema>

export const CompactVoteEventSchema = Type.Object(
  {
    id: Type.String({ examples: ['ocd-vote/12345678-0000-1111-2222-333344445555'] }),
    motion_text: Type.String({ examples: ['Shall the bill be passed?'] }),
  },
  { ref: 'CompactVoteEvent' },
)

export type CompactVoteEvent = Static<typeof CompactVoteEventSchema>

export const DataExportSchema = Type.Object(
  {
    created_at: Type.String({ format: 'date-time' }),
    data_type: Type.String(),
    updated_at: Type.String({ format: 'date-time' }),
    url: Type.String(),
  },
  { ref: 'DataExport' },
)

export type DataExport = Static<typeof DataExportSchema>

export const EventMediaSchema = Type.Object(
  {
    classification: Type.String(),
    date: Type.String(),
    links: Type.Array(LinkSchema),
    note: Type.String(),
    offset: Type.Integer(),
  },
  { ref: 'EventMedia' },
)

export type EventMedia = Static<typeof EventMediaSchema>

export const EventRelatedEntitySchema = Type.Object(
  {
    bill: Type.Optional(CompactBillSchema),
    entity_type: Type.String({ examples: ['person'] }),
    name: Type.String({ examples: ['JONES'] }),
    note: Type.String(),
    organization: Type.Optional(OrganizationSchema),
    person: Type.Optional(CompactPersonSchema),
    vote: Type.Optional(CompactVoteEventSchema),
  },
  { ref: 'EventRelatedEntity' },
)

export type EventRelatedEntity = Static<typeof EventRelatedEntitySchema>

export const EventAgendaItemSchema = Type.Object(
  {
    classification: Type.Array(Type.String()),
    description: Type.String(),
    extras: Type.Object({}),
    media: Type.Array(EventMediaSchema),
    notes: Type.Array(Type.String()),
    order: Type.Integer(),
    related_entities: Type.Array(EventRelatedEntitySchema),
    subjects: Type.Array(Type.String()),
  },
  { ref: 'EventAgendaItem' },
)

export type EventAgendaItem = Static<typeof EventAgendaItemSchema>

export const EventDocumentSchema = Type.Object(
  {
    classification: Type.String(),
    date: Type.String(),
    links: Type.Array(LinkSchema),
    note: Type.String(),
  },
  { ref: 'EventDocument' },
)

export type EventDocument = Static<typeof EventDocumentSchema>

export const EventLocationSchema = Type.Object(
  { name: Type.String(), url: Type.String() },
  { ref: 'EventLocation' },
)

export type EventLocation = Static<typeof EventLocationSchema>

export const EventParticipantSchema = Type.Object(
  {
    entity_type: Type.String({ examples: ['person'] }),
    name: Type.String({ examples: ['JONES'] }),
    note: Type.String(),
    organization: Type.Optional(OrganizationSchema),
    person: Type.Optional(CompactPersonSchema),
  },
  { ref: 'EventParticipant' },
)

export type EventParticipant = Static<typeof EventParticipantSchema>

export const EventSchema = Type.Object(
  {
    agenda: Type.Optional(Type.Array(EventAgendaItemSchema)),
    all_day: Type.Boolean(),
    classification: Type.String(),
    deleted: Type.Boolean(),
    description: Type.String(),
    documents: Type.Optional(Type.Array(EventDocumentSchema)),
    end_date: Type.String(),
    id: Type.String(),
    jurisdiction: CompactJurisdictionSchema,
    links: Type.Optional(Type.Array(LinkSchema)),
    location: Type.Optional(EventLocationSchema),
    media: Type.Optional(Type.Array(EventMediaSchema)),
    name: Type.String(),
    participants: Type.Optional(Type.Array(EventParticipantSchema)),
    sources: Type.Optional(Type.Array(LinkSchema)),
    start_date: Type.String(),
    status: Type.String(),
    upstream_id: Type.String(),
  },
  { ref: 'Event' },
)

export type Event = Static<typeof EventSchema>

export const EventIncludeSchema = Type.Union(
  [
    Type.Literal('links'),
    Type.Literal('sources'),
    Type.Literal('media'),
    Type.Literal('documents'),
    Type.Literal('participants'),
    Type.Literal('agenda'),
  ],
  { ref: 'EventInclude', description: 'An enumeration.' },
)

export type EventInclude = Static<typeof EventIncludeSchema>

export const EventListSchema = Type.Object(
  { pagination: PaginationMetaSchema, results: Type.Array(EventSchema) },
  { ref: 'EventList' },
)

export type EventList = Static<typeof EventListSchema>

export const ValidationErrorSchema = Type.Object(
  {
    loc: Type.Array(Type.Union([Type.String(), Type.Integer()])),
    msg: Type.String(),
    type: Type.String(),
  },
  { ref: 'ValidationError' },
)

export type ValidationError = Static<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = Type.Object(
  { detail: Type.Optional(Type.Array(ValidationErrorSchema)) },
  { ref: 'HTTPValidationError' },
)

export type HTTPValidationError = Static<typeof HTTPValidationErrorSchema>

export const RunPlanSchema = Type.Object(
  {
    end_time: Type.String({ format: 'date-time' }),
    start_time: Type.String({ format: 'date-time' }),
    success: Type.Boolean(),
  },
  { ref: 'RunPlan' },
)

export type RunPlan = Static<typeof RunPlanSchema>

export const LegislativeSessionSchema = Type.Object(
  {
    classification: Type.String(),
    downloads: Type.Optional(Type.Array(DataExportSchema)),
    end_date: Type.String(),
    identifier: Type.String(),
    name: Type.String(),
    start_date: Type.String(),
  },
  { ref: 'LegislativeSession' },
)

export type LegislativeSession = Static<typeof LegislativeSessionSchema>

export const JurisdictionSchema = Type.Object(
  {
    classification: JurisdictionClassificationSchema,
    division_id: Type.Optional(
      Type.String({ examples: ['ocd-division/country:us/state:nc'], default: '' }),
    ),
    id: Type.String({ examples: ['ocd-jurisdiction/country:us/state:nc/government'] }),
    latest_bill_update: Type.String({ format: 'date-time' }),
    latest_people_update: Type.String({ format: 'date-time' }),
    latest_runs: Type.Optional(Type.Array(RunPlanSchema)),
    legislative_sessions: Type.Optional(Type.Array(LegislativeSessionSchema)),
    name: Type.String({ examples: ['North Carolina'] }),
    organizations: Type.Optional(Type.Array(ChamberSchema)),
    url: Type.String({ examples: ['https://nc.gov'] }),
  },
  { ref: 'Jurisdiction' },
)

export type Jurisdiction = Static<typeof JurisdictionSchema>

export const JurisdictionIncludeSchema = Type.Union(
  [
    Type.Literal('organizations'),
    Type.Literal('legislative_sessions'),
    Type.Literal('latest_runs'),
  ],
  { ref: 'JurisdictionInclude', description: 'An enumeration.' },
)

export type JurisdictionInclude = Static<typeof JurisdictionIncludeSchema>

export const JurisdictionListSchema = Type.Object(
  { pagination: PaginationMetaSchema, results: Type.Array(JurisdictionSchema) },
  { ref: 'JurisdictionList' },
)

export type JurisdictionList = Static<typeof JurisdictionListSchema>

export const OfficeSchema = Type.Object(
  {
    address: Type.Optional(Type.String({ examples: ['212 Maple Lane; Raleigh NC; 27526'] })),
    classification: Type.Optional(Type.String({ examples: ['capitol'] })),
    fax: Type.Optional(Type.String({ examples: ['919-555-1234'] })),
    name: Type.String({ examples: ['District Office'] }),
    voice: Type.Optional(Type.String({ examples: ['919-555-0064'] })),
  },
  { ref: 'Office' },
)

export type Office = Static<typeof OfficeSchema>

export const PersonSchema = Type.Object(
  {
    birth_date: Type.String({ examples: ['1960-05-04'] }),
    created_at: Type.String({ format: 'date-time' }),
    current_role: Type.Optional(CurrentRoleSchema),
    death_date: Type.String({ examples: ['2019-04-10'] }),
    email: Type.String({ examples: ['aperson@example.com'] }),
    extras: Type.Object({}, { examples: [{ profession: 'Doctor' }] }),
    family_name: Type.String({ examples: ['Augusta'] }),
    gender: Type.String({ examples: ['female'] }),
    given_name: Type.String({ examples: ['Angela'] }),
    id: Type.String({ examples: ['ocd-person/adb58f21-f2fd-4830-85b6-f490b0867d14'] }),
    image: Type.String({ examples: ['https://example.com/ncimg/3.png'] }),
    jurisdiction: CompactJurisdictionSchema,
    links: Type.Optional(Type.Array(LinkSchema)),
    name: Type.String({ examples: ['Angela Augusta'] }),
    offices: Type.Optional(Type.Array(OfficeSchema)),
    openstates_url: Type.String({
      examples: ['https://openstates.org/person/amos-l-quick-iii-28NRPPfJA6FGVl9RrjpKjl/'],
    }),
    other_identifiers: Type.Optional(Type.Array(AltIdentifierSchema)),
    other_names: Type.Optional(Type.Array(AltNameSchema)),
    party: Type.String({ examples: ['Democratic'] }),
    sources: Type.Optional(Type.Array(LinkSchema)),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'Person' },
)

export type Person = Static<typeof PersonSchema>

export const PersonIncludeSchema = Type.Union(
  [
    Type.Literal('other_names'),
    Type.Literal('other_identifiers'),
    Type.Literal('links'),
    Type.Literal('sources'),
    Type.Literal('offices'),
  ],
  { ref: 'PersonInclude', description: 'An enumeration.' },
)

export type PersonInclude = Static<typeof PersonIncludeSchema>

export const PersonListSchema = Type.Object(
  { pagination: PaginationMetaSchema, results: Type.Array(PersonSchema) },
  { ref: 'PersonList' },
)

export type PersonList = Static<typeof PersonListSchema>
