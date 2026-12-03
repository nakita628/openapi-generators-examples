import { t } from 'elysia'

export const AltIdentifierSchema = t.Object(
  {
    identifier: t.String({ example: 'NCL000123', title: 'Identifier' }),
    scheme: t.String({ example: 'legacy_openstates', title: 'Scheme' }),
  },
  { title: 'AltIdentifier' },
)

export const AltNameSchema = t.Object(
  {
    name: t.String({ example: 'Auggie', title: 'Name' }),
    note: t.String({ example: 'nickname', title: 'Note' }),
  },
  { title: 'AltName' },
)

export const BillAbstractSchema = t.Object(
  {
    abstract: t.String({
      example: 'This bill designates a new state arachnid.',
      title: 'Abstract',
    }),
    note: t.String({ example: 'house abstract', title: 'Note' }),
  },
  { title: 'BillAbstract' },
)

export const OrganizationSchema = t.Object(
  {
    classification: t.String({ example: 'legislature', title: 'Classification' }),
    id: t.String({ example: 'ocd-organization/32aab083-d7a0-44e0-9b95-a7790c542605', title: 'Id' }),
    name: t.String({ example: 'North Carolina General Assembly', title: 'Name' }),
  },
  { title: 'Organization' },
)

export const BillActionSchema = t.Object(
  {
    classification: t.Array(t.String(), { example: ['passed'], title: 'Classification' }),
    date: t.String({ example: '2020-03-14', title: 'Date' }),
    description: t.String({ example: 'Passed 1st Reading', title: 'Description' }),
    order: t.Integer({ maximum: 9007199254740991, title: 'Order' }),
    organization: OrganizationSchema,
  },
  { title: 'BillAction' },
)

export const BillDocumentLinkSchema = t.Object(
  {
    media_type: t.String({ example: 'application/pdf', title: 'Media Type' }),
    url: t.String({ example: 'https://example.com/doc.pdf', title: 'Url' }),
  },
  { title: 'BillDocumentLink' },
)

export const BillDocumentOrVersionSchema = t.Object(
  {
    date: t.String({ example: '2020-10-01', title: 'Date' }),
    links: t.Array(BillDocumentLinkSchema, { title: 'Links' }),
    note: t.String({ example: 'Latest Version', title: 'Note' }),
  },
  { title: 'BillDocumentOrVersion' },
)

export const JurisdictionClassificationSchema = t.UnionEnum(['state', 'municipality', 'country'], {
  title: 'JurisdictionClassification',
  description: 'An enumeration.',
  default: undefined,
})

export const CompactJurisdictionSchema = t.Object(
  {
    classification: JurisdictionClassificationSchema,
    id: t.String({ example: 'ocd-jurisdiction/country:us/state:nc/government', title: 'Id' }),
    name: t.String({ example: 'North Carolina', title: 'Name' }),
  },
  { title: 'CompactJurisdiction' },
)

export const BillIdentifierSchema = t.Object(
  { identifier: t.String({ example: 'HB 74', title: 'Identifier' }) },
  { title: 'BillIdentifier' },
)

export const BillTitleSchema = t.Object(
  {
    note: t.String({ example: 'short title', title: 'Note' }),
    title: t.String({ example: 'Designating the scorpion as the state arachnid.', title: 'Title' }),
  },
  { title: 'BillTitle' },
)

export const RelatedBillSchema = t.Object(
  {
    identifier: t.String({ example: 'HB 123', title: 'Identifier' }),
    legislative_session: t.String({ example: '2022S1', title: 'Legislative Session' }),
    relation_type: t.String({ example: 'companion', title: 'Relation Type' }),
  },
  { title: 'RelatedBill' },
)

export const LinkSchema = t.Object(
  {
    note: t.String({ example: 'homepage', title: 'Note' }),
    url: t.String({ example: 'https://example.com/', title: 'Url' }),
  },
  { title: 'Link' },
)

export const OrgClassificationSchema = t.UnionEnum(
  ['legislature', 'executive', 'lower', 'upper', 'government'],
  { title: 'OrgClassification', description: 'An enumeration.', default: undefined },
)

