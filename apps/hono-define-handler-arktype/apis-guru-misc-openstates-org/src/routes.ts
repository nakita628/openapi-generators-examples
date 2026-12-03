import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AltIdentifierSchema = type({ identifier: 'string', scheme: 'string' })

export type AltIdentifier = typeof AltIdentifierSchema.infer

export const AltNameSchema = type({ name: 'string', note: 'string' })

export type AltName = typeof AltNameSchema.infer

export const BillAbstractSchema = type({ abstract: 'string', note: 'string' })

export type BillAbstract = typeof BillAbstractSchema.infer

export const OrganizationSchema = type({ classification: 'string', id: 'string', name: 'string' })

export type Organization = typeof OrganizationSchema.infer

export const BillActionSchema = type({
  classification: 'string[]',
  date: 'string',
  description: 'string',
  order: 'number.integer',
  organization: OrganizationSchema,
})

export type BillAction = typeof BillActionSchema.infer

export const BillDocumentLinkSchema = type({ media_type: 'string', url: 'string' })

export type BillDocumentLink = typeof BillDocumentLinkSchema.infer

export const BillDocumentOrVersionSchema = type({
  date: 'string',
  links: type(BillDocumentLinkSchema).array(),
  note: 'string',
})

export type BillDocumentOrVersion = typeof BillDocumentOrVersionSchema.infer

export const JurisdictionClassificationSchema = type(
  "'state' | 'municipality' | 'country'",
).describe('An enumeration.')

export type JurisdictionClassification = typeof JurisdictionClassificationSchema.infer

export const CompactJurisdictionSchema = type({
  classification: JurisdictionClassificationSchema,
  id: 'string',
  name: 'string',
})

export type CompactJurisdiction = typeof CompactJurisdictionSchema.infer

export const BillIdentifierSchema = type({ identifier: 'string' })

export type BillIdentifier = typeof BillIdentifierSchema.infer

export const BillTitleSchema = type({ note: 'string', title: 'string' })

export type BillTitle = typeof BillTitleSchema.infer

export const RelatedBillSchema = type({
  identifier: 'string',
  legislative_session: 'string',
  relation_type: 'string',
})

export type RelatedBill = typeof RelatedBillSchema.infer

export const LinkSchema = type({ note: 'string', url: 'string' })

export type Link = typeof LinkSchema.infer

export const OrgClassificationSchema = type(
  "'legislature' | 'executive' | 'lower' | 'upper' | 'government'",
).describe('An enumeration.')

export type OrgClassification = typeof OrgClassificationSchema.infer

export const CurrentRoleSchema = type({
  'district?': 'string | number.integer',
  'division_id?': 'string',
  org_classification: OrgClassificationSchema,
  title: 'string',
})

export type CurrentRole = typeof CurrentRoleSchema.infer

export const CompactPersonSchema = type({
  'current_role?': CurrentRoleSchema,
  id: 'string',
  name: 'string',
  party: 'string',
})

export type CompactPerson = typeof CompactPersonSchema.infer

export const BillSponsorshipSchema = type({
  classification: 'string',
  entity_type: 'string',
  name: 'string',
  'organization?': OrganizationSchema,
  'person?': CompactPersonSchema,
  primary: 'boolean',
})

export type BillSponsorship = typeof BillSponsorshipSchema.infer

export const VoteCountSchema = type({ option: 'string', value: 'number.integer' })

export type VoteCount = typeof VoteCountSchema.infer

export const PersonVoteSchema = type({
  option: 'string',
  'voter?': CompactPersonSchema,
  voter_name: 'string',
})

export type PersonVote = typeof PersonVoteSchema.infer

export const VoteEventSchema = type({
  counts: type(VoteCountSchema).array(),
  extras: type({}),
  id: 'string',
  identifier: 'string',
  'motion_classification?': 'string[]',
  motion_text: 'string',
  organization: OrganizationSchema,
  result: 'string',
  sources: type(LinkSchema).array(),
  start_date: 'string',
  votes: type(PersonVoteSchema).array(),
})

