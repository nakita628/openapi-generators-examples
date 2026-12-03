import * as z from 'zod'

export const AltIdentifierSchema = z
  .object({
    identifier: z.string().meta({ examples: ['NCL000123'] }),
    scheme: z.string().meta({ examples: ['legacy_openstates'] }),
  })
  .meta({ ref: 'AltIdentifier' })

export type AltIdentifier = z.infer<typeof AltIdentifierSchema>

export const AltNameSchema = z
  .object({
    name: z.string().meta({ examples: ['Auggie'] }),
    note: z.string().meta({ examples: ['nickname'] }),
  })
  .meta({ ref: 'AltName' })

export type AltName = z.infer<typeof AltNameSchema>

export const BillAbstractSchema = z
  .object({
    abstract: z.string().meta({ examples: ['This bill designates a new state arachnid.'] }),
    note: z.string().meta({ examples: ['house abstract'] }),
  })
  .meta({ ref: 'BillAbstract' })

export type BillAbstract = z.infer<typeof BillAbstractSchema>

export const OrganizationSchema = z
  .object({
    classification: z.string().meta({ examples: ['legislature'] }),
    id: z.string().meta({ examples: ['ocd-organization/32aab083-d7a0-44e0-9b95-a7790c542605'] }),
    name: z.string().meta({ examples: ['North Carolina General Assembly'] }),
  })
  .meta({ ref: 'Organization' })

export type Organization = z.infer<typeof OrganizationSchema>

export const BillActionSchema = z
  .object({
    classification: z.array(z.string()).meta({ examples: [['passed']] }),
    date: z.string().meta({ examples: ['2020-03-14'] }),
    description: z.string().meta({ examples: ['Passed 1st Reading'] }),
    order: z.int(),
    organization: OrganizationSchema,
  })
  .meta({ ref: 'BillAction' })

export type BillAction = z.infer<typeof BillActionSchema>

export const BillDocumentLinkSchema = z
  .object({
    media_type: z.string().meta({ examples: ['application/pdf'] }),
    url: z.string().meta({ examples: ['https://example.com/doc.pdf'] }),
  })
  .meta({ ref: 'BillDocumentLink' })

export type BillDocumentLink = z.infer<typeof BillDocumentLinkSchema>

export const BillDocumentOrVersionSchema = z
  .object({
    date: z.string().meta({ examples: ['2020-10-01'] }),
    links: z.array(BillDocumentLinkSchema),
    note: z.string().meta({ examples: ['Latest Version'] }),
  })
  .meta({ ref: 'BillDocumentOrVersion' })

export type BillDocumentOrVersion = z.infer<typeof BillDocumentOrVersionSchema>

export const JurisdictionClassificationSchema = z
  .enum(['state', 'municipality', 'country'])
  .meta({ description: 'An enumeration.' })
  .meta({ ref: 'JurisdictionClassification' })

export type JurisdictionClassification = z.infer<typeof JurisdictionClassificationSchema>

export const CompactJurisdictionSchema = z
  .object({
    classification: JurisdictionClassificationSchema.meta({ examples: ['state'] }),
    id: z.string().meta({ examples: ['ocd-jurisdiction/country:us/state:nc/government'] }),
    name: z.string().meta({ examples: ['North Carolina'] }),
  })
  .meta({ ref: 'CompactJurisdiction' })

export type CompactJurisdiction = z.infer<typeof CompactJurisdictionSchema>

export const BillIdentifierSchema = z
  .object({ identifier: z.string().meta({ examples: ['HB 74'] }) })
  .meta({ ref: 'BillIdentifier' })

export type BillIdentifier = z.infer<typeof BillIdentifierSchema>

export const BillTitleSchema = z
  .object({
    note: z.string().meta({ examples: ['short title'] }),
    title: z.string().meta({ examples: ['Designating the scorpion as the state arachnid.'] }),
  })
  .meta({ ref: 'BillTitle' })

export type BillTitle = z.infer<typeof BillTitleSchema>

