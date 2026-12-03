import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        locationType: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)]),
        ),
        locationName: z.string(),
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
      z.object({
        searchText: z.string().exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        take: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        electionId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        searchTerm: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        includeDeleted: z.stringbool().default(false).exactOptional(),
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
      z.object({
        searchTerm: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Members/History',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(MemberHistoryItemSchema)) },
            'text/json': { schema: resolver(z.array(MemberHistoryItemSchema)) },
            'text/plain': { schema: resolver(z.array(MemberHistoryItemSchema)) },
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
      z.object({
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
      }),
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
      z.object({
        Name: z.string().exactOptional(),
        Location: z.string().exactOptional(),
        PostTitle: z.string().exactOptional(),
        PartyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        House: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2)]),
          )
          .exactOptional(),
        ConstituencyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        NameStartsWith: z.string().exactOptional(),
        Gender: z.string().exactOptional(),
        MembershipStartedSince: z.iso.datetime({ offset: true }).exactOptional(),
        'MembershipEnded.MembershipEndedSince': z.iso.datetime({ offset: true }).exactOptional(),
        'MembershipEnded.MembershipEndReasonIds': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
        'MembershipInDateRange.WasMemberOnOrAfter': z.iso
          .datetime({ offset: true })
          .exactOptional(),
        'MembershipInDateRange.WasMemberOnOrBefore': z.iso
          .datetime({ offset: true })
          .exactOptional(),
        'MembershipInDateRange.WasMemberOfHouse': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2)]),
          )
          .exactOptional(),
        IsEligible: z.stringbool().exactOptional(),
        IsCurrentMember: z.stringbool().exactOptional(),
        PolicyInterestId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        Experience: z.string().exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        take: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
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
      z.object({
        name: z.string().exactOptional(),
        dateToSearchFor: z.iso.datetime({ offset: true }).exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        take: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({ detailsForDate: z.iso.datetime({ offset: true }).exactOptional() }),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        cropType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)]),
          )
          .exactOptional(),
        webVersion: z.stringbool().default(true).exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        house: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2)]),
          )
          .exactOptional(),
      }),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        house: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(1), z.literal(2)]),
        ),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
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
      z.object({
        house: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(1), z.literal(2)]),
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
    validator('param', z.object({ forDate: z.iso.datetime({ offset: true }) })),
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
      z.object({
        house: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(1), z.literal(2)]),
        ),
        forDate: z.iso.datetime({ offset: true }),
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
            'application/json': { schema: resolver(z.array(GovernmentDepartmentSchema)) },
            'text/json': { schema: resolver(z.array(GovernmentDepartmentSchema)) },
            'text/plain': { schema: resolver(z.array(GovernmentDepartmentSchema)) },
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
      z.object({
        type: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1), z.literal(2)]),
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
            'application/json': { schema: resolver(z.array(GovernmentOppositionPostItemSchema)) },
            'text/json': { schema: resolver(z.array(GovernmentOppositionPostItemSchema)) },
            'text/plain': { schema: resolver(z.array(GovernmentOppositionPostItemSchema)) },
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
      z.object({
        departmentId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts/OppositionPosts',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(GovernmentOppositionPostItemSchema)) },
            'text/json': { schema: resolver(z.array(GovernmentOppositionPostItemSchema)) },
            'text/plain': { schema: resolver(z.array(GovernmentOppositionPostItemSchema)) },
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
      z.object({
        departmentId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts/SpeakerAndDeputies/:forDate',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(MemberItemSchema)) },
            'text/json': { schema: resolver(z.array(MemberItemSchema)) },
            'text/plain': { schema: resolver(z.array(MemberItemSchema)) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns a list containing the speaker and deputy speakers.',
      tags: ['Posts'],
    }),
    validator('param', z.object({ forDate: z.iso.datetime({ offset: true }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts/Spokespersons',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(GovernmentOppositionPostItemSchema)) },
            'text/json': { schema: resolver(z.array(GovernmentOppositionPostItemSchema)) },
            'text/plain': { schema: resolver(z.array(GovernmentOppositionPostItemSchema)) },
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
      z.object({
        partyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reference/AnsweringBodies',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(AnsweringBodySchema)) },
            'text/json': { schema: resolver(z.array(AnsweringBodySchema)) },
            'text/plain': { schema: resolver(z.array(AnsweringBodySchema)) },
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
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        nameContains: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reference/Departments',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(GovernmentDepartmentSchema)) },
            'text/json': { schema: resolver(z.array(GovernmentDepartmentSchema)) },
            'text/plain': { schema: resolver(z.array(GovernmentDepartmentSchema)) },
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
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        nameContains: z.string().exactOptional(),
      }),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
            'application/json': { schema: resolver(z.array(GenericReferenceDataSchema)) },
            'text/json': { schema: resolver(z.array(GenericReferenceDataSchema)) },
            'text/plain': { schema: resolver(z.array(GenericReferenceDataSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Returns a list of policy interest.',
      tags: ['Reference'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