export const CurrentRoleSchema = t.Object(
  {
    district: t.Optional(
      t.Union([t.String(), t.Integer({ maximum: 9007199254740991 })], {
        example: 3,
        title: 'District',
        default: '',
      }),
    ),
    division_id: t.Optional(
      t.String({
        example: 'ocd-division/country:us/state:nc/sldu:3',
        title: 'Division Id',
        default: '',
      }),
    ),
    org_classification: OrgClassificationSchema,
    title: t.String({ example: 'Senator', title: 'Title' }),
  },
  { title: 'CurrentRole' },
)

export const CompactPersonSchema = t.Object(
  {
    current_role: t.Optional(CurrentRoleSchema),
    id: t.String({ example: 'ocd-person/adb58f21-f2fd-4830-85b6-f490b0867d14', title: 'Id' }),
    name: t.String({ example: 'Angela Augusta', title: 'Name' }),
    party: t.String({ example: 'Democratic', title: 'Party' }),
  },
  { title: 'CompactPerson' },
)

export const BillSponsorshipSchema = t.Object(
  {
    classification: t.String({ example: 'primary', title: 'Classification' }),
    entity_type: t.String({ example: 'person', title: 'Entity Type' }),
    name: t.String({ example: 'JONES', title: 'Name' }),
    organization: t.Optional(OrganizationSchema),
    person: t.Optional(CompactPersonSchema),
    primary: t.Boolean({ title: 'Primary' }),
  },
  { title: 'BillSponsorship' },
)

export const VoteCountSchema = t.Object(
  {
    option: t.String({ example: 'yes', title: 'Option' }),
    value: t.Integer({ maximum: 9007199254740991, example: 48, title: 'Value' }),
  },
  { title: 'VoteCount' },
)

export const PersonVoteSchema = t.Object(
  {
    option: t.String({ example: 'no', title: 'Option' }),
    voter: t.Optional(CompactPersonSchema),
    voter_name: t.String({ example: 'Wu', title: 'Voter Name' }),
  },
  { title: 'PersonVote' },
)

export const VoteEventSchema = t.Object(
  {
    counts: t.Array(VoteCountSchema, { title: 'Counts' }),
    extras: t.Object({}, { title: 'Extras' }),
    id: t.String({ title: 'Id' }),
    identifier: t.String({ example: 'HV #3312', title: 'Identifier' }),
    motion_classification: t.Optional(
      t.Array(t.String(), { example: ['passage'], title: 'Motion Classification', default: [] }),
    ),
    motion_text: t.String({ example: 'Shall the bill be passed?', title: 'Motion Text' }),
    organization: OrganizationSchema,
    result: t.String({ example: 'pass', title: 'Result' }),
    sources: t.Array(LinkSchema, { title: 'Sources' }),
    start_date: t.String({ example: '2020-09-18', title: 'Start Date' }),
    votes: t.Array(PersonVoteSchema, { title: 'Votes' }),
  },
  { title: 'VoteEvent' },
)