export const RelatedBillSchema = z
  .object({
    identifier: z.string().meta({ examples: ['HB 123'] }),
    legislative_session: z.string().meta({ examples: ['2022S1'] }),
    relation_type: z.string().meta({ examples: ['companion'] }),
  })
  .meta({ ref: 'RelatedBill' })

export type RelatedBill = z.infer<typeof RelatedBillSchema>

export const LinkSchema = z
  .object({
    note: z.string().meta({ examples: ['homepage'] }),
    url: z.string().meta({ examples: ['https://example.com/'] }),
  })
  .meta({ ref: 'Link' })

export type Link = z.infer<typeof LinkSchema>

export const OrgClassificationSchema = z
  .enum(['legislature', 'executive', 'lower', 'upper', 'government'])
  .meta({ description: 'An enumeration.' })
  .meta({ ref: 'OrgClassification' })

export type OrgClassification = z.infer<typeof OrgClassificationSchema>

export const CurrentRoleSchema = z
  .object({
    district: z
      .union([z.string(), z.int()])
      .default('')
      .meta({ examples: [3] })
      .exactOptional(),
    division_id: z
      .string()
      .default('')
      .meta({ examples: ['ocd-division/country:us/state:nc/sldu:3'] })
      .exactOptional(),
    org_classification: OrgClassificationSchema.meta({ examples: ['upper'] }),
    title: z.string().meta({ examples: ['Senator'] }),
  })
  .meta({ ref: 'CurrentRole' })

export type CurrentRole = z.infer<typeof CurrentRoleSchema>

export const CompactPersonSchema = z
  .object({
    current_role: CurrentRoleSchema.exactOptional(),
    id: z.string().meta({ examples: ['ocd-person/adb58f21-f2fd-4830-85b6-f490b0867d14'] }),
    name: z.string().meta({ examples: ['Angela Augusta'] }),
    party: z.string().meta({ examples: ['Democratic'] }),
  })
  .meta({ ref: 'CompactPerson' })

export type CompactPerson = z.infer<typeof CompactPersonSchema>

export const BillSponsorshipSchema = z
  .object({
    classification: z.string().meta({ examples: ['primary'] }),
    entity_type: z.string().meta({ examples: ['person'] }),
    name: z.string().meta({ examples: ['JONES'] }),
    organization: OrganizationSchema.exactOptional(),
    person: CompactPersonSchema.exactOptional(),
    primary: z.boolean(),
  })
  .meta({ ref: 'BillSponsorship' })

export type BillSponsorship = z.infer<typeof BillSponsorshipSchema>

export const VoteCountSchema = z
  .object({
    option: z.string().meta({ examples: ['yes'] }),
    value: z.int().meta({ examples: [48] }),
  })
  .meta({ ref: 'VoteCount' })

export type VoteCount = z.infer<typeof VoteCountSchema>

export const PersonVoteSchema = z
  .object({
    option: z.string().meta({ examples: ['no'] }),
    voter: CompactPersonSchema.exactOptional(),
    voter_name: z.string().meta({ examples: ['Wu'] }),
  })
  .meta({ ref: 'PersonVote' })

export type PersonVote = z.infer<typeof PersonVoteSchema>

export const VoteEventSchema = z
  .object({
    counts: z.array(VoteCountSchema),
    extras: z.object({}),
    id: z.string(),
    identifier: z.string().meta({ examples: ['HV #3312'] }),
    motion_classification: z
      .array(z.string())
      .default([])
      .meta({ examples: [['passage']] })
      .exactOptional(),
    motion_text: z.string().meta({ examples: ['Shall the bill be passed?'] }),
    organization: OrganizationSchema,
    result: z.string().meta({ examples: ['pass'] }),
    sources: z.array(LinkSchema),
    start_date: z.string().meta({ examples: ['2020-09-18'] }),
    votes: z.array(PersonVoteSchema),
  })
  .meta({ ref: 'VoteEvent' })

export type VoteEvent = z.infer<typeof VoteEventSchema>