export type VoteEvent = typeof VoteEventSchema.infer

export const BillSchema = type({
  'abstracts?': type(BillAbstractSchema).array(),
  'actions?': type(BillActionSchema).array(),
  'classification?': 'string[]',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'documents?': type(BillDocumentOrVersionSchema).array(),
  'extras?': type({}),
  'first_action_date?': 'string',
  from_organization: OrganizationSchema,
  id: 'string',
  identifier: 'string',
  jurisdiction: CompactJurisdictionSchema,
  'latest_action_date?': 'string',
  'latest_action_description?': 'string',
  'latest_passage_date?': 'string',
  openstates_url: 'string',
  'other_identifiers?': type(BillIdentifierSchema).array(),
  'other_titles?': type(BillTitleSchema).array(),
  'related_bills?': type(RelatedBillSchema).array(),
  session: 'string',
  'sources?': type(LinkSchema).array(),
  'sponsorships?': type(BillSponsorshipSchema).array(),
  'subject?': 'string[]',
  title: 'string',
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'versions?': type(BillDocumentOrVersionSchema).array(),
  'votes?': type(VoteEventSchema).array(),
})

export type Bill = typeof BillSchema.infer

export const BillIncludeSchema = type(
  "'sponsorships' | 'abstracts' | 'other_titles' | 'other_identifiers' | 'actions' | 'sources' | 'documents' | 'versions' | 'votes' | 'related_bills'",
).describe('An enumeration.')

export type BillInclude = typeof BillIncludeSchema.infer

export const PaginationMetaSchema = type({
  max_page: 'number.integer',
  page: 'number.integer',
  per_page: 'number.integer',
  total_items: 'number.integer',
})

export type PaginationMeta = typeof PaginationMetaSchema.infer

export const BillListSchema = type({
  pagination: PaginationMetaSchema,
  results: type(BillSchema).array(),
})

export type BillList = typeof BillListSchema.infer

export const BillSortOptionSchema = type(
  "'updated_asc' | 'updated_desc' | 'first_action_asc' | 'first_action_desc' | 'latest_action_asc' | 'latest_action_desc'",
).describe('An enumeration.')

export type BillSortOption = typeof BillSortOptionSchema.infer

export const PostSchema = type({
  division_id: 'string',
  label: 'string',
  maximum_memberships: 'number.integer',
  role: 'string',
})

export type Post = typeof PostSchema.infer

export const ChamberSchema = type({
  classification: 'string',
  'districts?': type(PostSchema).array(),
  id: 'string',
  name: 'string',
})

export type Chamber = typeof ChamberSchema.infer

export const CommitteeClassificationSchema = type("'committee' | 'subcommittee'").describe(
  'An enumeration.',
)

export type CommitteeClassification = typeof CommitteeClassificationSchema.infer

export const CommitteeMembershipSchema = type({
  'person?': CompactPersonSchema,
  person_name: 'string',
  role: 'string',
})

export type CommitteeMembership = typeof CommitteeMembershipSchema.infer

export const CommitteeSchema = type({
  classification: CommitteeClassificationSchema,
  extras: type({}),
  id: 'string',
  'links?': type(LinkSchema).array(),
  'memberships?': type(CommitteeMembershipSchema).array(),
  name: 'string',
  'other_names?': type(AltNameSchema).array(),
  parent_id: 'string',
  'sources?': type(LinkSchema).array(),
})

export type Committee = typeof CommitteeSchema.infer

export const CommitteeIncludeSchema = type("'memberships' | 'links' | 'sources'").describe(
  'An enumeration.',
)

export type CommitteeInclude = typeof CommitteeIncludeSchema.infer

export const CommitteeListSchema = type({
  pagination: PaginationMetaSchema,
  results: type(CommitteeSchema).array(),
})

export type CommitteeList = typeof CommitteeListSchema.infer

