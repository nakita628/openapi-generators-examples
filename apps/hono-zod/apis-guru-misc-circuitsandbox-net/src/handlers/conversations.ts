import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const conversationsHandler = new Hono()
  .get(
    '/conversations',
    sValidator(
      'query',
      z.object({
        modTime: z.iso.datetime({ offset: true }).exactOptional(),
        direction: z.enum(['BEFORE', 'AFTER']).default('BEFORE').exactOptional(),
        results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/byIds',
    sValidator(
      'query',
      z.object({
        convIds: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().max(2048)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/community',
    sValidator(
      'query',
      z.object({
        sort: z
          .enum(['ALPHABETICALLY', 'RECENT_ACTIVITY', 'POPULARITY'])
          .default('ALPHABETICALLY')
          .exactOptional(),
        order: z.enum(['ASCENDING', 'DESCENDING']).default('ASCENDING').exactOptional(),
        includeOwn: z.stringbool().default(false).exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(255),
          )
          .default(0)
          .exactOptional(),
        results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/community',
    sValidator(
      'form',
      z.object({
        description: z
          .string()
          .max(2048)
          .meta({ description: 'An optional description for the community conversation' })
          .exactOptional(),
        participants: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(2048)),
          )
          .meta({
            description:
              'list of participants that will be part of this conversation, specified by the Circuit user ID or the unique email address. At least one participant needs to be added',
          })
          .exactOptional(),
        topic: z
          .string()
          .max(2048)
          .meta({
            description:
              'An optional topic of the conversation. If not set the Circuit client will render the names of the participants as topic of the conversation (the first 4 names will be used)',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversations/community/:convId',
    sValidator('param', z.object({ convId: z.string().max(2048) })),
    sValidator(
      'form',
      z.object({
        description: z
          .string()
          .max(2048)
          .meta({ description: 'An optional description for the community conversation' })
          .exactOptional(),
        topic: z
          .string()
          .max(2048)
          .meta({
            description:
              'An optional topic of the conversation. If not set the Circuit client will render the names of the participants as topic of the conversation (the first 4 names will be used)',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/community/:convId/join',
    sValidator('param', z.object({ convId: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/community/:convId/participants',
    sValidator('param', z.object({ convId: z.string().max(2048) })),
    sValidator(
      'form',
      z.object({
        participants: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(6500)),
          )
          .meta({
            description:
              'The IDs or the unique email addresses of the Circuit users that should to be added.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/community/:convId/participants',
    sValidator('param', z.object({ convId: z.string().max(2048) })),
    sValidator(
      'query',
      z.object({
        participants: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().max(6500)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/conversationdetails',
    sValidator(
      'query',
      z.object({
        convIds: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().max(2048)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/direct',
    sValidator('query', z.object({ participant: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/direct',
    sValidator(
      'form',
      z.object({
        participant: z
          .string()
          .max(2048)
          .meta({
            description:
              'The participant that will be part of this conversation together with the creator, specified by the Circuit user ID or the unique email address',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/conversations/favorite', (c) => { throw new Error('Not implemented') })
  .post(
    '/conversations/group',
    sValidator(
      'form',
      z.object({
        participants: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(2048)),
          )
          .meta({
            description:
              'A list of participants that will be part of this conversation, specified by the Circuit user ID or the unique email address. At least one participant needs to be added',
          }),
        topic: z
          .string()
          .max(2048)
          .meta({
            description:
              'An optional topic of the conversation. If not set the Circuit client will render the names of the participants as topic of the conversation (the first 4 names will be used)',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversations/group/:convId',
    sValidator('param', z.object({ convId: z.string().max(2048) })),
    sValidator(
      'form',
      z.object({
        topic: z
          .string()
          .max(2048)
          .meta({
            description:
              'An optional topic of the conversation. If not set the Circuit client will render the names of the participants as topic of the conversation (the first 4 names will be used)',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/group/:convId/participants',
    sValidator('param', z.object({ convId: z.string().max(2048) })),
    sValidator(
      'form',
      z.object({
        participants: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(6500)),
          )
          .meta({
            description:
              'The IDs or the unique email addresses of the Circuit users that should to be added.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/group/:convId/participants',
    sValidator('param', z.object({ convId: z.string().max(2048) })),
    sValidator(
      'query',
      z.object({
        participants: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().max(6500)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/label/:labelId',
    sValidator('param', z.object({ labelId: z.string().max(2048) })),
    sValidator(
      'query',
      z.object({
        nextPagePointer: z.string().max(2048).exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/conversations/messages/flag', (c) => { throw new Error('Not implemented') })
  .get(
    '/conversations/messages/:itemId',
    sValidator('param', z.object({ itemId: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/moderate/:convId',
    sValidator('param', z.object({ convId: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/resolveinvitetoken',
    sValidator('query', z.object({ token: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/search',
    sValidator(
      'query',
      z.object({
        term: z.string().max(2048),
        includeItemIds: z.stringbool().default(false).exactOptional(),
        scope: z
          .enum([
            'FILES',
            'PEOPLE',
            'MEMBERS',
            'MESSAGES',
            'SENTBY',
            'ALL',
            'CONVERSATIONS',
            'LABEL',
            'FILTER',
          ])
          .default('ALL')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/unmoderate/:convId',
    sValidator('param', z.object({ convId: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:convId',
    sValidator('param', z.object({ convId: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:convId/archive',
    sValidator('param', z.object({ convId: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:convId/archive',
    sValidator('param', z.object({ convId: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:convId/conversationdetails',
    sValidator('param', z.object({ convId: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:convId/favorite',
    sValidator('param', z.object({ convId: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:convId/favorite',
    sValidator('param', z.object({ convId: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:convId/items',
    sValidator('param', z.object({ convId: z.string().max(2048) })),
    sValidator(
      'query',
      z.object({
        modTime: z.iso.datetime({ offset: true }).exactOptional(),
        direction: z.enum(['BEFORE', 'AFTER']).default('BEFORE').exactOptional(),
        results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:convId/label',
    sValidator('param', z.object({ convId: z.string().max(2048) })),
    sValidator(
      'form',
      z.object({ label: z.string().max(2048).meta({ description: 'The actual label ' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:convId/label/:labelId',
    sValidator('param', z.object({ convId: z.string().max(2048), labelId: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:convId/messages',
    sValidator('param', z.object({ convId: z.string().max(2048) })),
    sValidator(
      'form',
      z.object({
        attachments: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(16000)),
          )
          .meta({ description: 'A comma separated list of attachment IDs from the file API.' })
          .exactOptional(),
        content: z
          .string()
          .max(16384)
          .meta({
            description:
              'The actual content of the item, is mandatory unless an attachment is added',
          })
          .exactOptional(),
        formMetaData: z
          .string()
          .max(32768)
          .meta({ description: 'The form meta data of the new text item' })
          .exactOptional(),
        subject: z
          .string()
          .max(255)
          .meta({ description: 'The subject (headline) of the new text item' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:convId/messages/flag',
    sValidator('param', z.object({ convId: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversations/:convId/messages/:itemId',
    sValidator('param', z.object({ convId: z.string().max(2048), itemId: z.string().max(2048) })),
    sValidator(
      'form',
      z.object({
        attachments: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(16000)),
          )
          .meta({ description: 'A comma separated list of attachment IDs from the file API.' })
          .exactOptional(),
        content: z
          .string()
          .max(16384)
          .meta({ description: 'The actual content of the item' })
          .exactOptional(),
        formMetaData: z
          .string()
          .max(32768)
          .meta({ description: 'The form meta data of the new text item' })
          .exactOptional(),
        subject: z
          .string()
          .max(255)
          .meta({ description: 'The subject (headline) of the new text item' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:convId/messages/:itemId',
    sValidator('param', z.object({ convId: z.string().max(2048), itemId: z.string().max(2048) })),
    sValidator(
      'form',
      z.object({
        attachments: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(4096)),
          )
          .meta({ description: 'A comma separated list of attachment IDs from the file API.' })
          .exactOptional(),
        content: z
          .string()
          .max(16384)
          .meta({ description: 'The actual content of the item' })
          .exactOptional(),
        formMetaData: z
          .string()
          .max(32768)
          .meta({ description: 'The form meta data of the new text item' })
          .exactOptional(),
        subject: z
          .string()
          .max(255)
          .meta({ description: 'The subject (headline) of the new text item' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:convId/messages/:itemId',
    sValidator('param', z.object({ convId: z.string().max(2048), itemId: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:convId/messages/:itemId/flag',
    sValidator('param', z.object({ convId: z.string().max(2048), itemId: z.string().max(2048) })),
    sValidator(
      'form',
      z.object({
        itemCreationTime: z
          .string()
          .max(2048)
          .meta({ description: 'The time when the item was created' })
          .exactOptional(),
        parentId: z
          .string()
          .max(2048)
          .meta({ description: "The ID of the item's parent" })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:convId/messages/:itemId/flag',
    sValidator('param', z.object({ convId: z.string().max(2048), itemId: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:convId/messages/:itemId/like',
    sValidator('param', z.object({ convId: z.string().max(2048), itemId: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:convId/messages/:itemId/like',
    sValidator('param', z.object({ convId: z.string().max(2048), itemId: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:convId/moderators',
    sValidator('param', z.object({ convId: z.string().max(2048) })),
    sValidator(
      'form',
      z.object({
        moderators: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(6500)),
          )
          .meta({ description: 'The list of moderator ids to add ' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:convId/moderators',
    sValidator('param', z.object({ convId: z.string().max(2048) })),
    sValidator(
      'form',
      z.object({
        moderators: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(6500)),
          )
          .meta({ description: 'The list of moderator ids to remove' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:convId/participants',
    sValidator('param', z.object({ convId: z.string().max(2048) })),
    sValidator(
      'query',
      z.object({
        pageSize: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1).max(25),
        ),
        name: z.string().max(2048).exactOptional(),
        type: z
          .enum(['REGULAR', 'MODERATOR', 'GUEST', 'FORMER', 'BOT'])
          .default('REGULAR')
          .exactOptional(),
        searchPointer: z.string().max(2048).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:convId/pins',
    sValidator('param', z.object({ convId: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:convId/pins/:itemId',
    sValidator('param', z.object({ convId: z.string().max(2048), itemId: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:convId/pins/:itemId',
    sValidator('param', z.object({ convId: z.string().max(2048), itemId: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