export const BillSchema = z
  .object({
    abstracts: z.array(BillAbstractSchema).exactOptional(),
    actions: z.array(BillActionSchema).exactOptional(),
    classification: z
      .array(z.string())
      .default([])
      .meta({ examples: [['resolution']] })
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }),
    documents: z.array(BillDocumentOrVersionSchema).exactOptional(),
    extras: z
      .object({})
      .default({})
      .meta({ examples: [{}] })
      .exactOptional(),
    first_action_date: z
      .string()
      .default('')
      .meta({ examples: ['2020-01-01'] })
      .exactOptional(),
    from_organization: OrganizationSchema,
    id: z.string().meta({ examples: ['ocd-bill/f0049138-1ad8-4506-a2a4-f4dd1251bbba'] }),
    identifier: z.string().meta({ examples: ['SB 113'] }),
    jurisdiction: CompactJurisdictionSchema,
    latest_action_date: z
      .string()
      .default('')
      .meta({ examples: ['2020-02-01'] })
      .exactOptional(),
    latest_action_description: z
      .string()
      .default('')
      .meta({ examples: ['Introduced in House'] })
      .exactOptional(),
    latest_passage_date: z
      .string()
      .default('')
      .meta({ examples: ['2020-03-01'] })
      .exactOptional(),
    openstates_url: z.string().meta({ examples: ['https://openstates.org/nc/bills/2019/HB1105/'] }),
    other_identifiers: z.array(BillIdentifierSchema).exactOptional(),
    other_titles: z.array(BillTitleSchema).exactOptional(),
    related_bills: z.array(RelatedBillSchema).exactOptional(),
    session: z.string().meta({ examples: ['2020'] }),
    sources: z.array(LinkSchema).exactOptional(),
    sponsorships: z.array(BillSponsorshipSchema).exactOptional(),
    subject: z
      .array(z.string())
      .default([])
      .meta({ examples: [['SCORPIONS', 'SYMBOLS']] })
      .exactOptional(),
    title: z.string().meta({ examples: ['Adopting a State Scorpion'] }),
    updated_at: z.iso.datetime({ offset: true }),
    versions: z.array(BillDocumentOrVersionSchema).exactOptional(),
    votes: z.array(VoteEventSchema).exactOptional(),
  })
  .meta({ ref: 'Bill' })

export type Bill = z.infer<typeof BillSchema>

export const BillIncludeSchema = z
  .enum([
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
  ])
  .meta({ description: 'An enumeration.' })
  .meta({ ref: 'BillInclude' })

export type BillInclude = z.infer<typeof BillIncludeSchema>

export const PaginationMetaSchema = z
  .object({
    max_page: z.int().meta({ examples: [3] }),
    page: z.int().meta({ examples: [1] }),
    per_page: z.int().meta({ examples: [20] }),
    total_items: z.int().meta({ examples: [52] }),
  })
  .meta({ ref: 'PaginationMeta' })

export type PaginationMeta = z.infer<typeof PaginationMetaSchema>

export const BillListSchema = z
  .object({ pagination: PaginationMetaSchema, results: z.array(BillSchema) })
  .meta({ ref: 'BillList' })

export type BillList = z.infer<typeof BillListSchema>

export const BillSortOptionSchema = z
  .enum([
    'updated_asc',
    'updated_desc',
    'first_action_asc',
    'first_action_desc',
    'latest_action_asc',
    'latest_action_desc',
  ])
  .meta({ description: 'An enumeration.' })
  .meta({ ref: 'BillSortOption' })

export type BillSortOption = z.infer<typeof BillSortOptionSchema>

export const PostSchema = z
  .object({
    division_id: z.string().meta({ examples: ['ocd-division/country:us/state:mn/sldu:4'] }),
    label: z.string().meta({ examples: ['2'] }),
    maximum_memberships: z.int().meta({ examples: [1] }),
    role: z.string().meta({ examples: ['Senator'] }),
  })
  .meta({ ref: 'Post' })

export type Post = z.infer<typeof PostSchema>

export const ChamberSchema = z
  .object({
    classification: z.string().meta({ examples: ['legislature'] }),
    districts: z.array(PostSchema).exactOptional(),
    id: z.string().meta({ examples: ['ocd-organization/32aab083-d7a0-44e0-9b95-a7790c542605'] }),
    name: z.string().meta({ examples: ['North Carolina General Assembly'] }),
  })
  .meta({ ref: 'Chamber' })