export const CompactBillSchema = type({
  id: 'string',
  identifier: 'string',
  session: 'string',
  title: 'string',
})

export type CompactBill = typeof CompactBillSchema.infer

export const CompactVoteEventSchema = type({ id: 'string', motion_text: 'string' })

export type CompactVoteEvent = typeof CompactVoteEventSchema.infer

export const DataExportSchema = type({
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  data_type: 'string',
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  url: 'string',
})

export type DataExport = typeof DataExportSchema.infer

export const EventMediaSchema = type({
  classification: 'string',
  date: 'string',
  links: type(LinkSchema).array(),
  note: 'string',
  offset: 'number.integer',
})

export type EventMedia = typeof EventMediaSchema.infer

export const EventRelatedEntitySchema = type({
  'bill?': CompactBillSchema,
  entity_type: 'string',
  name: 'string',
  note: 'string',
  'organization?': OrganizationSchema,
  'person?': CompactPersonSchema,
  'vote?': CompactVoteEventSchema,
})

export type EventRelatedEntity = typeof EventRelatedEntitySchema.infer

export const EventAgendaItemSchema = type({
  classification: 'string[]',
  description: 'string',
  extras: type({}),
  media: type(EventMediaSchema).array(),
  notes: 'string[]',
  order: 'number.integer',
  related_entities: type(EventRelatedEntitySchema).array(),
  subjects: 'string[]',
})

export type EventAgendaItem = typeof EventAgendaItemSchema.infer

export const EventDocumentSchema = type({
  classification: 'string',
  date: 'string',
  links: type(LinkSchema).array(),
  note: 'string',
})

export type EventDocument = typeof EventDocumentSchema.infer

export const EventLocationSchema = type({ name: 'string', url: 'string' })

export type EventLocation = typeof EventLocationSchema.infer

export const EventParticipantSchema = type({
  entity_type: 'string',
  name: 'string',
  note: 'string',
  'organization?': OrganizationSchema,
  'person?': CompactPersonSchema,
})

export type EventParticipant = typeof EventParticipantSchema.infer

export const EventSchema = type({
  'agenda?': type(EventAgendaItemSchema).array(),
  all_day: 'boolean',
  classification: 'string',
  deleted: 'boolean',
  description: 'string',
  'documents?': type(EventDocumentSchema).array(),
  end_date: 'string',
  id: 'string',
  jurisdiction: CompactJurisdictionSchema,
  'links?': type(LinkSchema).array(),
  'location?': EventLocationSchema,
  'media?': type(EventMediaSchema).array(),
  name: 'string',
  'participants?': type(EventParticipantSchema).array(),
  'sources?': type(LinkSchema).array(),
  start_date: 'string',
  status: 'string',
  upstream_id: 'string',
})

export type Event = typeof EventSchema.infer

export const EventIncludeSchema = type(
  "'links' | 'sources' | 'media' | 'documents' | 'participants' | 'agenda'",
).describe('An enumeration.')

export type EventInclude = typeof EventIncludeSchema.infer

export const EventListSchema = type({
  pagination: PaginationMetaSchema,
  results: type(EventSchema).array(),
})

export type EventList = typeof EventListSchema.infer

export const ValidationErrorSchema = type({
  loc: type('string | number.integer').array(),
  msg: 'string',
  type: 'string',
})

export type ValidationError = typeof ValidationErrorSchema.infer

export const HTTPValidationErrorSchema = type({ 'detail?': type(ValidationErrorSchema).array() })

export type HTTPValidationError = typeof HTTPValidationErrorSchema.infer

export const RunPlanSchema = type({
  end_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  start_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  success: 'boolean',
})

export type RunPlan = typeof RunPlanSchema.infer

export const LegislativeSessionSchema = type({
  classification: 'string',
  'downloads?': type(DataExportSchema).array(),
  end_date: 'string',
  identifier: 'string',
  name: 'string',
  start_date: 'string',
})