export const BillSchema = t.Object(
  {
    abstracts: t.Optional(t.Array(BillAbstractSchema, { title: 'Abstracts' })),
    actions: t.Optional(t.Array(BillActionSchema, { title: 'Actions' })),
    classification: t.Optional(
      t.Array(t.String(), { example: ['resolution'], title: 'Classification', default: [] }),
    ),
    created_at: t.Date({ title: 'Created At' }),
    documents: t.Optional(t.Array(BillDocumentOrVersionSchema, { title: 'Documents' })),
    extras: t.Optional(t.Object({}, { example: {}, title: 'Extras', default: {} })),
    first_action_date: t.Optional(
      t.String({ example: '2020-01-01', title: 'First Action Date', default: '' }),
    ),
    from_organization: OrganizationSchema,
    id: t.String({ example: 'ocd-bill/f0049138-1ad8-4506-a2a4-f4dd1251bbba', title: 'Id' }),
    identifier: t.String({ example: 'SB 113', title: 'Identifier' }),
    jurisdiction: CompactJurisdictionSchema,
    latest_action_date: t.Optional(
      t.String({ example: '2020-02-01', title: 'Latest Action Date', default: '' }),
    ),
    latest_action_description: t.Optional(
      t.String({ example: 'Introduced in House', title: 'Latest Action Description', default: '' }),
    ),
    latest_passage_date: t.Optional(
      t.String({ example: '2020-03-01', title: 'Latest Passage Date', default: '' }),
    ),
    openstates_url: t.String({
      example: 'https://openstates.org/nc/bills/2019/HB1105/',
      title: 'Openstates Url',
    }),
    other_identifiers: t.Optional(t.Array(BillIdentifierSchema, { title: 'Other Identifiers' })),
    other_titles: t.Optional(t.Array(BillTitleSchema, { title: 'Other Titles' })),
    related_bills: t.Optional(t.Array(RelatedBillSchema, { title: 'Related Bills' })),
    session: t.String({ example: '2020', title: 'Session' }),
    sources: t.Optional(t.Array(LinkSchema, { title: 'Sources' })),
    sponsorships: t.Optional(t.Array(BillSponsorshipSchema, { title: 'Sponsorships' })),
    subject: t.Optional(
      t.Array(t.String(), { example: ['SCORPIONS', 'SYMBOLS'], title: 'Subject', default: [] }),
    ),
    title: t.String({ example: 'Adopting a State Scorpion', title: 'Title' }),
    updated_at: t.Date({ title: 'Updated At' }),
    versions: t.Optional(t.Array(BillDocumentOrVersionSchema, { title: 'Versions' })),
    votes: t.Optional(t.Array(VoteEventSchema, { title: 'Votes' })),
  },
  { title: 'Bill' },
)

export const BillIncludeSchema = t.UnionEnum(
  [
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
  ],
  { title: 'BillInclude', description: 'An enumeration.', default: undefined },
)

export const PaginationMetaSchema = t.Object(
  {
    max_page: t.Integer({ maximum: 9007199254740991, example: 3, title: 'Max Page' }),
    page: t.Integer({ maximum: 9007199254740991, example: 1, title: 'Page' }),
    per_page: t.Integer({ maximum: 9007199254740991, example: 20, title: 'Per Page' }),
    total_items: t.Integer({ maximum: 9007199254740991, example: 52, title: 'Total Items' }),
  },
  { title: 'PaginationMeta' },
)

export const BillListSchema = t.Object(
  { pagination: PaginationMetaSchema, results: t.Array(BillSchema, { title: 'Results' }) },
  { title: 'BillList' },
)

export const BillSortOptionSchema = t.UnionEnum(
  [
    'updated_asc',
    'updated_desc',
    'first_action_asc',
    'first_action_desc',
    'latest_action_asc',
    'latest_action_desc',
  ],
  { title: 'BillSortOption', description: 'An enumeration.', default: undefined },
)

export const PostSchema = t.Object(
  {
    division_id: t.String({
      example: 'ocd-division/country:us/state:mn/sldu:4',
      title: 'Division Id',
    }),
    label: t.String({ example: '2', title: 'Label' }),
    maximum_memberships: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      title: 'Maximum Memberships',
    }),
    role: t.String({ example: 'Senator', title: 'Role' }),
  },
  { title: 'Post' },
)

export const ChamberSchema = t.Object(
  {
    classification: t.String({ example: 'legislature', title: 'Classification' }),
    districts: t.Optional(t.Array(PostSchema, { title: 'Districts' })),
    id: t.String({ example: 'ocd-organization/32aab083-d7a0-44e0-9b95-a7790c542605', title: 'Id' }),
    name: t.String({ example: 'North Carolina General Assembly', title: 'Name' }),
  },
  { title: 'Chamber' },
)

export const CommitteeClassificationSchema = t.UnionEnum(['committee', 'subcommittee'], {
  title: 'CommitteeClassification',
  description: 'An enumeration.',
  default: undefined,
})

export const CommitteeMembershipSchema = t.Object(
  {
    person: t.Optional(CompactPersonSchema),
    person_name: t.String({ title: 'Person Name' }),
    role: t.String({ title: 'Role' }),
  },
  { title: 'CommitteeMembership' },
)