export type Chamber = z.infer<typeof ChamberSchema>

export const CommitteeClassificationSchema = z
  .enum(['committee', 'subcommittee'])
  .meta({ description: 'An enumeration.' })
  .meta({ ref: 'CommitteeClassification' })

export type CommitteeClassification = z.infer<typeof CommitteeClassificationSchema>

export const CommitteeMembershipSchema = z
  .object({
    person: CompactPersonSchema.exactOptional(),
    person_name: z.string(),
    role: z.string(),
  })
  .meta({ ref: 'CommitteeMembership' })

export type CommitteeMembership = z.infer<typeof CommitteeMembershipSchema>

export const CommitteeSchema = z
  .object({
    classification: CommitteeClassificationSchema,
    extras: z.object({}).meta({ examples: [{ room: 'Room 4B' }] }),
    id: z.string().meta({ examples: ['ocd-organization/aabbbbcc-dddd-eeee-ffff-0123456789ab'] }),
    links: z.array(LinkSchema).exactOptional(),
    memberships: z.array(CommitteeMembershipSchema).exactOptional(),
    name: z.string().meta({ examples: ['Health & Public Services'] }),
    other_names: z.array(AltNameSchema).exactOptional(),
    parent_id: z
      .string()
      .meta({ examples: ['ocd-organization/aabbbbcc-dddd-eeee-ffff-999988887777'] }),
    sources: z.array(LinkSchema).exactOptional(),
  })
  .meta({ ref: 'Committee' })

export type Committee = z.infer<typeof CommitteeSchema>

export const CommitteeIncludeSchema = z
  .enum(['memberships', 'links', 'sources'])
  .meta({ description: 'An enumeration.' })
  .meta({ ref: 'CommitteeInclude' })

export type CommitteeInclude = z.infer<typeof CommitteeIncludeSchema>

export const CommitteeListSchema = z
  .object({ pagination: PaginationMetaSchema, results: z.array(CommitteeSchema) })
  .meta({ ref: 'CommitteeList' })

export type CommitteeList = z.infer<typeof CommitteeListSchema>

export const CompactBillSchema = z
  .object({
    id: z.string().meta({ examples: ['ocd-bill/12345678-0000-1111-2222-333344445555'] }),
    identifier: z.string(),
    session: z.string(),
    title: z.string(),
  })
  .meta({ ref: 'CompactBill' })

export type CompactBill = z.infer<typeof CompactBillSchema>

export const CompactVoteEventSchema = z
  .object({
    id: z.string().meta({ examples: ['ocd-vote/12345678-0000-1111-2222-333344445555'] }),
    motion_text: z.string().meta({ examples: ['Shall the bill be passed?'] }),
  })
  .meta({ ref: 'CompactVoteEvent' })

export type CompactVoteEvent = z.infer<typeof CompactVoteEventSchema>

export const DataExportSchema = z
  .object({
    created_at: z.iso.datetime({ offset: true }),
    data_type: z.string(),
    updated_at: z.iso.datetime({ offset: true }),
    url: z.string(),
  })
  .meta({ ref: 'DataExport' })

export type DataExport = z.infer<typeof DataExportSchema>

export const EventMediaSchema = z
  .object({
    classification: z.string(),
    date: z.string(),
    links: z.array(LinkSchema),
    note: z.string(),
    offset: z.int(),
  })
  .meta({ ref: 'EventMedia' })

export type EventMedia = z.infer<typeof EventMediaSchema>

export const EventRelatedEntitySchema = z
  .object({
    bill: CompactBillSchema.exactOptional(),
    entity_type: z.string().meta({ examples: ['person'] }),
    name: z.string().meta({ examples: ['JONES'] }),
    note: z.string(),
    organization: OrganizationSchema.exactOptional(),
    person: CompactPersonSchema.exactOptional(),
    vote: CompactVoteEventSchema.exactOptional(),
  })
  .meta({ ref: 'EventRelatedEntity' })

export type EventRelatedEntity = z.infer<typeof EventRelatedEntitySchema>

