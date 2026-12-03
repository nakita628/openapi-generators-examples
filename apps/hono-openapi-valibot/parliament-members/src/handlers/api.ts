import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AnsweringBodySchema,
  BiographyExperienceListItemSchema,
  ConstituencyItemSchema,
  ConstituencyMembersServiceSearchResultSchema,
  ConstituencyRepresentationListItemSchema,
  ContactInformationListItemSchema,
  DebateContributionMembersServiceSearchResultSchema,
  EarlyDayMotionMembersServiceSearchResultSchema,
  ElectionResultItemSchema,
  ElectionResultListItemSchema,
  GenericReferenceDataSchema,
  GovernmentDepartmentSchema,
  GovernmentOppositionPostItemSchema,
  LocationItemSchema,
  LordsByTypeMembersServiceSearchResultSchema,
  MemberBiographyItemSchema,
  MemberFocusListItemSchema,
  MemberHistoryItemSchema,
  MemberItemSchema,
  MemberMembersServiceSearchResultSchema,
  MembersInterestsMembersServiceSearchResultSchema,
  MembersStaffMembersServiceSearchResultSchema,
  PartyMembersServiceSearchResultSchema,
  PartySeatCountMembersServiceSearchResultSchema,
  RegisteredInterestCategoryListItemSchema,
  StaffListItemSchema,
  StringItemSchema,
  VoteMembersServiceSearchResultSchema,
  WrittenQuestionMembersServiceSearchResultSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/Location/Browse/:locationType/:locationName',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(LocationItemSchema) },
            'text/json': { schema: resolver(LocationItemSchema) },
            'text/plain': { schema: resolver(LocationItemSchema) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns a list of locations, both parent and child',
      tags: ['Location'],
    }),
    validator(
      'param',
      v.object({
        locationType: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 3] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
        ),
        locationName: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Location/Constituency/Search',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ConstituencyMembersServiceSearchResultSchema) },
            'text/json': { schema: resolver(ConstituencyMembersServiceSearchResultSchema) },
            'text/plain': { schema: resolver(ConstituencyMembersServiceSearchResultSchema) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
      },
      summary: 'Returns a list of constituencies',
      tags: ['Location'],
    }),
    validator(
      'query',
      v.object({
        searchText: v.optional(v.string()),
        skip: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        take: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Location/Constituency/:id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ConstituencyItemSchema) },
            'text/json': { schema: resolver(ConstituencyItemSchema) },
            'text/plain': { schema: resolver(ConstituencyItemSchema) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns a constituency by ID',
      tags: ['Location'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Location/Constituency/:id/ElectionResult/Latest',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ElectionResultItemSchema) },
            'text/json': { schema: resolver(ElectionResultItemSchema) },
            'text/plain': { schema: resolver(ElectionResultItemSchema) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns latest election result by constituency id',
      tags: ['Location'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Location/Constituency/:id/ElectionResult/:electionId',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ElectionResultItemSchema) },
            'text/json': { schema: resolver(ElectionResultItemSchema) },
            'text/plain': { schema: resolver(ElectionResultItemSchema) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns an election result by constituency and election id',
      tags: ['Location'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        electionId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Location/Constituency/:id/ElectionResults',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ElectionResultListItemSchema) },
            'text/json': { schema: resolver(ElectionResultListItemSchema) },
            'text/plain': { schema: resolver(ElectionResultListItemSchema) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns a list of election results by constituency ID',
      tags: ['Location'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Location/Constituency/:id/Geometry',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(StringItemSchema) },
            'text/json': { schema: resolver(StringItemSchema) },
            'text/plain': { schema: resolver(StringItemSchema) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns geometry by constituency ID',
      tags: ['Location'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Location/Constituency/:id/Representations',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ConstituencyRepresentationListItemSchema) },
            'text/json': { schema: resolver(ConstituencyRepresentationListItemSchema) },
            'text/plain': { schema: resolver(ConstituencyRepresentationListItemSchema) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns a list of representations by constituency ID',
      tags: ['Location'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Location/Constituency/:id/Synopsis',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(StringItemSchema) },
            'text/json': { schema: resolver(StringItemSchema) },
            'text/plain': { schema: resolver(StringItemSchema) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns a synopsis by constituency ID',
      tags: ['Location'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/LordsInterests/Register',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(MembersInterestsMembersServiceSearchResultSchema),
            },
            'text/json': { schema: resolver(MembersInterestsMembersServiceSearchResultSchema) },
            'text/plain': { schema: resolver(MembersInterestsMembersServiceSearchResultSchema) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
      },
      summary: 'Returns a list of registered interests',
      tags: ['LordsInterests'],
    }),
    validator(
      'query',
      v.object({
        searchTerm: v.optional(v.string()),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        includeDeleted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/LordsInterests/Staff',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(MembersStaffMembersServiceSearchResultSchema) },
            'text/json': { schema: resolver(MembersStaffMembersServiceSearchResultSchema) },
            'text/plain': { schema: resolver(MembersStaffMembersServiceSearchResultSchema) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
      },
      summary: 'Returns a list of staff',
      tags: ['LordsInterests'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          searchTerm: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Members/History',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(MemberHistoryItemSchema)) },
            'text/json': { schema: resolver(v.array(MemberHistoryItemSchema)) },
            'text/plain': { schema: resolver(v.array(MemberHistoryItemSchema)) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return members by ID with list of their historical names, parties and memberships',
      tags: ['Members'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          ids: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Members/Search',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(MemberMembersServiceSearchResultSchema) },
            'text/json': { schema: resolver(MemberMembersServiceSearchResultSchema) },
            'text/plain': { schema: resolver(MemberMembersServiceSearchResultSchema) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
      },
      summary: 'Returns a list of current members of the Commons or Lords',
      tags: ['Members'],
    }),
    validator(
      'query',
      v.object({
        Name: v.optional(v.string()),
        Location: v.optional(v.string()),
        PostTitle: v.optional(v.string()),
        PartyId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        House: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [1, 2] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(1), v.literal(2)]),
          ),
        ),
        ConstituencyId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        NameStartsWith: v.optional(v.string()),
        Gender: v.optional(v.string()),
        MembershipStartedSince: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'MembershipEnded.MembershipEndedSince': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'MembershipEnded.MembershipEndReasonIds': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
        ),
        'MembershipInDateRange.WasMemberOnOrAfter': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'MembershipInDateRange.WasMemberOnOrBefore': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'MembershipInDateRange.WasMemberOfHouse': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [1, 2] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(1), v.literal(2)]),
          ),
        ),
        IsEligible: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        IsCurrentMember: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        PolicyInterestId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        Experience: v.optional(v.string()),
        skip: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        take: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Members/SearchHistorical',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(MemberMembersServiceSearchResultSchema) },
            'text/json': { schema: resolver(MemberMembersServiceSearchResultSchema) },
            'text/plain': { schema: resolver(MemberMembersServiceSearchResultSchema) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
      },
      summary: 'Returns a list of members of the Commons or Lords',
      tags: ['Members'],
    }),
    validator(
      'query',
      v.object({
        name: v.optional(v.string()),
        dateToSearchFor: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        skip: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        take: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Members/:id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(MemberItemSchema) },
            'text/json': { schema: resolver(MemberItemSchema) },
            'text/plain': { schema: resolver(MemberItemSchema) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return member by ID',
      tags: ['Members'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          detailsForDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Members/:id/Biography',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(MemberBiographyItemSchema) },
            'text/json': { schema: resolver(MemberBiographyItemSchema) },
            'text/plain': { schema: resolver(MemberBiographyItemSchema) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return biography of member by ID',
      tags: ['Members'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Members/:id/Contact',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ContactInformationListItemSchema) },
            'text/json': { schema: resolver(ContactInformationListItemSchema) },
            'text/plain': { schema: resolver(ContactInformationListItemSchema) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return list of contact details of member by ID',
      tags: ['Members'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Members/:id/ContributionSummary',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(DebateContributionMembersServiceSearchResultSchema),
            },
            'text/json': { schema: resolver(DebateContributionMembersServiceSearchResultSchema) },
            'text/plain': { schema: resolver(DebateContributionMembersServiceSearchResultSchema) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return contribution summary of member by ID',
      tags: ['Members'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Members/:id/Edms',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(EarlyDayMotionMembersServiceSearchResultSchema),
            },
            'text/json': { schema: resolver(EarlyDayMotionMembersServiceSearchResultSchema) },
            'text/plain': { schema: resolver(EarlyDayMotionMembersServiceSearchResultSchema) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return list of early day motions of member by ID',
      tags: ['Members'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Members/:id/Experience',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BiographyExperienceListItemSchema) },
            'text/json': { schema: resolver(BiographyExperienceListItemSchema) },
            'text/plain': { schema: resolver(BiographyExperienceListItemSchema) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return experience of member by ID',
      tags: ['Members'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Members/:id/Focus',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(MemberFocusListItemSchema) },
            'text/json': { schema: resolver(MemberFocusListItemSchema) },
            'text/plain': { schema: resolver(MemberFocusListItemSchema) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return list of areas of focus of member by ID',
      tags: ['Members'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Members/:id/LatestElectionResult',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ElectionResultItemSchema) },
            'text/json': { schema: resolver(ElectionResultItemSchema) },
            'text/plain': { schema: resolver(ElectionResultItemSchema) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return latest election result of member by ID',
      tags: ['Members'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Members/:id/Portrait',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return portrait of member by ID',
      tags: ['Members'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        cropType: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [0, 1, 2, 3] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
          ),
        ),
        webVersion: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Members/:id/PortraitUrl',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(StringItemSchema) },
            'text/json': { schema: resolver(StringItemSchema) },
            'text/plain': { schema: resolver(StringItemSchema) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return portrait url of member by ID',
      tags: ['Members'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Members/:id/RegisteredInterests',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(RegisteredInterestCategoryListItemSchema) },
            'text/json': { schema: resolver(RegisteredInterestCategoryListItemSchema) },
            'text/plain': { schema: resolver(RegisteredInterestCategoryListItemSchema) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return list of registered interests of member by ID',
      tags: ['Members'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          house: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [1, 2] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(1), v.literal(2)]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Members/:id/Staff',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(StaffListItemSchema) },
            'text/json': { schema: resolver(StaffListItemSchema) },
            'text/plain': { schema: resolver(StaffListItemSchema) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return list of staff of member by ID',
      tags: ['Members'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Members/:id/Synopsis',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(StringItemSchema) },
            'text/json': { schema: resolver(StringItemSchema) },
            'text/plain': { schema: resolver(StringItemSchema) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return synopsis of member by ID',
      tags: ['Members'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Members/:id/Thumbnail',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return thumbnail of member by ID',
      tags: ['Members'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Members/:id/ThumbnailUrl',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(StringItemSchema) },
            'text/json': { schema: resolver(StringItemSchema) },
            'text/plain': { schema: resolver(StringItemSchema) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return thumbnail url of member by ID',
      tags: ['Members'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Members/:id/Voting',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(VoteMembersServiceSearchResultSchema) },
            'text/json': { schema: resolver(VoteMembersServiceSearchResultSchema) },
            'text/plain': { schema: resolver(VoteMembersServiceSearchResultSchema) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return list of votes by member by ID',
      tags: ['Members'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        house: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2)]),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Members/:id/WrittenQuestions',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(WrittenQuestionMembersServiceSearchResultSchema),
            },
            'text/json': { schema: resolver(WrittenQuestionMembersServiceSearchResultSchema) },
            'text/plain': { schema: resolver(WrittenQuestionMembersServiceSearchResultSchema) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return list of written questions by member by ID',
      tags: ['Members'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Parties/GetActive/:house',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PartyMembersServiceSearchResultSchema) },
            'text/json': { schema: resolver(PartyMembersServiceSearchResultSchema) },
            'text/plain': { schema: resolver(PartyMembersServiceSearchResultSchema) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
      },
      summary: 'Returns a list of current parties with at least one active member.',
      tags: ['Parties'],
    }),
    validator(
      'param',
      v.object({
        house: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2)]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Parties/LordsByType/:forDate',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(LordsByTypeMembersServiceSearchResultSchema) },
            'text/json': { schema: resolver(LordsByTypeMembersServiceSearchResultSchema) },
            'text/plain': { schema: resolver(LordsByTypeMembersServiceSearchResultSchema) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
      },
      summary: 'Returns the composition of the House of Lords by peerage type.',
      tags: ['Parties'],
    }),
    validator(
      'param',
      v.object({
        forDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Parties/StateOfTheParties/:house/:forDate',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(PartySeatCountMembersServiceSearchResultSchema),
            },
            'text/json': { schema: resolver(PartySeatCountMembersServiceSearchResultSchema) },
            'text/plain': { schema: resolver(PartySeatCountMembersServiceSearchResultSchema) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
      },
      summary: 'Returns current state of parties',
      tags: ['Parties'],
    }),
    validator(
      'param',
      v.object({
        house: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2)]),
        ),
        forDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts/Departments/:type',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(GovernmentDepartmentSchema)) },
            'text/json': { schema: resolver(v.array(GovernmentDepartmentSchema)) },
            'text/plain': { schema: resolver(v.array(GovernmentDepartmentSchema)) },
          },
          description: 'Success',
        },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns a list of departments.',
      tags: ['Posts'],
    }),
    validator(
      'param',
      v.object({
        type: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1), v.literal(2)]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts/GovernmentPosts',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(GovernmentOppositionPostItemSchema)) },
            'text/json': { schema: resolver(v.array(GovernmentOppositionPostItemSchema)) },
            'text/plain': { schema: resolver(v.array(GovernmentOppositionPostItemSchema)) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns a list of government posts.',
      tags: ['Posts'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          departmentId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts/OppositionPosts',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(GovernmentOppositionPostItemSchema)) },
            'text/json': { schema: resolver(v.array(GovernmentOppositionPostItemSchema)) },
            'text/plain': { schema: resolver(v.array(GovernmentOppositionPostItemSchema)) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns a list of opposition posts.',
      tags: ['Posts'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          departmentId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts/SpeakerAndDeputies/:forDate',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(MemberItemSchema)) },
            'text/json': { schema: resolver(v.array(MemberItemSchema)) },
            'text/plain': { schema: resolver(v.array(MemberItemSchema)) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns a list containing the speaker and deputy speakers.',
      tags: ['Posts'],
    }),
    validator(
      'param',
      v.object({
        forDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts/Spokespersons',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(GovernmentOppositionPostItemSchema)) },
            'text/json': { schema: resolver(v.array(GovernmentOppositionPostItemSchema)) },
            'text/plain': { schema: resolver(v.array(GovernmentOppositionPostItemSchema)) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns a list of spokespersons.',
      tags: ['Posts'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          partyId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reference/AnsweringBodies',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(AnsweringBodySchema)) },
            'text/json': { schema: resolver(v.array(AnsweringBodySchema)) },
            'text/plain': { schema: resolver(v.array(AnsweringBodySchema)) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
      },
      summary: 'Returns a list of answering bodies.',
      tags: ['Reference'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          nameContains: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reference/Departments',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(GovernmentDepartmentSchema)) },
            'text/json': { schema: resolver(v.array(GovernmentDepartmentSchema)) },
            'text/plain': { schema: resolver(v.array(GovernmentDepartmentSchema)) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
      },
      summary: 'Returns a list of departments.',
      tags: ['Reference'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          nameContains: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reference/Departments/:id/Logo',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns department logo.',
      tags: ['Reference'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reference/PolicyInterests',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(GenericReferenceDataSchema)) },
            'text/json': { schema: resolver(v.array(GenericReferenceDataSchema)) },
            'text/plain': { schema: resolver(v.array(GenericReferenceDataSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Returns a list of policy interest.',
      tags: ['Reference'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
