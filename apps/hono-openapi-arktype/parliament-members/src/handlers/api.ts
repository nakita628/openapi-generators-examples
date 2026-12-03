import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        locationType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1 | 2 | 3'),
        locationName: 'string',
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
      type({
        'searchText?': 'string',
        'skip?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'take?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        electionId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        'searchTerm?': 'string',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        'searchTerm?': 'string',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
            'application/json': { schema: resolver(type(MemberHistoryItemSchema).array()) },
            'text/json': { schema: resolver(type(MemberHistoryItemSchema).array()) },
            'text/plain': { schema: resolver(type(MemberHistoryItemSchema).array()) },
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
      type({
        'ids?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).array(),
        ),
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
      type({
        'Name?': 'string',
        'Location?': 'string',
        'PostTitle?': 'string',
        'PartyId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'House?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2'),
        'ConstituencyId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'NameStartsWith?': 'string',
        'Gender?': 'string',
        'MembershipStartedSince?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'MembershipEnded.MembershipEndedSince?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'MembershipEnded.MembershipEndReasonIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).array(),
        ),
        'MembershipInDateRange.WasMemberOnOrAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'MembershipInDateRange.WasMemberOnOrBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'MembershipInDateRange.WasMemberOfHouse?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2'),
        'IsEligible?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'IsCurrentMember?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'PolicyInterestId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'Experience?': 'string',
        'skip?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'take?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        'name?': 'string',
        'dateToSearchFor?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'skip?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'take?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'detailsForDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'cropType?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1 | 2 | 3'),
        'webVersion?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'house?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        house: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        house: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2'),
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
      type({
        forDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
      type({
        house: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2'),
        forDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
            'application/json': { schema: resolver(type(GovernmentDepartmentSchema).array()) },
            'text/json': { schema: resolver(type(GovernmentDepartmentSchema).array()) },
            'text/plain': { schema: resolver(type(GovernmentDepartmentSchema).array()) },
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
      type({
        type: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1 | 2'),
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
            'application/json': {
              schema: resolver(type(GovernmentOppositionPostItemSchema).array()),
            },
            'text/json': { schema: resolver(type(GovernmentOppositionPostItemSchema).array()) },
            'text/plain': { schema: resolver(type(GovernmentOppositionPostItemSchema).array()) },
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
      type({
        'departmentId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
            'application/json': {
              schema: resolver(type(GovernmentOppositionPostItemSchema).array()),
            },
            'text/json': { schema: resolver(type(GovernmentOppositionPostItemSchema).array()) },
            'text/plain': { schema: resolver(type(GovernmentOppositionPostItemSchema).array()) },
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
      type({
        'departmentId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
            'application/json': { schema: resolver(type(MemberItemSchema).array()) },
            'text/json': { schema: resolver(type(MemberItemSchema).array()) },
            'text/plain': { schema: resolver(type(MemberItemSchema).array()) },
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
      type({
        forDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
            'application/json': {
              schema: resolver(type(GovernmentOppositionPostItemSchema).array()),
            },
            'text/json': { schema: resolver(type(GovernmentOppositionPostItemSchema).array()) },
            'text/plain': { schema: resolver(type(GovernmentOppositionPostItemSchema).array()) },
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
      type({
        'partyId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
            'application/json': { schema: resolver(type(AnsweringBodySchema).array()) },
            'text/json': { schema: resolver(type(AnsweringBodySchema).array()) },
            'text/plain': { schema: resolver(type(AnsweringBodySchema).array()) },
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
      type({
        'id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'nameContains?': 'string',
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
            'application/json': { schema: resolver(type(GovernmentDepartmentSchema).array()) },
            'text/json': { schema: resolver(type(GovernmentDepartmentSchema).array()) },
            'text/plain': { schema: resolver(type(GovernmentDepartmentSchema).array()) },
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
      type({
        'id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'nameContains?': 'string',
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
            'application/json': { schema: resolver(type(GenericReferenceDataSchema).array()) },
            'text/json': { schema: resolver(type(GenericReferenceDataSchema).array()) },
            'text/plain': { schema: resolver(type(GenericReferenceDataSchema).array()) },
          },
          description: 'Success',
        },
      },
      summary: 'Returns a list of policy interest.',
      tags: ['Reference'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