export const EventAgendaItemSchema = z
  .object({
    classification: z.array(z.string()),
    description: z.string(),
    extras: z.object({}),
    media: z.array(EventMediaSchema),
    notes: z.array(z.string()),
    order: z.int(),
    related_entities: z.array(EventRelatedEntitySchema),
    subjects: z.array(z.string()),
  })
  .meta({ ref: 'EventAgendaItem' })

export type EventAgendaItem = z.infer<typeof EventAgendaItemSchema>

export const EventDocumentSchema = z
  .object({
    classification: z.string(),
    date: z.string(),
    links: z.array(LinkSchema),
    note: z.string(),
  })
  .meta({ ref: 'EventDocument' })

export type EventDocument = z.infer<typeof EventDocumentSchema>

export const EventLocationSchema = z
  .object({ name: z.string(), url: z.string() })
  .meta({ ref: 'EventLocation' })

export type EventLocation = z.infer<typeof EventLocationSchema>

export const EventParticipantSchema = z
  .object({
    entity_type: z.string().meta({ examples: ['person'] }),
    name: z.string().meta({ examples: ['JONES'] }),
    note: z.string(),
    organization: OrganizationSchema.exactOptional(),
    person: CompactPersonSchema.exactOptional(),
  })
  .meta({ ref: 'EventParticipant' })

export type EventParticipant = z.infer<typeof EventParticipantSchema>

export const EventSchema = z
  .object({
    agenda: z.array(EventAgendaItemSchema).exactOptional(),
    all_day: z.boolean(),
    classification: z.string(),
    deleted: z.boolean(),
    description: z.string(),
    documents: z.array(EventDocumentSchema).exactOptional(),
    end_date: z.string(),
    id: z.string(),
    jurisdiction: CompactJurisdictionSchema,
    links: z.array(LinkSchema).exactOptional(),
    location: EventLocationSchema.exactOptional(),
    media: z.array(EventMediaSchema).exactOptional(),
    name: z.string(),
    participants: z.array(EventParticipantSchema).exactOptional(),
    sources: z.array(LinkSchema).exactOptional(),
    start_date: z.string(),
    status: z.string(),
    upstream_id: z.string(),
  })
  .meta({ ref: 'Event' })

export type Event = z.infer<typeof EventSchema>

export const EventIncludeSchema = z
  .enum(['links', 'sources', 'media', 'documents', 'participants', 'agenda'])
  .meta({ description: 'An enumeration.' })
  .meta({ ref: 'EventInclude' })

export type EventInclude = z.infer<typeof EventIncludeSchema>

export const EventListSchema = z
  .object({ pagination: PaginationMetaSchema, results: z.array(EventSchema) })
  .meta({ ref: 'EventList' })

export type EventList = z.infer<typeof EventListSchema>

export const ValidationErrorSchema = z
  .object({ loc: z.array(z.union([z.string(), z.int()])), msg: z.string(), type: z.string() })
  .meta({ ref: 'ValidationError' })

export type ValidationError = z.infer<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = z
  .object({ detail: z.array(ValidationErrorSchema).exactOptional() })
  .meta({ ref: 'HTTPValidationError' })

export type HTTPValidationError = z.infer<typeof HTTPValidationErrorSchema>

export const RunPlanSchema = z
  .object({
    end_time: z.iso.datetime({ offset: true }),
    start_time: z.iso.datetime({ offset: true }),
    success: z.boolean(),
  })
  .meta({ ref: 'RunPlan' })

export type RunPlan = z.infer<typeof RunPlanSchema>

export const LegislativeSessionSchema = z
  .object({
    classification: z.string(),
    downloads: z.array(DataExportSchema).exactOptional(),
    end_date: z.string(),
    identifier: z.string(),
    name: z.string(),
    start_date: z.string(),
  })
  .meta({ ref: 'LegislativeSession' })

export type LegislativeSession = z.infer<typeof LegislativeSessionSchema>