export const CommitteeSchema = t.Object(
  {
    classification: CommitteeClassificationSchema,
    extras: t.Object({}, { example: { room: 'Room 4B' }, title: 'Extras' }),
    id: t.String({ example: 'ocd-organization/aabbbbcc-dddd-eeee-ffff-0123456789ab', title: 'Id' }),
    links: t.Optional(t.Array(LinkSchema, { title: 'Links' })),
    memberships: t.Optional(t.Array(CommitteeMembershipSchema, { title: 'Memberships' })),
    name: t.String({ example: 'Health & Public Services', title: 'Name' }),
    other_names: t.Optional(t.Array(AltNameSchema, { title: 'Other Names' })),
    parent_id: t.String({
      example: 'ocd-organization/aabbbbcc-dddd-eeee-ffff-999988887777',
      title: 'Parent Id',
    }),
    sources: t.Optional(t.Array(LinkSchema, { title: 'Sources' })),
  },
  { title: 'Committee' },
)

export const CommitteeIncludeSchema = t.UnionEnum(['memberships', 'links', 'sources'], {
  title: 'CommitteeInclude',
  description: 'An enumeration.',
  default: undefined,
})

export const CommitteeListSchema = t.Object(
  { pagination: PaginationMetaSchema, results: t.Array(CommitteeSchema, { title: 'Results' }) },
  { title: 'CommitteeList' },
)

export const CompactBillSchema = t.Object(
  {
    id: t.String({ example: 'ocd-bill/12345678-0000-1111-2222-333344445555', title: 'Id' }),
    identifier: t.String({ title: 'Identifier' }),
    session: t.String({ title: 'Session' }),
    title: t.String({ title: 'Title' }),
  },
  { title: 'CompactBill' },
)

export const CompactVoteEventSchema = t.Object(
  {
    id: t.String({ example: 'ocd-vote/12345678-0000-1111-2222-333344445555', title: 'Id' }),
    motion_text: t.String({ example: 'Shall the bill be passed?', title: 'Motion Text' }),
  },
  { title: 'CompactVoteEvent' },
)

export const DataExportSchema = t.Object(
  {
    created_at: t.Date({ title: 'Created At' }),
    data_type: t.String({ title: 'Data Type' }),
    updated_at: t.Date({ title: 'Updated At' }),
    url: t.String({ title: 'Url' }),
  },
  { title: 'DataExport' },
)

export const EventMediaSchema = t.Object(
  {
    classification: t.String({ title: 'Classification' }),
    date: t.String({ title: 'Date' }),
    links: t.Array(LinkSchema, { title: 'Links' }),
    note: t.String({ title: 'Note' }),
    offset: t.Integer({ maximum: 9007199254740991, title: 'Offset' }),
  },
  { title: 'EventMedia' },
)

export const EventRelatedEntitySchema = t.Object(
  {
    bill: t.Optional(CompactBillSchema),
    entity_type: t.String({ example: 'person', title: 'Entity Type' }),
    name: t.String({ example: 'JONES', title: 'Name' }),
    note: t.String({ title: 'Note' }),
    organization: t.Optional(OrganizationSchema),
    person: t.Optional(CompactPersonSchema),
    vote: t.Optional(CompactVoteEventSchema),
  },
  { title: 'EventRelatedEntity' },
)

export const EventAgendaItemSchema = t.Object(
  {
    classification: t.Array(t.String(), { title: 'Classification' }),
    description: t.String({ title: 'Description' }),
    extras: t.Object({}, { title: 'Extras' }),
    media: t.Array(EventMediaSchema, { title: 'Media' }),
    notes: t.Array(t.String(), { title: 'Notes' }),
    order: t.Integer({ maximum: 9007199254740991, title: 'Order' }),
    related_entities: t.Array(EventRelatedEntitySchema, { title: 'Related Entities' }),
    subjects: t.Array(t.String(), { title: 'Subjects' }),
  },
  { title: 'EventAgendaItem' },
)

