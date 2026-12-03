import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const spacesHandler = new Hono()
  .get(
    '/spaces',
    sValidator(
      'query',
      type({
        'timestamp?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'numberOfResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 255'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/create',
    sValidator(
      'form',
      type({
        accessModeType: type("'INTERNAL_ONLY' | 'INTERNAL_EXTERNAL'").describe('Access mode'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('description of the space'),
        'largePictureBase64?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 256000 || ctx.mustBe('at most 256000 characters'),
          )
          .describe('large picture'),
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('name of the space'),
        role: type("'MODERATOR' | 'AUTHOR' | 'PARTICIPANT' | 'READER'").describe('role'),
        'smallPictureBase64?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 256000 || ctx.mustBe('at most 256000 characters'),
          )
          .describe('small picture'),
        status: type("'ENABLED' | 'DISABLED'").describe('status'),
        'tags?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
              ),
            ).array(),
          )
          .describe('tags of the space'),
        type: type("'OPEN' | 'CLOSED' | 'SECRET'").describe('type'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/directory',
    sValidator(
      'query',
      type({
        sortBy: "'LAST_CONTENT' | 'NAME' | 'NUMBER_OF_USERS' | 'CREATION_DATE'",
        sortOrder: "'ASCENDING' | 'DESCENDING'",
        filter: "'NONE' | 'JOINED' | 'REQUESTED' | 'OPEN' | 'CLOSED' | 'NOT_JOINED_REQUESTED'",
        'query?': type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
        'pagePointer?': type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
        'numberOfResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 255'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/exists/:name',
    sValidator(
      'param',
      type({
        name: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/flag/:itemId',
    sValidator(
      'param',
      type({
        itemId: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/flagged',
    sValidator(
      'query',
      type({
        searchDirection: "'BEFORE' | 'AFTER'",
        timestamp: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'searchPointer?': type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
        'numberOfResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 255'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/ids',
    sValidator(
      'query',
      type({
        ids: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
            ),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/item/:itemId',
    sValidator(
      'param',
      type({
        itemId: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/like/:itemId',
    sValidator(
      'param',
      type({
        itemId: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/likes/:itemId',
    sValidator(
      'param',
      type({
        itemId: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'searchPointer?': type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
        'numberOfResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 255'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/search/add/recent',
    sValidator(
      'form',
      type({
        'endTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The end time.'),
        scope: type("'ALL' | 'SPACES' | 'TOPICBY' | 'FILES' | 'TAGS' | 'LABELS' | 'DATE'").describe(
          'The scope of the search.',
        ),
        searchTerm: type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The term to search for.'),
        'startTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The start time.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/search/cancel/:searchId',
    sValidator(
      'param',
      type({
        searchId: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/spaces/search/recent', (c) => { throw new Error('Not implemented') })
  .get(
    '/spaces/search/startBasic',
    sValidator(
      'query',
      type({
        scope: "'ALL' | 'SPACES' | 'TOPICBY' | 'FILES' | 'TAGS' | 'LABELS' | 'DATE'",
        searchTerm: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
        'startTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'prioritySpaces?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
            ),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/search/startDetailed',
    sValidator(
      'query',
      type({
        scope: "'ALL' | 'SPACES' | 'TOPICBY' | 'FILES' | 'TAGS' | 'LABELS' | 'DATE'",
        searchTerm: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
        'startTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        spaceId: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
        'searchId?': type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/topic/:topicId/updateTags',
    sValidator(
      'param',
      type({
        topicId: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        tags: type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
              ),
            ).array(),
          )
          .describe('The tags to update'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/unflag/:itemId',
    sValidator(
      'param',
      type({
        itemId: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/unlike/:itemId',
    sValidator(
      'param',
      type({
        itemId: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/:id',
    sValidator(
      'param',
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        'accessModeType?': type("'INTERNAL_ONLY' | 'INTERNAL_EXTERNAL' | 'NO_CHANGE'").describe(
          'Access mode',
        ),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('description of the space'),
        'largePictureBase64?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 256000 || ctx.mustBe('at most 256000 characters'),
          )
          .describe('large picture'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('name of the space'),
        'ownerId?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('ownerid of the space'),
        'role?': type("'MODERATOR' | 'AUTHOR' | 'PARTICIPANT' | 'READER' | 'NO_CHANGE'").describe(
          'role',
        ),
        'smallPictureBase64?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 256000 || ctx.mustBe('at most 256000 characters'),
          )
          .describe('small picture'),
        'status?': type("'ENABLED' | 'DISABLED'").describe('status'),
        'tags?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
              ),
            ).array(),
          )
          .describe('tags of the space'),
        'type?': type("'OPEN' | 'CLOSED' | 'SECRET' | 'NO_CHANGE'").describe('type'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id',
    sValidator(
      'param',
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/join',
    sValidator(
      'param',
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/labels/assign',
    sValidator(
      'param',
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        labels: type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
              ),
            ).array(),
          )
          .describe('The labels to assign to the space'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/labels/unassign',
    sValidator(
      'param',
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        labelIds: type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
              ),
            ).array(),
          )
          .describe('missing documentation'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/leave',
    sValidator(
      'param',
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/participant',
    sValidator(
      'param',
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        role: type("'DEFAULT' | 'MODERATOR' | 'AUTHOR' | 'PARTICIPANT' | 'READER'").describe(
          'The name of the role of the participant',
        ),
        userId: type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
              ),
            ).array(),
          )
          .describe('The user id of the participant'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/participant/remove',
    sValidator(
      'param',
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        userIds: type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
              ),
            ).array(),
          )
          .describe('The ids of the participants to remove '),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/participants',
    sValidator(
      'param',
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        sortBy: "'DISPLAY_NAME' | 'NAME' | 'FIRST_NAME'",
        sortOrder: "'ASCENDING' | 'DESCENDING'",
        filterType: "'NONE' | 'ACCESS_TYPE' | 'ROLE' | 'STATE'",
        'filterValue?': type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
        'query?': type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
        'searchPointer?': type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
        'numberOfResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 255'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/participants/pending',
    sValidator(
      'param',
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'searchPointer?': type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
        'numberOfResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 255'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/pinnedTopics',
    sValidator(
      'param',
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/searchParticipantsToAdd',
    sValidator(
      'param',
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        query: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/searchSpaceParticipants',
    sValidator(
      'param',
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        query: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/:id/updateTimestamp',
    sValidator(
      'param',
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        timestamp: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The new timestamp'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/:spaceId/participant',
    sValidator(
      'param',
      type({
        spaceId: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        role: type("'MODERATOR' | 'AUTHOR' | 'PARTICIPANT' | 'READER'").describe(
          'updated role of participant',
        ),
        userId: type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The id of the participant to update'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/participant/import/',
    sValidator(
      'param',
      type({
        spaceId: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/participant/request',
    sValidator(
      'param',
      type({
        spaceId: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        'reason?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('Reason why the Access has been requested'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/participant/:participantId/deny',
    sValidator(
      'param',
      type({
        spaceId: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
        participantId: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        'reason?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('Reason why the request has been denied'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/participant/:participantId/grant',
    sValidator(
      'param',
      type({
        spaceId: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
        participantId: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/topic',
    sValidator(
      'param',
      type({
        spaceId: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        'attachments?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 16000 || ctx.mustBe('at most 16000 characters'),
              ),
            ).array(),
          )
          .describe('the attached files'),
        'complex?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('complex or not'),
        'content?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 200000 || ctx.mustBe('at most 200000 characters'),
          )
          .describe('The content of this topic'),
        'contentTags?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
              ),
            ).array(),
          )
          .describe('the content tags'),
        'formMetaData?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The formMetaData'),
        'mentionedUser?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('A list of mentioned users'),
        subject: type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The subject of the topic'),
        'tags?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
              ),
            ).array(),
          )
          .describe('the tags'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/topic/:topicId',
    sValidator(
      'param',
      type({
        spaceId: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
        topicId: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'numberOfReplies?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 255'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/:spaceId/topic/:topicId',
    sValidator(
      'param',
      type({
        spaceId: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
        topicId: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        'attachments?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 16000 || ctx.mustBe('at most 16000 characters'),
              ),
            ).array(),
          )
          .describe('the attached files'),
        'complex?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('complex or not'),
        'content?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 200000 || ctx.mustBe('at most 200000 characters'),
          )
          .describe('content of the topic'),
        'contentTags?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
              ),
            ).array(),
          )
          .describe('the content tags'),
        'formMetaData?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('formMetaData to update'),
        'mentionedUsers?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
              ),
            ).array(),
          )
          .describe('the updated mentioned users'),
        'subject?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('the subject of the topic'),
        'tags?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
              ),
            ).array(),
          )
          .describe('the tags'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/topic/:topicId/reply',
    sValidator(
      'param',
      type({
        spaceId: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
        topicId: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        searchDirection: "'BEFORE' | 'AFTER'",
        'timestamp?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'numberOfResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 255'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/topic/:topicId/reply',
    sValidator(
      'param',
      type({
        spaceId: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
        topicId: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        'attachments?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 16000 || ctx.mustBe('at most 16000 characters'),
              ),
            ).array(),
          )
          .describe('the attached files'),
        'complex?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('complex or not'),
        'content?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 200000 || ctx.mustBe('at most 200000 characters'),
          )
          .describe('Content of the reply'),
        'formMetaData?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('formMetaData used in the reply'),
        'mentionedUser?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('the user mentioned in the reply'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/:spaceId/topic/:topicId/reply/:replyId',
    sValidator(
      'param',
      type({
        spaceId: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
        topicId: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
        replyId: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        'attachments?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 16000 || ctx.mustBe('at most 16000 characters'),
              ),
            ).array(),
          )
          .describe('the attached files'),
        'complex?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('complex or not'),
        'content?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 200000 || ctx.mustBe('at most 200000 characters'),
          )
          .describe('the content of the reply'),
        'formMetaData?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('formMetaData of the reply'),
        'mentionedUsers?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
              ),
            ).array(),
          )
          .describe('the mentioned users in the reply'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/topics',
    sValidator(
      'param',
      type({
        spaceId: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        searchDirection: "'BEFORE' | 'AFTER'",
        'timestamp?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'numberOfResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 255'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/:spaceId/welcomebox/:content',
    sValidator(
      'param',
      type({
        spaceId: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
        content: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        'displayWelcomeBox?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('True, false, default:false'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/:topicId/pin',
    sValidator(
      'param',
      type({
        topicId: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        position: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 255')
          .describe('The position to pin to'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/:topicId/unpin',
    sValidator(
      'param',
      type({
        topicId: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
