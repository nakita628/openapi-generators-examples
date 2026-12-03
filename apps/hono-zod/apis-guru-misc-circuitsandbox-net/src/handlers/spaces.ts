import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const spacesHandler = new Hono()
  .get(
    '/spaces',
    sValidator(
      'query',
      z.object({
        timestamp: z.iso.datetime({ offset: true }).exactOptional(),
        numberOfResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(255),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/create',
    sValidator(
      'form',
      z.object({
        accessModeType: z
          .enum(['INTERNAL_ONLY', 'INTERNAL_EXTERNAL'])
          .default('INTERNAL_ONLY')
          .meta({ description: 'Access mode' }),
        description: z
          .string()
          .max(2048)
          .meta({ description: 'description of the space' })
          .exactOptional(),
        largePictureBase64: z
          .string()
          .max(256000)
          .meta({ description: 'large picture' })
          .exactOptional(),
        name: z.string().max(2048).meta({ description: 'name of the space' }),
        role: z
          .enum(['MODERATOR', 'AUTHOR', 'PARTICIPANT', 'READER'])
          .default('AUTHOR')
          .meta({ description: 'role' }),
        smallPictureBase64: z
          .string()
          .max(256000)
          .meta({ description: 'small picture' })
          .exactOptional(),
        status: z.enum(['ENABLED', 'DISABLED']).default('ENABLED').meta({ description: 'status' }),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(2048)),
          )
          .meta({ description: 'tags of the space' })
          .exactOptional(),
        type: z.enum(['OPEN', 'CLOSED', 'SECRET']).default('SECRET').meta({ description: 'type' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/directory',
    sValidator(
      'query',
      z.object({
        sortBy: z
          .enum(['LAST_CONTENT', 'NAME', 'NUMBER_OF_USERS', 'CREATION_DATE'])
          .default('LAST_CONTENT'),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).default('ASCENDING'),
        filter: z
          .enum(['NONE', 'JOINED', 'REQUESTED', 'OPEN', 'CLOSED', 'NOT_JOINED_REQUESTED'])
          .default('NONE'),
        query: z.string().max(2048).exactOptional(),
        pagePointer: z.string().max(2048).exactOptional(),
        numberOfResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(255),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/exists/:name',
    sValidator('param', z.object({ name: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/flag/:itemId',
    sValidator('param', z.object({ itemId: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/flagged',
    sValidator(
      'query',
      z.object({
        searchDirection: z.enum(['BEFORE', 'AFTER']).default('BEFORE'),
        timestamp: z.iso.datetime({ offset: true }),
        searchPointer: z.string().max(2048).exactOptional(),
        numberOfResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(255),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/ids',
    sValidator(
      'query',
      z.object({
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().max(2048)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/item/:itemId',
    sValidator('param', z.object({ itemId: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/like/:itemId',
    sValidator('param', z.object({ itemId: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/likes/:itemId',
    sValidator('param', z.object({ itemId: z.string().max(2048) })),
    sValidator(
      'query',
      z.object({
        searchPointer: z.string().max(2048).exactOptional(),
        numberOfResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(255),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/search/add/recent',
    sValidator(
      'form',
      z.object({
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The end time.' })
          .exactOptional(),
        scope: z
          .enum(['ALL', 'SPACES', 'TOPICBY', 'FILES', 'TAGS', 'LABELS', 'DATE'])
          .meta({ description: 'The scope of the search.' }),
        searchTerm: z.string().max(2048).meta({ description: 'The term to search for.' }),
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The start time.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/search/cancel/:searchId',
    sValidator('param', z.object({ searchId: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/spaces/search/recent', (c) => { throw new Error('Not implemented') })
  .get(
    '/spaces/search/startBasic',
    sValidator(
      'query',
      z.object({
        scope: z.enum(['ALL', 'SPACES', 'TOPICBY', 'FILES', 'TAGS', 'LABELS', 'DATE']),
        searchTerm: z.string().max(2048),
        startTime: z.iso.datetime({ offset: true }).exactOptional(),
        endTime: z.iso.datetime({ offset: true }).exactOptional(),
        prioritySpaces: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(2048)),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/search/startDetailed',
    sValidator(
      'query',
      z.object({
        scope: z.enum(['ALL', 'SPACES', 'TOPICBY', 'FILES', 'TAGS', 'LABELS', 'DATE']),
        searchTerm: z.string().max(2048),
        startTime: z.iso.datetime({ offset: true }).exactOptional(),
        endTime: z.iso.datetime({ offset: true }).exactOptional(),
        spaceId: z.string().max(2048),
        searchId: z.string().max(2048).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/topic/:topicId/updateTags',
    sValidator('param', z.object({ topicId: z.string().max(2048) })),
    sValidator(
      'form',
      z.object({
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(2048)),
          )
          .meta({ description: 'The tags to update' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/unflag/:itemId',
    sValidator('param', z.object({ itemId: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/unlike/:itemId',
    sValidator('param', z.object({ itemId: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/:id',
    sValidator('param', z.object({ id: z.string().max(2048) })),
    sValidator(
      'form',
      z.object({
        accessModeType: z
          .enum(['INTERNAL_ONLY', 'INTERNAL_EXTERNAL', 'NO_CHANGE'])
          .default('NO_CHANGE')
          .meta({ description: 'Access mode' })
          .exactOptional(),
        description: z
          .string()
          .max(2048)
          .meta({ description: 'description of the space' })
          .exactOptional(),
        largePictureBase64: z
          .string()
          .max(256000)
          .meta({ description: 'large picture' })
          .exactOptional(),
        name: z.string().max(2048).meta({ description: 'name of the space' }).exactOptional(),
        ownerId: z.string().max(2048).meta({ description: 'ownerid of the space' }).exactOptional(),
        role: z
          .enum(['MODERATOR', 'AUTHOR', 'PARTICIPANT', 'READER', 'NO_CHANGE'])
          .default('NO_CHANGE')
          .meta({ description: 'role' })
          .exactOptional(),
        smallPictureBase64: z
          .string()
          .max(256000)
          .meta({ description: 'small picture' })
          .exactOptional(),
        status: z
          .enum(['ENABLED', 'DISABLED'])
          .default('ENABLED')
          .meta({ description: 'status' })
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(2048)),
          )
          .meta({ description: 'tags of the space' })
          .exactOptional(),
        type: z
          .enum(['OPEN', 'CLOSED', 'SECRET', 'NO_CHANGE'])
          .default('NO_CHANGE')
          .meta({ description: 'type' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/spaces/:id', sValidator('param', z.object({ id: z.string().max(2048) })), (c) => { throw new Error('Not implemented') })
  .post('/spaces/:id/join', sValidator('param', z.object({ id: z.string().max(2048) })), (c) => { throw new Error('Not implemented') })
  .post(
    '/spaces/:id/labels/assign',
    sValidator('param', z.object({ id: z.string().max(2048) })),
    sValidator(
      'form',
      z.object({
        labels: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(2048)),
          )
          .meta({ description: 'The labels to assign to the space' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/labels/unassign',
    sValidator('param', z.object({ id: z.string().max(2048) })),
    sValidator(
      'form',
      z.object({
        labelIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(2048)),
          )
          .meta({ description: 'missing documentation' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/spaces/:id/leave', sValidator('param', z.object({ id: z.string().max(2048) })), (c) => { throw new Error('Not implemented') })
  .post(
    '/spaces/:id/participant',
    sValidator('param', z.object({ id: z.string().max(2048) })),
    sValidator(
      'form',
      z.object({
        role: z
          .enum(['DEFAULT', 'MODERATOR', 'AUTHOR', 'PARTICIPANT', 'READER'])
          .default('DEFAULT')
          .meta({ description: 'The name of the role of the participant' }),
        userId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(2048)),
          )
          .meta({ description: 'The user id of the participant' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/participant/remove',
    sValidator('param', z.object({ id: z.string().max(2048) })),
    sValidator(
      'form',
      z.object({
        userIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(2048)),
          )
          .meta({ description: 'The ids of the participants to remove ' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/participants',
    sValidator('param', z.object({ id: z.string().max(2048) })),
    sValidator(
      'query',
      z.object({
        sortBy: z.enum(['DISPLAY_NAME', 'NAME', 'FIRST_NAME']).default('NAME'),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).default('ASCENDING'),
        filterType: z.enum(['NONE', 'ACCESS_TYPE', 'ROLE', 'STATE']),
        filterValue: z.string().max(2048).exactOptional(),
        query: z.string().max(2048).exactOptional(),
        searchPointer: z.string().max(2048).exactOptional(),
        numberOfResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(255),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/participants/pending',
    sValidator('param', z.object({ id: z.string().max(2048) })),
    sValidator(
      'query',
      z.object({
        searchPointer: z.string().max(2048).exactOptional(),
        numberOfResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(255),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/pinnedTopics',
    sValidator('param', z.object({ id: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/searchParticipantsToAdd',
    sValidator('param', z.object({ id: z.string().max(2048) })),
    sValidator('query', z.object({ query: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/searchSpaceParticipants',
    sValidator('param', z.object({ id: z.string().max(2048) })),
    sValidator('query', z.object({ query: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/:id/updateTimestamp',
    sValidator('param', z.object({ id: z.string().max(2048) })),
    sValidator(
      'form',
      z.object({
        timestamp: z.iso.datetime({ offset: true }).meta({ description: 'The new timestamp' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/:spaceId/participant',
    sValidator('param', z.object({ spaceId: z.string().max(2048) })),
    sValidator(
      'form',
      z.object({
        role: z
          .enum(['MODERATOR', 'AUTHOR', 'PARTICIPANT', 'READER'])
          .meta({ description: 'updated role of participant' }),
        userId: z.string().max(2048).meta({ description: 'The id of the participant to update' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/participant/import/',
    sValidator('param', z.object({ spaceId: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/participant/request',
    sValidator('param', z.object({ spaceId: z.string().max(2048) })),
    sValidator(
      'form',
      z.object({
        reason: z
          .string()
          .max(2048)
          .meta({ description: 'Reason why the Access has been requested' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/participant/:participantId/deny',
    sValidator(
      'param',
      z.object({ spaceId: z.string().max(2048), participantId: z.string().max(2048) }),
    ),
    sValidator(
      'form',
      z.object({
        reason: z
          .string()
          .max(2048)
          .meta({ description: 'Reason why the request has been denied' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/participant/:participantId/grant',
    sValidator(
      'param',
      z.object({ spaceId: z.string().max(2048), participantId: z.string().max(2048) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/topic',
    sValidator('param', z.object({ spaceId: z.string().max(2048) })),
    sValidator(
      'form',
      z.object({
        attachments: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(16000)),
          )
          .meta({ description: 'the attached files' })
          .exactOptional(),
        complex: z.stringbool().meta({ description: 'complex or not' }).exactOptional(),
        content: z
          .string()
          .max(200000)
          .meta({ description: 'The content of this topic' })
          .exactOptional(),
        contentTags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(2048)),
          )
          .meta({ description: 'the content tags' })
          .exactOptional(),
        formMetaData: z
          .string()
          .max(2048)
          .meta({ description: 'The formMetaData' })
          .exactOptional(),
        mentionedUser: z
          .string()
          .max(2048)
          .meta({ description: 'A list of mentioned users' })
          .exactOptional(),
        subject: z.string().max(2048).meta({ description: 'The subject of the topic' }),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(2048)),
          )
          .meta({ description: 'the tags' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/topic/:topicId',
    sValidator('param', z.object({ spaceId: z.string().max(2048), topicId: z.string().max(2048) })),
    sValidator(
      'query',
      z.object({
        numberOfReplies: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(255),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/:spaceId/topic/:topicId',
    sValidator('param', z.object({ spaceId: z.string().max(2048), topicId: z.string().max(2048) })),
    sValidator(
      'form',
      z.object({
        attachments: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(16000)),
          )
          .meta({ description: 'the attached files' })
          .exactOptional(),
        complex: z.stringbool().meta({ description: 'complex or not' }).exactOptional(),
        content: z
          .string()
          .max(200000)
          .meta({ description: 'content of the topic' })
          .exactOptional(),
        contentTags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(2048)),
          )
          .meta({ description: 'the content tags' })
          .exactOptional(),
        formMetaData: z
          .string()
          .max(2048)
          .meta({ description: 'formMetaData to update' })
          .exactOptional(),
        mentionedUsers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(2048)),
          )
          .meta({ description: 'the updated mentioned users' })
          .exactOptional(),
        subject: z
          .string()
          .max(2048)
          .meta({ description: 'the subject of the topic' })
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(2048)),
          )
          .meta({ description: 'the tags' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/topic/:topicId/reply',
    sValidator('param', z.object({ spaceId: z.string().max(2048), topicId: z.string().max(2048) })),
    sValidator(
      'query',
      z.object({
        searchDirection: z.enum(['BEFORE', 'AFTER']).default('BEFORE'),
        timestamp: z.iso.datetime({ offset: true }).exactOptional(),
        numberOfResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(255),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/topic/:topicId/reply',
    sValidator('param', z.object({ spaceId: z.string().max(2048), topicId: z.string().max(2048) })),
    sValidator(
      'form',
      z.object({
        attachments: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(16000)),
          )
          .meta({ description: 'the attached files' })
          .exactOptional(),
        complex: z.stringbool().meta({ description: 'complex or not' }).exactOptional(),
        content: z
          .string()
          .max(200000)
          .meta({ description: 'Content of the reply' })
          .exactOptional(),
        formMetaData: z
          .string()
          .max(2048)
          .meta({ description: 'formMetaData used in the reply' })
          .exactOptional(),
        mentionedUser: z
          .string()
          .max(2048)
          .meta({ description: 'the user mentioned in the reply' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/:spaceId/topic/:topicId/reply/:replyId',
    sValidator(
      'param',
      z.object({
        spaceId: z.string().max(2048),
        topicId: z.string().max(2048),
        replyId: z.string().max(2048),
      }),
    ),
    sValidator(
      'form',
      z.object({
        attachments: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(16000)),
          )
          .meta({ description: 'the attached files' })
          .exactOptional(),
        complex: z.stringbool().meta({ description: 'complex or not' }).exactOptional(),
        content: z
          .string()
          .max(200000)
          .meta({ description: 'the content of the reply' })
          .exactOptional(),
        formMetaData: z
          .string()
          .max(2048)
          .meta({ description: 'formMetaData of the reply' })
          .exactOptional(),
        mentionedUsers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(2048)),
          )
          .meta({ description: 'the mentioned users in the reply' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/topics',
    sValidator('param', z.object({ spaceId: z.string().max(2048) })),
    sValidator(
      'query',
      z.object({
        searchDirection: z.enum(['BEFORE', 'AFTER']).default('BEFORE'),
        timestamp: z.iso.datetime({ offset: true }).exactOptional(),
        numberOfResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(255),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/:spaceId/welcomebox/:content',
    sValidator('param', z.object({ spaceId: z.string().max(2048), content: z.string().max(2048) })),
    sValidator(
      'form',
      z.object({
        displayWelcomeBox: z
          .stringbool()
          .default(false)
          .meta({ description: 'True, false, default:false' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/:topicId/pin',
    sValidator('param', z.object({ topicId: z.string().max(2048) })),
    sValidator(
      'form',
      z.object({
        position: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(255),
          )
          .meta({ description: 'The position to pin to' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/:topicId/unpin',
    sValidator('param', z.object({ topicId: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