export const EventDocumentSchema = t.Object(
  {
    classification: t.String({ title: 'Classification' }),
    date: t.String({ title: 'Date' }),
    links: t.Array(LinkSchema, { title: 'Links' }),
    note: t.String({ title: 'Note' }),
  },
  { title: 'EventDocument' },
)

export const EventLocationSchema = t.Object(
  { name: t.String({ title: 'Name' }), url: t.String({ title: 'Url' }) },
  { title: 'EventLocation' },
)

export const EventParticipantSchema = t.Object(
  {
    entity_type: t.String({ example: 'person', title: 'Entity Type' }),
    name: t.String({ example: 'JONES', title: 'Name' }),
    note: t.String({ title: 'Note' }),
    organization: t.Optional(OrganizationSchema),
    person: t.Optional(CompactPersonSchema),
  },
  { title: 'EventParticipant' },
)

export const EventSchema = t.Object(
  {
    agenda: t.Optional(t.Array(EventAgendaItemSchema, { title: 'Agenda' })),
    all_day: t.Boolean({ title: 'All Day' }),
    classification: t.String({ title: 'Classification' }),
    deleted: t.Boolean({ title: 'Deleted' }),
    description: t.String({ title: 'Description' }),
    documents: t.Optional(t.Array(EventDocumentSchema, { title: 'Documents' })),
    end_date: t.String({ title: 'End Date' }),
    id: t.String({ title: 'Id' }),
    jurisdiction: CompactJurisdictionSchema,
    links: t.Optional(t.Array(LinkSchema, { title: 'Links' })),
    location: t.Optional(EventLocationSchema),
    media: t.Optional(t.Array(EventMediaSchema, { title: 'Media' })),
    name: t.String({ title: 'Name' }),
    participants: t.Optional(t.Array(EventParticipantSchema, { title: 'Participants' })),
    sources: t.Optional(t.Array(LinkSchema, { title: 'Sources' })),
    start_date: t.String({ title: 'Start Date' }),
    status: t.String({ title: 'Status' }),
    upstream_id: t.String({ title: 'Upstream Id' }),
  },
  { title: 'Event' },
)

export const EventIncludeSchema = t.UnionEnum(
  ['links', 'sources', 'media', 'documents', 'participants', 'agenda'],
  { title: 'EventInclude', description: 'An enumeration.', default: undefined },
)

export const EventListSchema = t.Object(
  { pagination: PaginationMetaSchema, results: t.Array(EventSchema, { title: 'Results' }) },
  { title: 'EventList' },
)

export const ValidationErrorSchema = t.Object(
  {
    loc: t.Array(t.Union([t.String(), t.Integer({ maximum: 9007199254740991 })]), {
      title: 'Location',
    }),
    msg: t.String({ title: 'Message' }),
    type: t.String({ title: 'Error Type' }),
  },
  { title: 'ValidationError' },
)

export const HTTPValidationErrorSchema = t.Object(
  { detail: t.Optional(t.Array(ValidationErrorSchema, { title: 'Detail' })) },
  { title: 'HTTPValidationError' },
)

export const RunPlanSchema = t.Object(
  {
    end_time: t.Date({ title: 'End Time' }),
    start_time: t.Date({ title: 'Start Time' }),
    success: t.Boolean({ title: 'Success' }),
  },
  { title: 'RunPlan' },
)

export const LegislativeSessionSchema = t.Object(
  {
    classification: t.String({ title: 'Classification' }),
    downloads: t.Optional(t.Array(DataExportSchema, { title: 'Downloads' })),
    end_date: t.String({ title: 'End Date' }),
    identifier: t.String({ title: 'Identifier' }),
    name: t.String({ title: 'Name' }),
    start_date: t.String({ title: 'Start Date' }),
  },
  { title: 'LegislativeSession' },
)

