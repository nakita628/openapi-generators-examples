import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const spacesHandler = new Hono()
  .get(
    '/spaces',
    tbValidator(
      'query',
      Type.Object({
        timestamp: Type.Optional(Type.String({ format: 'date-time' })),
        numberOfResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 255,
              () => 'must be <= 255',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/create',
    tbValidator(
      'form',
      Type.Object({
        accessModeType: Type.Optional(
          Type.Union([Type.Literal('INTERNAL_ONLY'), Type.Literal('INTERNAL_EXTERNAL')], {
            description: 'Access mode',
            default: 'INTERNAL_ONLY',
          }),
        ),
        description: Type.Optional(
          Type.String({ maxLength: 2048, description: 'description of the space' }),
        ),
        largePictureBase64: Type.Optional(
          Type.String({ maxLength: 256000, description: 'large picture' }),
        ),
        name: Type.String({ maxLength: 2048, description: 'name of the space' }),
        role: Type.Optional(
          Type.Union(
            [
              Type.Literal('MODERATOR'),
              Type.Literal('AUTHOR'),
              Type.Literal('PARTICIPANT'),
              Type.Literal('READER'),
            ],
            { description: 'role', default: 'AUTHOR' },
          ),
        ),
        smallPictureBase64: Type.Optional(
          Type.String({ maxLength: 256000, description: 'small picture' }),
        ),
        status: Type.Optional(
          Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')], {
            description: 'status',
            default: 'ENABLED',
          }),
        ),
        tags: Type.Optional(
          Type.Array(Type.String({ maxLength: 2048 }), { description: 'tags of the space' }),
        ),
        type: Type.Optional(
          Type.Union([Type.Literal('OPEN'), Type.Literal('CLOSED'), Type.Literal('SECRET')], {
            description: 'type',
            default: 'SECRET',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/directory',
    tbValidator(
      'query',
      Type.Object({
        sortBy: Type.Optional(
          Type.Union(
            [
              Type.Literal('LAST_CONTENT'),
              Type.Literal('NAME'),
              Type.Literal('NUMBER_OF_USERS'),
              Type.Literal('CREATION_DATE'),
            ],
            { default: 'LAST_CONTENT' },
          ),
        ),
        sortOrder: Type.Optional(
          Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')], {
            default: 'ASCENDING',
          }),
        ),
        filter: Type.Optional(
          Type.Union(
            [
              Type.Literal('NONE'),
              Type.Literal('JOINED'),
              Type.Literal('REQUESTED'),
              Type.Literal('OPEN'),
              Type.Literal('CLOSED'),
              Type.Literal('NOT_JOINED_REQUESTED'),
            ],
            { default: 'NONE' },
          ),
        ),
        query: Type.Optional(Type.String({ maxLength: 2048 })),
        pagePointer: Type.Optional(Type.String({ maxLength: 2048 })),
        numberOfResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '25',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 255,
              () => 'must be <= 255',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/exists/:name',
    tbValidator('param', Type.Object({ name: Type.String({ maxLength: 2048 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/flag/:itemId',
    tbValidator('param', Type.Object({ itemId: Type.String({ maxLength: 2048 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/flagged',
    tbValidator(
      'query',
      Type.Object({
        searchDirection: Type.Optional(
          Type.Union([Type.Literal('BEFORE'), Type.Literal('AFTER')], { default: 'BEFORE' }),
        ),
        timestamp: Type.String({ format: 'date-time' }),
        searchPointer: Type.Optional(Type.String({ maxLength: 2048 })),
        numberOfResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '25',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 255,
              () => 'must be <= 255',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/ids',
    tbValidator('query', Type.Object({ ids: Type.Array(Type.String({ maxLength: 2048 })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/item/:itemId',
    tbValidator('param', Type.Object({ itemId: Type.String({ maxLength: 2048 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/like/:itemId',
    tbValidator('param', Type.Object({ itemId: Type.String({ maxLength: 2048 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/likes/:itemId',
    tbValidator('param', Type.Object({ itemId: Type.String({ maxLength: 2048 }) })),
    tbValidator(
      'query',
      Type.Object({
        searchPointer: Type.Optional(Type.String({ maxLength: 2048 })),
        numberOfResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '25',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 255,
              () => 'must be <= 255',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/search/add/recent',
    tbValidator(
      'form',
      Type.Object({
        endTime: Type.Optional(Type.String({ format: 'date-time', description: 'The end time.' })),
        scope: Type.Union(
          [
            Type.Literal('ALL'),
            Type.Literal('SPACES'),
            Type.Literal('TOPICBY'),
            Type.Literal('FILES'),
            Type.Literal('TAGS'),
            Type.Literal('LABELS'),
            Type.Literal('DATE'),
          ],
          { description: 'The scope of the search.' },
        ),
        searchTerm: Type.String({ maxLength: 2048, description: 'The term to search for.' }),
        startTime: Type.Optional(
          Type.String({ format: 'date-time', description: 'The start time.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/search/cancel/:searchId',
    tbValidator('param', Type.Object({ searchId: Type.String({ maxLength: 2048 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/spaces/search/recent', (c) => { throw new Error('Not implemented') })
  .get(
    '/spaces/search/startBasic',
    tbValidator(
      'query',
      Type.Object({
        scope: Type.Union([
          Type.Literal('ALL'),
          Type.Literal('SPACES'),
          Type.Literal('TOPICBY'),
          Type.Literal('FILES'),
          Type.Literal('TAGS'),
          Type.Literal('LABELS'),
          Type.Literal('DATE'),
        ]),
        searchTerm: Type.String({ maxLength: 2048 }),
        startTime: Type.Optional(Type.String({ format: 'date-time' })),
        endTime: Type.Optional(Type.String({ format: 'date-time' })),
        prioritySpaces: Type.Optional(Type.Array(Type.String({ maxLength: 2048 }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/search/startDetailed',
    tbValidator(
      'query',
      Type.Object({
        scope: Type.Union([
          Type.Literal('ALL'),
          Type.Literal('SPACES'),
          Type.Literal('TOPICBY'),
          Type.Literal('FILES'),
          Type.Literal('TAGS'),
          Type.Literal('LABELS'),
          Type.Literal('DATE'),
        ]),
        searchTerm: Type.String({ maxLength: 2048 }),
        startTime: Type.Optional(Type.String({ format: 'date-time' })),
        endTime: Type.Optional(Type.String({ format: 'date-time' })),
        spaceId: Type.String({ maxLength: 2048 }),
        searchId: Type.Optional(Type.String({ maxLength: 2048 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/topic/:topicId/updateTags',
    tbValidator('param', Type.Object({ topicId: Type.String({ maxLength: 2048 }) })),
    tbValidator(
      'form',
      Type.Object({
        tags: Type.Array(Type.String({ maxLength: 2048 }), { description: 'The tags to update' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/unflag/:itemId',
    tbValidator('param', Type.Object({ itemId: Type.String({ maxLength: 2048 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/unlike/:itemId',
    tbValidator('param', Type.Object({ itemId: Type.String({ maxLength: 2048 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/:id',
    tbValidator('param', Type.Object({ id: Type.String({ maxLength: 2048 }) })),
    tbValidator(
      'form',
      Type.Object({
        accessModeType: Type.Optional(
          Type.Union(
            [
              Type.Literal('INTERNAL_ONLY'),
              Type.Literal('INTERNAL_EXTERNAL'),
              Type.Literal('NO_CHANGE'),
            ],
            { description: 'Access mode', default: 'NO_CHANGE' },
          ),
        ),
        description: Type.Optional(
          Type.String({ maxLength: 2048, description: 'description of the space' }),
        ),
        largePictureBase64: Type.Optional(
          Type.String({ maxLength: 256000, description: 'large picture' }),
        ),
        name: Type.Optional(Type.String({ maxLength: 2048, description: 'name of the space' })),
        ownerId: Type.Optional(
          Type.String({ maxLength: 2048, description: 'ownerid of the space' }),
        ),
        role: Type.Optional(
          Type.Union(
            [
              Type.Literal('MODERATOR'),
              Type.Literal('AUTHOR'),
              Type.Literal('PARTICIPANT'),
              Type.Literal('READER'),
              Type.Literal('NO_CHANGE'),
            ],
            { description: 'role', default: 'NO_CHANGE' },
          ),
        ),
        smallPictureBase64: Type.Optional(
          Type.String({ maxLength: 256000, description: 'small picture' }),
        ),
        status: Type.Optional(
          Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')], {
            description: 'status',
            default: 'ENABLED',
          }),
        ),
        tags: Type.Optional(
          Type.Array(Type.String({ maxLength: 2048 }), { description: 'tags of the space' }),
        ),
        type: Type.Optional(
          Type.Union(
            [
              Type.Literal('OPEN'),
              Type.Literal('CLOSED'),
              Type.Literal('SECRET'),
              Type.Literal('NO_CHANGE'),
            ],
            { description: 'type', default: 'NO_CHANGE' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id',
    tbValidator('param', Type.Object({ id: Type.String({ maxLength: 2048 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/join',
    tbValidator('param', Type.Object({ id: Type.String({ maxLength: 2048 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/labels/assign',
    tbValidator('param', Type.Object({ id: Type.String({ maxLength: 2048 }) })),
    tbValidator(
      'form',
      Type.Object({
        labels: Type.Array(Type.String({ maxLength: 2048 }), {
          description: 'The labels to assign to the space',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/labels/unassign',
    tbValidator('param', Type.Object({ id: Type.String({ maxLength: 2048 }) })),
    tbValidator(
      'form',
      Type.Object({
        labelIds: Type.Array(Type.String({ maxLength: 2048 }), {
          description: 'missing documentation',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/leave',
    tbValidator('param', Type.Object({ id: Type.String({ maxLength: 2048 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/participant',
    tbValidator('param', Type.Object({ id: Type.String({ maxLength: 2048 }) })),
    tbValidator(
      'form',
      Type.Object({
        role: Type.Optional(
          Type.Union(
            [
              Type.Literal('DEFAULT'),
              Type.Literal('MODERATOR'),
              Type.Literal('AUTHOR'),
              Type.Literal('PARTICIPANT'),
              Type.Literal('READER'),
            ],
            { description: 'The name of the role of the participant', default: 'DEFAULT' },
          ),
        ),
        userId: Type.Array(Type.String({ maxLength: 2048 }), {
          description: 'The user id of the participant',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/participant/remove',
    tbValidator('param', Type.Object({ id: Type.String({ maxLength: 2048 }) })),
    tbValidator(
      'form',
      Type.Object({
        userIds: Type.Array(Type.String({ maxLength: 2048 }), {
          description: 'The ids of the participants to remove ',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/participants',
    tbValidator('param', Type.Object({ id: Type.String({ maxLength: 2048 }) })),
    tbValidator(
      'query',
      Type.Object({
        sortBy: Type.Optional(
          Type.Union(
            [Type.Literal('DISPLAY_NAME'), Type.Literal('NAME'), Type.Literal('FIRST_NAME')],
            { default: 'NAME' },
          ),
        ),
        sortOrder: Type.Optional(
          Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')], {
            default: 'ASCENDING',
          }),
        ),
        filterType: Type.Union([
          Type.Literal('NONE'),
          Type.Literal('ACCESS_TYPE'),
          Type.Literal('ROLE'),
          Type.Literal('STATE'),
        ]),
        filterValue: Type.Optional(Type.String({ maxLength: 2048 })),
        query: Type.Optional(Type.String({ maxLength: 2048 })),
        searchPointer: Type.Optional(Type.String({ maxLength: 2048 })),
        numberOfResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '25',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 255,
              () => 'must be <= 255',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/participants/pending',
    tbValidator('param', Type.Object({ id: Type.String({ maxLength: 2048 }) })),
    tbValidator(
      'query',
      Type.Object({
        searchPointer: Type.Optional(Type.String({ maxLength: 2048 })),
        numberOfResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '25',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 255,
              () => 'must be <= 255',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/pinnedTopics',
    tbValidator('param', Type.Object({ id: Type.String({ maxLength: 2048 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/searchParticipantsToAdd',
    tbValidator('param', Type.Object({ id: Type.String({ maxLength: 2048 }) })),
    tbValidator('query', Type.Object({ query: Type.String({ maxLength: 2048 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/searchSpaceParticipants',
    tbValidator('param', Type.Object({ id: Type.String({ maxLength: 2048 }) })),
    tbValidator('query', Type.Object({ query: Type.String({ maxLength: 2048 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/:id/updateTimestamp',
    tbValidator('param', Type.Object({ id: Type.String({ maxLength: 2048 }) })),
    tbValidator(
      'form',
      Type.Object({
        timestamp: Type.String({ format: 'date-time', description: 'The new timestamp' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/:spaceId/participant',
    tbValidator('param', Type.Object({ spaceId: Type.String({ maxLength: 2048 }) })),
    tbValidator(
      'form',
      Type.Object({
        role: Type.Union(
          [
            Type.Literal('MODERATOR'),
            Type.Literal('AUTHOR'),
            Type.Literal('PARTICIPANT'),
            Type.Literal('READER'),
          ],
          { description: 'updated role of participant' },
        ),
        userId: Type.String({
          maxLength: 2048,
          description: 'The id of the participant to update',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/participant/import/',
    tbValidator('param', Type.Object({ spaceId: Type.String({ maxLength: 2048 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/participant/request',
    tbValidator('param', Type.Object({ spaceId: Type.String({ maxLength: 2048 }) })),
    tbValidator(
      'form',
      Type.Object({
        reason: Type.Optional(
          Type.String({ maxLength: 2048, description: 'Reason why the Access has been requested' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/participant/:participantId/deny',
    tbValidator(
      'param',
      Type.Object({
        spaceId: Type.String({ maxLength: 2048 }),
        participantId: Type.String({ maxLength: 2048 }),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        reason: Type.Optional(
          Type.String({ maxLength: 2048, description: 'Reason why the request has been denied' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/participant/:participantId/grant',
    tbValidator(
      'param',
      Type.Object({
        spaceId: Type.String({ maxLength: 2048 }),
        participantId: Type.String({ maxLength: 2048 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/topic',
    tbValidator('param', Type.Object({ spaceId: Type.String({ maxLength: 2048 }) })),
    tbValidator(
      'form',
      Type.Object({
        attachments: Type.Optional(
          Type.Array(Type.String({ maxLength: 16000 }), { description: 'the attached files' }),
        ),
        complex: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        content: Type.Optional(
          Type.String({ maxLength: 200000, description: 'The content of this topic' }),
        ),
        contentTags: Type.Optional(
          Type.Array(Type.String({ maxLength: 2048 }), { description: 'the content tags' }),
        ),
        formMetaData: Type.Optional(
          Type.String({ maxLength: 2048, description: 'The formMetaData' }),
        ),
        mentionedUser: Type.Optional(
          Type.String({ maxLength: 2048, description: 'A list of mentioned users' }),
        ),
        subject: Type.String({ maxLength: 2048, description: 'The subject of the topic' }),
        tags: Type.Optional(
          Type.Array(Type.String({ maxLength: 2048 }), { description: 'the tags' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/topic/:topicId',
    tbValidator(
      'param',
      Type.Object({
        spaceId: Type.String({ maxLength: 2048 }),
        topicId: Type.String({ maxLength: 2048 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        numberOfReplies: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '25',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 255,
              () => 'must be <= 255',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/:spaceId/topic/:topicId',
    tbValidator(
      'param',
      Type.Object({
        spaceId: Type.String({ maxLength: 2048 }),
        topicId: Type.String({ maxLength: 2048 }),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        attachments: Type.Optional(
          Type.Array(Type.String({ maxLength: 16000 }), { description: 'the attached files' }),
        ),
        complex: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        content: Type.Optional(
          Type.String({ maxLength: 200000, description: 'content of the topic' }),
        ),
        contentTags: Type.Optional(
          Type.Array(Type.String({ maxLength: 2048 }), { description: 'the content tags' }),
        ),
        formMetaData: Type.Optional(
          Type.String({ maxLength: 2048, description: 'formMetaData to update' }),
        ),
        mentionedUsers: Type.Optional(
          Type.Array(Type.String({ maxLength: 2048 }), {
            description: 'the updated mentioned users',
          }),
        ),
        subject: Type.Optional(
          Type.String({ maxLength: 2048, description: 'the subject of the topic' }),
        ),
        tags: Type.Optional(
          Type.Array(Type.String({ maxLength: 2048 }), { description: 'the tags' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/topic/:topicId/reply',
    tbValidator(
      'param',
      Type.Object({
        spaceId: Type.String({ maxLength: 2048 }),
        topicId: Type.String({ maxLength: 2048 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        searchDirection: Type.Optional(
          Type.Union([Type.Literal('BEFORE'), Type.Literal('AFTER')], { default: 'BEFORE' }),
        ),
        timestamp: Type.Optional(Type.String({ format: 'date-time' })),
        numberOfResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '25',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 255,
              () => 'must be <= 255',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/topic/:topicId/reply',
    tbValidator(
      'param',
      Type.Object({
        spaceId: Type.String({ maxLength: 2048 }),
        topicId: Type.String({ maxLength: 2048 }),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        attachments: Type.Optional(
          Type.Array(Type.String({ maxLength: 16000 }), { description: 'the attached files' }),
        ),
        complex: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        content: Type.Optional(
          Type.String({ maxLength: 200000, description: 'Content of the reply' }),
        ),
        formMetaData: Type.Optional(
          Type.String({ maxLength: 2048, description: 'formMetaData used in the reply' }),
        ),
        mentionedUser: Type.Optional(
          Type.String({ maxLength: 2048, description: 'the user mentioned in the reply' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/:spaceId/topic/:topicId/reply/:replyId',
    tbValidator(
      'param',
      Type.Object({
        spaceId: Type.String({ maxLength: 2048 }),
        topicId: Type.String({ maxLength: 2048 }),
        replyId: Type.String({ maxLength: 2048 }),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        attachments: Type.Optional(
          Type.Array(Type.String({ maxLength: 16000 }), { description: 'the attached files' }),
        ),
        complex: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        content: Type.Optional(
          Type.String({ maxLength: 200000, description: 'the content of the reply' }),
        ),
        formMetaData: Type.Optional(
          Type.String({ maxLength: 2048, description: 'formMetaData of the reply' }),
        ),
        mentionedUsers: Type.Optional(
          Type.Array(Type.String({ maxLength: 2048 }), {
            description: 'the mentioned users in the reply',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/topics',
    tbValidator('param', Type.Object({ spaceId: Type.String({ maxLength: 2048 }) })),
    tbValidator(
      'query',
      Type.Object({
        searchDirection: Type.Optional(
          Type.Union([Type.Literal('BEFORE'), Type.Literal('AFTER')], { default: 'BEFORE' }),
        ),
        timestamp: Type.Optional(Type.String({ format: 'date-time' })),
        numberOfResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '25',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 255,
              () => 'must be <= 255',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/:spaceId/welcomebox/:content',
    tbValidator(
      'param',
      Type.Object({
        spaceId: Type.String({ maxLength: 2048 }),
        content: Type.String({ maxLength: 2048 }),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        displayWelcomeBox: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/:topicId/pin',
    tbValidator('param', Type.Object({ topicId: Type.String({ maxLength: 2048 }) })),
    tbValidator(
      'form',
      Type.Object({
        position: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
            (value) => Number(value) <= 255,
            () => 'must be <= 255',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/:topicId/unpin',
    tbValidator('param', Type.Object({ topicId: Type.String({ maxLength: 2048 }) })),
    (c) => { throw new Error('Not implemented') },
  )
