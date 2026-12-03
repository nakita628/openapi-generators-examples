import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const spacesHandler = new Hono()
  .get(
    '/spaces',
    sValidator(
      'query',
      v.partial(
        v.object({
          timestamp: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          numberOfResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 0, maximum: 255 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(0),
            v.maxValue(255),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/create',
    sValidator(
      'form',
      v.object({
        accessModeType: v.pipe(
          v.optional(v.picklist(['INTERNAL_ONLY', 'INTERNAL_EXTERNAL']), 'INTERNAL_ONLY'),
          v.description('Access mode'),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description('description of the space'),
          ),
        ),
        largePictureBase64: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(256000)), v.description('large picture')),
        ),
        name: v.pipe(v.pipe(v.string(), v.maxCodePoints(2048)), v.description('name of the space')),
        role: v.pipe(
          v.optional(v.picklist(['MODERATOR', 'AUTHOR', 'PARTICIPANT', 'READER']), 'AUTHOR'),
          v.description('role'),
        ),
        smallPictureBase64: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(256000)), v.description('small picture')),
        ),
        status: v.pipe(
          v.optional(v.picklist(['ENABLED', 'DISABLED']), 'ENABLED'),
          v.description('status'),
        ),
        tags: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.maxCodePoints(2048))),
            ),
            v.description('tags of the space'),
          ),
        ),
        type: v.pipe(
          v.optional(v.picklist(['OPEN', 'CLOSED', 'SECRET']), 'SECRET'),
          v.description('type'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/directory',
    sValidator(
      'query',
      v.object({
        sortBy: v.optional(
          v.picklist(['LAST_CONTENT', 'NAME', 'NUMBER_OF_USERS', 'CREATION_DATE']),
          'LAST_CONTENT',
        ),
        sortOrder: v.optional(v.picklist(['ASCENDING', 'DESCENDING']), 'ASCENDING'),
        filter: v.optional(
          v.picklist(['NONE', 'JOINED', 'REQUESTED', 'OPEN', 'CLOSED', 'NOT_JOINED_REQUESTED']),
          'NONE',
        ),
        query: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        pagePointer: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        numberOfResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 0, maximum: 255 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(0),
              v.maxValue(255),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/exists/:name',
    sValidator('param', v.object({ name: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/flag/:itemId',
    sValidator('param', v.object({ itemId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/flagged',
    sValidator(
      'query',
      v.object({
        searchDirection: v.optional(v.picklist(['BEFORE', 'AFTER']), 'BEFORE'),
        timestamp: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        searchPointer: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        numberOfResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 0, maximum: 255 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(0),
              v.maxValue(255),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/ids',
    sValidator(
      'query',
      v.object({
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.maxCodePoints(2048))),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/item/:itemId',
    sValidator('param', v.object({ itemId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/like/:itemId',
    sValidator('param', v.object({ itemId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/likes/:itemId',
    sValidator('param', v.object({ itemId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    sValidator(
      'query',
      v.object({
        searchPointer: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        numberOfResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 0, maximum: 255 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(0),
              v.maxValue(255),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/search/add/recent',
    sValidator(
      'form',
      v.object({
        endTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The end time.'),
          ),
        ),
        scope: v.pipe(
          v.picklist(['ALL', 'SPACES', 'TOPICBY', 'FILES', 'TAGS', 'LABELS', 'DATE']),
          v.description('The scope of the search.'),
        ),
        searchTerm: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(2048)),
          v.description('The term to search for.'),
        ),
        startTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The start time.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/search/cancel/:searchId',
    sValidator('param', v.object({ searchId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/spaces/search/recent', (c) => { throw new Error('Not implemented') })
  .get(
    '/spaces/search/startBasic',
    sValidator(
      'query',
      v.object({
        scope: v.picklist(['ALL', 'SPACES', 'TOPICBY', 'FILES', 'TAGS', 'LABELS', 'DATE']),
        searchTerm: v.pipe(v.string(), v.maxCodePoints(2048)),
        startTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        endTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        prioritySpaces: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.maxCodePoints(2048))),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/search/startDetailed',
    sValidator(
      'query',
      v.object({
        scope: v.picklist(['ALL', 'SPACES', 'TOPICBY', 'FILES', 'TAGS', 'LABELS', 'DATE']),
        searchTerm: v.pipe(v.string(), v.maxCodePoints(2048)),
        startTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        endTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        spaceId: v.pipe(v.string(), v.maxCodePoints(2048)),
        searchId: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/topic/:topicId/updateTags',
    sValidator('param', v.object({ topicId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    sValidator(
      'form',
      v.object({
        tags: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.maxCodePoints(2048))),
          ),
          v.description('The tags to update'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/unflag/:itemId',
    sValidator('param', v.object({ itemId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/unlike/:itemId',
    sValidator('param', v.object({ itemId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    sValidator(
      'form',
      v.object({
        accessModeType: v.pipe(
          v.optional(v.picklist(['INTERNAL_ONLY', 'INTERNAL_EXTERNAL', 'NO_CHANGE']), 'NO_CHANGE'),
          v.description('Access mode'),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description('description of the space'),
          ),
        ),
        largePictureBase64: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(256000)), v.description('large picture')),
        ),
        name: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(2048)), v.description('name of the space')),
        ),
        ownerId: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(2048)), v.description('ownerid of the space')),
        ),
        role: v.pipe(
          v.optional(
            v.picklist(['MODERATOR', 'AUTHOR', 'PARTICIPANT', 'READER', 'NO_CHANGE']),
            'NO_CHANGE',
          ),
          v.description('role'),
        ),
        smallPictureBase64: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(256000)), v.description('small picture')),
        ),
        status: v.pipe(
          v.optional(v.picklist(['ENABLED', 'DISABLED']), 'ENABLED'),
          v.description('status'),
        ),
        tags: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.maxCodePoints(2048))),
            ),
            v.description('tags of the space'),
          ),
        ),
        type: v.pipe(
          v.optional(v.picklist(['OPEN', 'CLOSED', 'SECRET', 'NO_CHANGE']), 'NO_CHANGE'),
          v.description('type'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/join',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/labels/assign',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    sValidator(
      'form',
      v.object({
        labels: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.maxCodePoints(2048))),
          ),
          v.description('The labels to assign to the space'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/labels/unassign',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    sValidator(
      'form',
      v.object({
        labelIds: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.maxCodePoints(2048))),
          ),
          v.description('missing documentation'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/leave',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/participant',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    sValidator(
      'form',
      v.object({
        role: v.pipe(
          v.optional(
            v.picklist(['DEFAULT', 'MODERATOR', 'AUTHOR', 'PARTICIPANT', 'READER']),
            'DEFAULT',
          ),
          v.description('The name of the role of the participant'),
        ),
        userId: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.maxCodePoints(2048))),
          ),
          v.description('The user id of the participant'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/participant/remove',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    sValidator(
      'form',
      v.object({
        userIds: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.maxCodePoints(2048))),
          ),
          v.description('The ids of the participants to remove '),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/participants',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    sValidator(
      'query',
      v.object({
        sortBy: v.optional(v.picklist(['DISPLAY_NAME', 'NAME', 'FIRST_NAME']), 'NAME'),
        sortOrder: v.optional(v.picklist(['ASCENDING', 'DESCENDING']), 'ASCENDING'),
        filterType: v.picklist(['NONE', 'ACCESS_TYPE', 'ROLE', 'STATE']),
        filterValue: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        query: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        searchPointer: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        numberOfResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 0, maximum: 255 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(0),
              v.maxValue(255),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/participants/pending',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    sValidator(
      'query',
      v.object({
        searchPointer: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        numberOfResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 0, maximum: 255 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(0),
              v.maxValue(255),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/pinnedTopics',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/searchParticipantsToAdd',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    sValidator('query', v.object({ query: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/searchSpaceParticipants',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    sValidator('query', v.object({ query: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/:id/updateTimestamp',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    sValidator(
      'form',
      v.object({
        timestamp: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The new timestamp'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/:spaceId/participant',
    sValidator('param', v.object({ spaceId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    sValidator(
      'form',
      v.object({
        role: v.pipe(
          v.picklist(['MODERATOR', 'AUTHOR', 'PARTICIPANT', 'READER']),
          v.description('updated role of participant'),
        ),
        userId: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(2048)),
          v.description('The id of the participant to update'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/participant/import/',
    sValidator('param', v.object({ spaceId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/participant/request',
    sValidator('param', v.object({ spaceId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    sValidator(
      'form',
      v.partial(
        v.object({
          reason: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description('Reason why the Access has been requested'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/participant/:participantId/deny',
    sValidator(
      'param',
      v.object({
        spaceId: v.pipe(v.string(), v.maxCodePoints(2048)),
        participantId: v.pipe(v.string(), v.maxCodePoints(2048)),
      }),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          reason: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description('Reason why the request has been denied'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/participant/:participantId/grant',
    sValidator(
      'param',
      v.object({
        spaceId: v.pipe(v.string(), v.maxCodePoints(2048)),
        participantId: v.pipe(v.string(), v.maxCodePoints(2048)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/topic',
    sValidator('param', v.object({ spaceId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    sValidator(
      'form',
      v.object({
        attachments: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.maxCodePoints(16000))),
            ),
            v.description('the attached files'),
          ),
        ),
        complex: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('complex or not'),
          ),
        ),
        content: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(200000)),
            v.description('The content of this topic'),
          ),
        ),
        contentTags: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.maxCodePoints(2048))),
            ),
            v.description('the content tags'),
          ),
        ),
        formMetaData: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(2048)), v.description('The formMetaData')),
        ),
        mentionedUser: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description('A list of mentioned users'),
          ),
        ),
        subject: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(2048)),
          v.description('The subject of the topic'),
        ),
        tags: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.maxCodePoints(2048))),
            ),
            v.description('the tags'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/topic/:topicId',
    sValidator(
      'param',
      v.object({
        spaceId: v.pipe(v.string(), v.maxCodePoints(2048)),
        topicId: v.pipe(v.string(), v.maxCodePoints(2048)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        numberOfReplies: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 0, maximum: 255 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(0),
              v.maxValue(255),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/:spaceId/topic/:topicId',
    sValidator(
      'param',
      v.object({
        spaceId: v.pipe(v.string(), v.maxCodePoints(2048)),
        topicId: v.pipe(v.string(), v.maxCodePoints(2048)),
      }),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          attachments: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.maxCodePoints(16000))),
            ),
            v.description('the attached files'),
          ),
          complex: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('complex or not'),
          ),
          content: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(200000)),
            v.description('content of the topic'),
          ),
          contentTags: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.maxCodePoints(2048))),
            ),
            v.description('the content tags'),
          ),
          formMetaData: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description('formMetaData to update'),
          ),
          mentionedUsers: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.maxCodePoints(2048))),
            ),
            v.description('the updated mentioned users'),
          ),
          subject: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description('the subject of the topic'),
          ),
          tags: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.maxCodePoints(2048))),
            ),
            v.description('the tags'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/topic/:topicId/reply',
    sValidator(
      'param',
      v.object({
        spaceId: v.pipe(v.string(), v.maxCodePoints(2048)),
        topicId: v.pipe(v.string(), v.maxCodePoints(2048)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        searchDirection: v.optional(v.picklist(['BEFORE', 'AFTER']), 'BEFORE'),
        timestamp: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        numberOfResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 0, maximum: 255 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(0),
              v.maxValue(255),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/topic/:topicId/reply',
    sValidator(
      'param',
      v.object({
        spaceId: v.pipe(v.string(), v.maxCodePoints(2048)),
        topicId: v.pipe(v.string(), v.maxCodePoints(2048)),
      }),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          attachments: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.maxCodePoints(16000))),
            ),
            v.description('the attached files'),
          ),
          complex: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('complex or not'),
          ),
          content: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(200000)),
            v.description('Content of the reply'),
          ),
          formMetaData: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description('formMetaData used in the reply'),
          ),
          mentionedUser: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description('the user mentioned in the reply'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/:spaceId/topic/:topicId/reply/:replyId',
    sValidator(
      'param',
      v.object({
        spaceId: v.pipe(v.string(), v.maxCodePoints(2048)),
        topicId: v.pipe(v.string(), v.maxCodePoints(2048)),
        replyId: v.pipe(v.string(), v.maxCodePoints(2048)),
      }),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          attachments: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.maxCodePoints(16000))),
            ),
            v.description('the attached files'),
          ),
          complex: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('complex or not'),
          ),
          content: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(200000)),
            v.description('the content of the reply'),
          ),
          formMetaData: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description('formMetaData of the reply'),
          ),
          mentionedUsers: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.maxCodePoints(2048))),
            ),
            v.description('the mentioned users in the reply'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/topics',
    sValidator('param', v.object({ spaceId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    sValidator(
      'query',
      v.object({
        searchDirection: v.optional(v.picklist(['BEFORE', 'AFTER']), 'BEFORE'),
        timestamp: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        numberOfResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 0, maximum: 255 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(0),
              v.maxValue(255),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/:spaceId/welcomebox/:content',
    sValidator(
      'param',
      v.object({
        spaceId: v.pipe(v.string(), v.maxCodePoints(2048)),
        content: v.pipe(v.string(), v.maxCodePoints(2048)),
      }),
    ),
    sValidator(
      'form',
      v.object({
        displayWelcomeBox: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('True, false, default:false'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/:topicId/pin',
    sValidator('param', v.object({ topicId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    sValidator(
      'form',
      v.object({
        position: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 0, maximum: 255 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(0),
            v.maxValue(255),
          ),
          v.description('The position to pin to'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/:topicId/unpin',
    sValidator('param', v.object({ topicId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    (c) => { throw new Error('Not implemented') },
  )