export const JurisdictionSchema = t.Object(
  {
    classification: JurisdictionClassificationSchema,
    division_id: t.Optional(
      t.String({ example: 'ocd-division/country:us/state:nc', title: 'Division Id', default: '' }),
    ),
    id: t.String({ example: 'ocd-jurisdiction/country:us/state:nc/government', title: 'Id' }),
    latest_bill_update: t.Date({ title: 'Latest Bill Update' }),
    latest_people_update: t.Date({ title: 'Latest People Update' }),
    latest_runs: t.Optional(t.Array(RunPlanSchema, { title: 'Latest Runs' })),
    legislative_sessions: t.Optional(
      t.Array(LegislativeSessionSchema, { title: 'Legislative Sessions' }),
    ),
    name: t.String({ example: 'North Carolina', title: 'Name' }),
    organizations: t.Optional(t.Array(ChamberSchema, { title: 'Organizations' })),
    url: t.String({ example: 'https://nc.gov', title: 'Url' }),
  },
  { title: 'Jurisdiction' },
)

export const JurisdictionIncludeSchema = t.UnionEnum(
  ['organizations', 'legislative_sessions', 'latest_runs'],
  { title: 'JurisdictionInclude', description: 'An enumeration.', default: undefined },
)

export const JurisdictionListSchema = t.Object(
  { pagination: PaginationMetaSchema, results: t.Array(JurisdictionSchema, { title: 'Results' }) },
  { title: 'JurisdictionList' },
)

export const OfficeSchema = t.Object(
  {
    address: t.Optional(
      t.String({ example: '212 Maple Lane; Raleigh NC; 27526', title: 'Address' }),
    ),
    classification: t.Optional(t.String({ example: 'capitol', title: 'Classification' })),
    fax: t.Optional(t.String({ example: '919-555-1234', title: 'Fax' })),
    name: t.String({ example: 'District Office', title: 'Name' }),
    voice: t.Optional(t.String({ example: '919-555-0064', title: 'Voice' })),
  },
  { title: 'Office' },
)

export const PersonSchema = t.Object(
  {
    birth_date: t.String({ example: '1960-05-04', title: 'Birth Date' }),
    created_at: t.Date({ title: 'Created At' }),
    current_role: t.Optional(CurrentRoleSchema),
    death_date: t.String({ example: '2019-04-10', title: 'Death Date' }),
    email: t.String({ example: 'aperson@example.com', title: 'Email' }),
    extras: t.Object({}, { example: { profession: 'Doctor' }, title: 'Extras' }),
    family_name: t.String({ example: 'Augusta', title: 'Family Name' }),
    gender: t.String({ example: 'female', title: 'Gender' }),
    given_name: t.String({ example: 'Angela', title: 'Given Name' }),
    id: t.String({ example: 'ocd-person/adb58f21-f2fd-4830-85b6-f490b0867d14', title: 'Id' }),
    image: t.String({ example: 'https://example.com/ncimg/3.png', title: 'Image' }),
    jurisdiction: CompactJurisdictionSchema,
    links: t.Optional(t.Array(LinkSchema, { title: 'Links' })),
    name: t.String({ example: 'Angela Augusta', title: 'Name' }),
    offices: t.Optional(t.Array(OfficeSchema, { title: 'Offices' })),
    openstates_url: t.String({
      example: 'https://openstates.org/person/amos-l-quick-iii-28NRPPfJA6FGVl9RrjpKjl/',
      title: 'Openstates Url',
    }),
    other_identifiers: t.Optional(t.Array(AltIdentifierSchema, { title: 'Other Identifiers' })),
    other_names: t.Optional(t.Array(AltNameSchema, { title: 'Other Names' })),
    party: t.String({ example: 'Democratic', title: 'Party' }),
    sources: t.Optional(t.Array(LinkSchema, { title: 'Sources' })),
    updated_at: t.Date({ title: 'Updated At' }),
  },
  { title: 'Person' },
)

export const PersonIncludeSchema = t.UnionEnum(
  ['other_names', 'other_identifiers', 'links', 'sources', 'offices'],
  { title: 'PersonInclude', description: 'An enumeration.', default: undefined },
)

export const PersonListSchema = t.Object(
  { pagination: PaginationMetaSchema, results: t.Array(PersonSchema, { title: 'Results' }) },
  { title: 'PersonList' },
)
