import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const conversationsHandler = new Hono()
  .get(
    '/conversations',
    sValidator(
      'query',
      v.object({
        modTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        direction: v.optional(v.picklist(['BEFORE', 'AFTER']), 'BEFORE'),
        results: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
              v.maxValue(100),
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
    '/conversations/byIds',
    sValidator(
      'query',
      v.object({
        convIds: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.maxCodePoints(2048))),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/community',
    sValidator(
      'query',
      v.object({
        sort: v.optional(
          v.picklist(['ALPHABETICALLY', 'RECENT_ACTIVITY', 'POPULARITY']),
          'ALPHABETICALLY',
        ),
        order: v.optional(v.picklist(['ASCENDING', 'DESCENDING']), 'ASCENDING'),
        includeOwn: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        startIndex: v.pipe(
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
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        results: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
              v.maxValue(100),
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
    '/conversations/community',
    sValidator(
      'form',
      v.object({
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description('An optional description for the community conversation'),
          ),
        ),
        participants: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.maxCodePoints(2048))),
            ),
            v.description(
              'list of participants that will be part of this conversation, specified by the Circuit user ID or the unique email address. At least one participant needs to be added',
            ),
          ),
        ),
        topic: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(2048)),
          v.description(
            'An optional topic of the conversation. If not set the Circuit client will render the names of the participants as topic of the conversation (the first 4 names will be used)',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversations/community/:convId',
    sValidator('param', v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    sValidator(
      'form',
      v.partial(
        v.object({
          description: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description('An optional description for the community conversation'),
          ),
          topic: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description(
              'An optional topic of the conversation. If not set the Circuit client will render the names of the participants as topic of the conversation (the first 4 names will be used)',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/community/:convId/join',
    sValidator('param', v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/community/:convId/participants',
    sValidator('param', v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    sValidator(
      'form',
      v.object({
        participants: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.maxCodePoints(6500))),
          ),
          v.description(
            'The IDs or the unique email addresses of the Circuit users that should to be added.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/community/:convId/participants',
    sValidator('param', v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    sValidator(
      'query',
      v.object({
        participants: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.maxCodePoints(6500))),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/conversationdetails',
    sValidator(
      'query',
      v.object({
        convIds: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.maxCodePoints(2048))),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/direct',
    sValidator('query', v.object({ participant: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/direct',
    sValidator(
      'form',
      v.object({
        participant: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(2048)),
          v.description(
            'The participant that will be part of this conversation together with the creator, specified by the Circuit user ID or the unique email address',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/conversations/favorite', (c) => { throw new Error('Not implemented') })
  .post(
    '/conversations/group',
    sValidator(
      'form',
      v.object({
        participants: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.maxCodePoints(2048))),
          ),
          v.description(
            'A list of participants that will be part of this conversation, specified by the Circuit user ID or the unique email address. At least one participant needs to be added',
          ),
        ),
        topic: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description(
              'An optional topic of the conversation. If not set the Circuit client will render the names of the participants as topic of the conversation (the first 4 names will be used)',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversations/group/:convId',
    sValidator('param', v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    sValidator(
      'form',
      v.partial(
        v.object({
          topic: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description(
              'An optional topic of the conversation. If not set the Circuit client will render the names of the participants as topic of the conversation (the first 4 names will be used)',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/group/:convId/participants',
    sValidator('param', v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    sValidator(
      'form',
      v.object({
        participants: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.maxCodePoints(6500))),
          ),
          v.description(
            'The IDs or the unique email addresses of the Circuit users that should to be added.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/group/:convId/participants',
    sValidator('param', v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    sValidator(
      'query',
      v.object({
        participants: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.maxCodePoints(6500))),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/label/:labelId',
    sValidator('param', v.object({ labelId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    sValidator(
      'query',
      v.object({
        nextPagePointer: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/conversations/messages/flag', (c) => { throw new Error('Not implemented') })
  .get(
    '/conversations/messages/:itemId',
    sValidator('param', v.object({ itemId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/moderate/:convId',
    sValidator('param', v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/resolveinvitetoken',
    sValidator('query', v.object({ token: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/search',
    sValidator(
      'query',
      v.object({
        term: v.pipe(v.string(), v.maxCodePoints(2048)),
        includeItemIds: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        scope: v.optional(
          v.picklist([
            'FILES',
            'PEOPLE',
            'MEMBERS',
            'MESSAGES',
            'SENTBY',
            'ALL',
            'CONVERSATIONS',
            'LABEL',
            'FILTER',
          ]),
          'ALL',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/unmoderate/:convId',
    sValidator('param', v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:convId',
    sValidator('param', v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:convId/archive',
    sValidator('param', v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:convId/archive',
    sValidator('param', v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:convId/conversationdetails',
    sValidator('param', v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:convId/favorite',
    sValidator('param', v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:convId/favorite',
    sValidator('param', v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:convId/items',
    sValidator('param', v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    sValidator(
      'query',
      v.object({
        modTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        direction: v.optional(v.picklist(['BEFORE', 'AFTER']), 'BEFORE'),
        results: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
              v.maxValue(100),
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
    '/conversations/:convId/label',
    sValidator('param', v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    sValidator(
      'form',
      v.object({
        label: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(2048)),
          v.description('The actual label '),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:convId/label/:labelId',
    sValidator(
      'param',
      v.object({
        convId: v.pipe(v.string(), v.maxCodePoints(2048)),
        labelId: v.pipe(v.string(), v.maxCodePoints(2048)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:convId/messages',
    sValidator('param', v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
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
            v.description('A comma separated list of attachment IDs from the file API.'),
          ),
          content: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(16384)),
            v.description(
              'The actual content of the item, is mandatory unless an attachment is added',
            ),
          ),
          formMetaData: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(32768)),
            v.description('The form meta data of the new text item'),
          ),
          subject: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The subject (headline) of the new text item'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:convId/messages/flag',
    sValidator('param', v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversations/:convId/messages/:itemId',
    sValidator(
      'param',
      v.object({
        convId: v.pipe(v.string(), v.maxCodePoints(2048)),
        itemId: v.pipe(v.string(), v.maxCodePoints(2048)),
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
            v.description('A comma separated list of attachment IDs from the file API.'),
          ),
          content: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(16384)),
            v.description('The actual content of the item'),
          ),
          formMetaData: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(32768)),
            v.description('The form meta data of the new text item'),
          ),
          subject: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The subject (headline) of the new text item'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:convId/messages/:itemId',
    sValidator(
      'param',
      v.object({
        convId: v.pipe(v.string(), v.maxCodePoints(2048)),
        itemId: v.pipe(v.string(), v.maxCodePoints(2048)),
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
              v.array(v.pipe(v.string(), v.maxCodePoints(4096))),
            ),
            v.description('A comma separated list of attachment IDs from the file API.'),
          ),
          content: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(16384)),
            v.description('The actual content of the item'),
          ),
          formMetaData: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(32768)),
            v.description('The form meta data of the new text item'),
          ),
          subject: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The subject (headline) of the new text item'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:convId/messages/:itemId',
    sValidator(
      'param',
      v.object({
        convId: v.pipe(v.string(), v.maxCodePoints(2048)),
        itemId: v.pipe(v.string(), v.maxCodePoints(2048)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:convId/messages/:itemId/flag',
    sValidator(
      'param',
      v.object({
        convId: v.pipe(v.string(), v.maxCodePoints(2048)),
        itemId: v.pipe(v.string(), v.maxCodePoints(2048)),
      }),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          itemCreationTime: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description('The time when the item was created'),
          ),
          parentId: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description("The ID of the item's parent"),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:convId/messages/:itemId/flag',
    sValidator(
      'param',
      v.object({
        convId: v.pipe(v.string(), v.maxCodePoints(2048)),
        itemId: v.pipe(v.string(), v.maxCodePoints(2048)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:convId/messages/:itemId/like',
    sValidator(
      'param',
      v.object({
        convId: v.pipe(v.string(), v.maxCodePoints(2048)),
        itemId: v.pipe(v.string(), v.maxCodePoints(2048)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:convId/messages/:itemId/like',
    sValidator(
      'param',
      v.object({
        convId: v.pipe(v.string(), v.maxCodePoints(2048)),
        itemId: v.pipe(v.string(), v.maxCodePoints(2048)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:convId/moderators',
    sValidator('param', v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    sValidator(
      'form',
      v.object({
        moderators: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.maxCodePoints(6500))),
          ),
          v.description('The list of moderator ids to add '),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:convId/moderators',
    sValidator('param', v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    sValidator(
      'form',
      v.object({
        moderators: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.maxCodePoints(6500))),
          ),
          v.description('The list of moderator ids to remove'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:convId/participants',
    sValidator('param', v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 1, maximum: 25 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(1),
          v.maxValue(25),
        ),
        name: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        type: v.optional(v.picklist(['REGULAR', 'MODERATOR', 'GUEST', 'FORMER', 'BOT']), 'REGULAR'),
        searchPointer: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:convId/pins',
    sValidator('param', v.object({ convId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:convId/pins/:itemId',
    sValidator(
      'param',
      v.object({
        convId: v.pipe(v.string(), v.maxCodePoints(2048)),
        itemId: v.pipe(v.string(), v.maxCodePoints(2048)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:convId/pins/:itemId',
    sValidator(
      'param',
      v.object({
        convId: v.pipe(v.string(), v.maxCodePoints(2048)),
        itemId: v.pipe(v.string(), v.maxCodePoints(2048)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