export type LegislativeSession = typeof LegislativeSessionSchema.infer

export const JurisdictionSchema = type({
  classification: JurisdictionClassificationSchema,
  'division_id?': 'string',
  id: 'string',
  latest_bill_update: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  latest_people_update: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'latest_runs?': type(RunPlanSchema).array(),
  'legislative_sessions?': type(LegislativeSessionSchema).array(),
  name: 'string',
  'organizations?': type(ChamberSchema).array(),
  url: 'string',
})

export type Jurisdiction = typeof JurisdictionSchema.infer

export const JurisdictionIncludeSchema = type(
  "'organizations' | 'legislative_sessions' | 'latest_runs'",
).describe('An enumeration.')

export type JurisdictionInclude = typeof JurisdictionIncludeSchema.infer

export const JurisdictionListSchema = type({
  pagination: PaginationMetaSchema,
  results: type(JurisdictionSchema).array(),
})

export type JurisdictionList = typeof JurisdictionListSchema.infer

export const OfficeSchema = type({
  'address?': 'string',
  'classification?': 'string',
  'fax?': 'string',
  name: 'string',
  'voice?': 'string',
})

export type Office = typeof OfficeSchema.infer

export const PersonSchema = type({
  birth_date: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'current_role?': CurrentRoleSchema,
  death_date: 'string',
  email: 'string',
  extras: type({}),
  family_name: 'string',
  gender: 'string',
  given_name: 'string',
  id: 'string',
  image: 'string',
  jurisdiction: CompactJurisdictionSchema,
  'links?': type(LinkSchema).array(),
  name: 'string',
  'offices?': type(OfficeSchema).array(),
  openstates_url: 'string',
  'other_identifiers?': type(AltIdentifierSchema).array(),
  'other_names?': type(AltNameSchema).array(),
  party: 'string',
  'sources?': type(LinkSchema).array(),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type Person = typeof PersonSchema.infer

export const PersonIncludeSchema = type(
  "'other_names' | 'other_identifiers' | 'links' | 'sources' | 'offices'",
).describe('An enumeration.')

export type PersonInclude = typeof PersonIncludeSchema.infer

export const PersonListSchema = type({
  pagination: PaginationMetaSchema,
  results: type(PersonSchema).array(),
})

export type PersonList = typeof PersonListSchema.infer

export const getBillsHandler = defineHandler({
  query: {
    '~standard': type({
      'jurisdiction?': type('string').describe('Filter by jurisdiction name or ID.'),
      'session?': type('string').describe('Filter by session identifier.'),
      'chamber?': type('string').describe('Filter by chamber of origination.'),
      'identifier?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe('Filter to only include bills with this identifier.'),
      'classification?': type('string').describe(
        'Filter by classification, e.g. bill or resolution',
      ),
      'subject?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe('Filter by one or more subjects.'),
      'updated_since?': type('string').describe(
        'Filter to only include bills with updates since a given date.',
      ),
      'created_since?': type('string').describe(
        'Filter to only include bills created since a given date.',
      ),
      'action_since?': type('string').describe(
        'Filter to only include bills with an action since a given date.',
      ),
      'sort?': BillSortOptionSchema.describe('Desired sort order for bill results.'),
      'sponsor?': type('string').describe(
        'Filter to only include bills sponsored by a given name or person ID.',
      ),
      'sponsor_classification?': type('string').describe(
        'Filter matched sponsors to only include particular types of sponsorships.',
      ),
      'q?': type('string').describe('Filter by full text search term.'),
      'include?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(BillIncludeSchema).array(),
        )
        .describe('Additional information to include in response.'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'apikey?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
  response: { '~standard': BillListSchema['~standard'] },
})

export const getBillsOcdBillOpenstatesBillIdHandler = defineHandler({
  param: { '~standard': type({ openstates_bill_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(BillIncludeSchema).array(),
      ),
      'apikey?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
  response: { '~standard': BillSchema['~standard'] },
})

export const getBillsJurisdictionSessionBillIdHandler = defineHandler({
  param: {
    '~standard': type({ jurisdiction: 'string', session: 'string', bill_id: 'string' })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(BillIncludeSchema).array(),
      ),
      'apikey?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
  response: { '~standard': BillSchema['~standard'] },
})

export const getCommitteesHandler = defineHandler({
  query: {
    '~standard': type({
      'jurisdiction?': type('string').describe('Filter by jurisdiction name or ID.'),
      'classification?': CommitteeClassificationSchema,
      'parent?': type('string').describe('ocd-organization ID of parent committee.'),
      'chamber?': OrgClassificationSchema.describe(
        'Chamber of committee, generally upper or lower.',
      ),
      'include?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(CommitteeIncludeSchema).array(),
        )
        .describe('Additional includes for the Committee response.'),
      'apikey?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
  response: { '~standard': CommitteeListSchema['~standard'] },
})

export const getCommitteesCommitteeIdHandler = defineHandler({
  param: { '~standard': type({ committee_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(CommitteeIncludeSchema).array(),
        )
        .describe('Additional includes for the Committee response.'),
      'apikey?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
  response: { '~standard': CommitteeSchema['~standard'] },
})

export const getEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'jurisdiction?': type('string').describe('Filter by jurisdiction name or ID.'),
      'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Return events marked as deleted?'),
      'before?': type('string').describe(
        'Limit results to those starting before a given datetime.',
      ),
      'after?': type('string').describe('Limit results to those starting before a given datetime.'),
      'require_bills?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Limit results to events with associated bills.'),
      'include?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(EventIncludeSchema).array(),
        )
        .describe('Additional includes for the Event response.'),
      'apikey?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
  response: { '~standard': EventListSchema['~standard'] },
})

export const getEventsEventIdHandler = defineHandler({
  param: { '~standard': type({ event_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(EventIncludeSchema).array(),
        )
        .describe('Additional includes for the Event response.'),
      'apikey?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
  response: { '~standard': EventSchema['~standard'] },
})

export const getJurisdictionsHandler = defineHandler({
  query: {
    '~standard': type({
      'classification?': JurisdictionClassificationSchema.describe(
        'Filter returned jurisdictions by type.',
      ),
      'include?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(JurisdictionIncludeSchema).array(),
        )
        .describe('Additional information to include in response.'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'apikey?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
  response: { '~standard': JurisdictionListSchema['~standard'] },
})

export const getJurisdictionsJurisdictionIdHandler = defineHandler({
  param: { '~standard': type({ jurisdiction_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(JurisdictionIncludeSchema).array(),
        )
        .describe('Additional includes for the Jurisdiction response.'),
      'apikey?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
  response: { '~standard': JurisdictionSchema['~standard'] },
})

export const getMetricsHandler = defineHandler({
  response: { '~standard': type('unknown')['~standard'] },
})

export const getPeopleHandler = defineHandler({
  query: {
    '~standard': type({
      'jurisdiction?': type('string').describe('Filter by jurisdiction name or id.'),
      'name?': type('string').describe('Filter by name, case-insensitive match.'),
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe('Filter by id, can be specified multiple times for multiple people.'),
      'org_classification?': OrgClassificationSchema.describe('Filter by current role.'),
      'district?': type('string').describe('Filter by district name.'),
      'include?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(PersonIncludeSchema).array(),
        )
        .describe('Additional information to include in response.'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'apikey?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
  response: { '~standard': PersonListSchema['~standard'] },
})

export const getPeopleGeoHandler = defineHandler({
  query: {
    '~standard': type({
      lat: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Latitude of point.'),
      lng: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Longitude of point.'),
      'include?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(PersonIncludeSchema).array(),
        )
        .describe('Additional information to include in the response.'),
      'apikey?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
  response: { '~standard': PersonListSchema['~standard'] },
})