export const JurisdictionSchema = z
  .object({
    classification: JurisdictionClassificationSchema.meta({ examples: ['state'] }),
    division_id: z
      .string()
      .default('')
      .meta({ examples: ['ocd-division/country:us/state:nc'] })
      .exactOptional(),
    id: z.string().meta({ examples: ['ocd-jurisdiction/country:us/state:nc/government'] }),
    latest_bill_update: z.iso.datetime({ offset: true }),
    latest_people_update: z.iso.datetime({ offset: true }),
    latest_runs: z.array(RunPlanSchema).exactOptional(),
    legislative_sessions: z.array(LegislativeSessionSchema).exactOptional(),
    name: z.string().meta({ examples: ['North Carolina'] }),
    organizations: z.array(ChamberSchema).exactOptional(),
    url: z.string().meta({ examples: ['https://nc.gov'] }),
  })
  .meta({ ref: 'Jurisdiction' })

export type Jurisdiction = z.infer<typeof JurisdictionSchema>

export const JurisdictionIncludeSchema = z
  .enum(['organizations', 'legislative_sessions', 'latest_runs'])
  .meta({ description: 'An enumeration.' })
  .meta({ ref: 'JurisdictionInclude' })

export type JurisdictionInclude = z.infer<typeof JurisdictionIncludeSchema>

export const JurisdictionListSchema = z
  .object({ pagination: PaginationMetaSchema, results: z.array(JurisdictionSchema) })
  .meta({ ref: 'JurisdictionList' })

export type JurisdictionList = z.infer<typeof JurisdictionListSchema>

export const OfficeSchema = z
  .object({
    address: z
      .string()
      .meta({ examples: ['212 Maple Lane; Raleigh NC; 27526'] })
      .exactOptional(),
    classification: z
      .string()
      .meta({ examples: ['capitol'] })
      .exactOptional(),
    fax: z
      .string()
      .meta({ examples: ['919-555-1234'] })
      .exactOptional(),
    name: z.string().meta({ examples: ['District Office'] }),
    voice: z
      .string()
      .meta({ examples: ['919-555-0064'] })
      .exactOptional(),
  })
  .meta({ ref: 'Office' })

export type Office = z.infer<typeof OfficeSchema>

export const PersonSchema = z
  .object({
    birth_date: z.string().meta({ examples: ['1960-05-04'] }),
    created_at: z.iso.datetime({ offset: true }),
    current_role: CurrentRoleSchema.exactOptional(),
    death_date: z.string().meta({ examples: ['2019-04-10'] }),
    email: z.string().meta({ examples: ['aperson@example.com'] }),
    extras: z.object({}).meta({ examples: [{ profession: 'Doctor' }] }),
    family_name: z.string().meta({ examples: ['Augusta'] }),
    gender: z.string().meta({ examples: ['female'] }),
    given_name: z.string().meta({ examples: ['Angela'] }),
    id: z.string().meta({ examples: ['ocd-person/adb58f21-f2fd-4830-85b6-f490b0867d14'] }),
    image: z.string().meta({ examples: ['https://example.com/ncimg/3.png'] }),
    jurisdiction: CompactJurisdictionSchema,
    links: z.array(LinkSchema).exactOptional(),
    name: z.string().meta({ examples: ['Angela Augusta'] }),
    offices: z.array(OfficeSchema).exactOptional(),
    openstates_url: z
      .string()
      .meta({
        examples: ['https://openstates.org/person/amos-l-quick-iii-28NRPPfJA6FGVl9RrjpKjl/'],
      }),
    other_identifiers: z.array(AltIdentifierSchema).exactOptional(),
    other_names: z.array(AltNameSchema).exactOptional(),
    party: z.string().meta({ examples: ['Democratic'] }),
    sources: z.array(LinkSchema).exactOptional(),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .meta({ ref: 'Person' })

export type Person = z.infer<typeof PersonSchema>

export const PersonIncludeSchema = z
  .enum(['other_names', 'other_identifiers', 'links', 'sources', 'offices'])
  .meta({ description: 'An enumeration.' })
  .meta({ ref: 'PersonInclude' })

export type PersonInclude = z.infer<typeof PersonIncludeSchema>

export const PersonListSchema = z
  .object({ pagination: PaginationMetaSchema, results: z.array(PersonSchema) })
  .meta({ ref: 'PersonList' })

export type PersonList = z.infer<typeof PersonListSchema>
