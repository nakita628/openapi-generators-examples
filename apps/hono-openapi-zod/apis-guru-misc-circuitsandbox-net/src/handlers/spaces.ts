import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AddParticipantsSearchResultSchema,
  BasicSearchResultSchema,
  DirectoryResultSchema,
  FlaggedItemsResultSchema,
  GetSpacesResultSchema,
  LabelIdsSchema,
  ParticipantAddResultSchema,
  ParticipantSpaceWrapperSchema,
  ParticipantsImportDataResultSchema,
  ParticipantsLikeResultSchema,
  ParticipantsSearchResultSchema,
  ParticipantsSearchResultLargeSchema,
  SpacePinnedTopicSchema,
  SpaceReplySchema,
  SpaceSearchResultDetailedBackSchema,
  SpaceTopicSchema,
  SpaceTopicWithRepliesSchema,
  SpacesSearchTermResultSchema,
} from '../components'

export const spacesHandler = new Hono()
  .get(
    '/spaces',
    describeRoute({
      description: 'Get the spaces\nOauthScopes: READ_SPACE',
      operationId: 'getSpaces',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GetSpacesResultSchema) },
            'application/xml': { schema: resolver(GetSpacesResultSchema) },
          },
          description: 'Spaces successfully retrieved.',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_SPACE'] }],
      summary: 'Get the spaces',
      tags: ['Spaces'],
    }),
    validator(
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
    describeRoute({
      description: 'Create a space\nOauthScopes: WRITE_SPACE, MANAGE_SPACE, CREATE_SPACE_CONTENT',
      operationId: 'createSpace',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ParticipantSpaceWrapperSchema) },
            'application/xml': { schema: resolver(ParticipantSpaceWrapperSchema) },
          },
          description: 'Space successfully created.',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_SPACE', 'MANAGE_SPACE', 'CREATE_SPACE_CONTENT'] }],
      summary: 'Create a space',
      tags: ['Spaces'],
    }),
    validator(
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
    describeRoute({
      description: 'Get the directory by a search query in ordered way\nOauthScopes: READ_SPACE',
      operationId: 'getDirectory',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(DirectoryResultSchema) },
            'application/xml': { schema: resolver(DirectoryResultSchema) },
          },
          description: 'Spaces successfully retrieved.',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_SPACE'] }],
      summary: 'Get the directory',
      tags: ['Spaces'],
    }),
    validator(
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
    describeRoute({
      description:
        'Find out if a space name already exists for non-secret spaces.\nOauthScopes: READ_SPACE',
      operationId: 'existsSpaceName',
      responses: {
        '200': {
          description: 'Check performed successfully, returning true if found, false if not found.',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_SPACE'] }],
      summary: 'Space name exists',
      tags: ['Spaces'],
    }),
    validator('param', z.object({ name: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/flag/:itemId',
    describeRoute({
      description: 'flag a space item\nOauthScopes: WRITE_SPACE, UPDATE_SPACE_CONTENT',
      operationId: 'flagSpaceItem',
      responses: {
        '200': { description: 'Space item successfully flagged' },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_SPACE', 'UPDATE_SPACE_CONTENT'] }],
      summary: 'flag a space item',
      tags: ['Spaces'],
    }),
    validator('param', z.object({ itemId: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/flagged',
    describeRoute({
      description: 'Get flagged items\nOauthScopes: READ_SPACE',
      operationId: 'getFlaggedItems',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(FlaggedItemsResultSchema) },
            'application/xml': { schema: resolver(FlaggedItemsResultSchema) },
          },
          description: 'Flagged items successfully retrieved',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_SPACE'] }],
      summary: 'Get flagged items',
      tags: ['Spaces'],
    }),
    validator(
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
    describeRoute({
      description: 'Get the spaces by their ids\nOauthScopes: READ_SPACE',
      operationId: 'getSpacesByIds',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GetSpacesResultSchema) },
            'application/xml': { schema: resolver(GetSpacesResultSchema) },
          },
          description: 'Spaces successfully retrieved.',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_SPACE'] }],
      summary: 'Get the spaces by their ids',
      tags: ['Spaces'],
    }),
    validator(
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
    describeRoute({
      description: 'deletes a space item\nOauthScopes: WRITE_SPACE, DELETE_SPACE_CONTENT',
      operationId: 'deleteSpaceItem',
      responses: {
        '200': { description: 'the deletion was a success' },
        '400': { description: 'invalid itemid' },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_SPACE', 'DELETE_SPACE_CONTENT'] }],
      summary: 'deletes a space item',
      tags: ['Spaces'],
    }),
    validator('param', z.object({ itemId: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/like/:itemId',
    describeRoute({
      description: 'Like a space item\nOauthScopes: WRITE_SPACE, UPDATE_SPACE_CONTENT',
      operationId: 'likeSpaceItem',
      responses: {
        '200': { description: 'Space item successfully liked' },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_SPACE', 'UPDATE_SPACE_CONTENT'] }],
      summary: 'Like a space item',
      tags: ['Spaces'],
    }),
    validator('param', z.object({ itemId: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/likes/:itemId',
    describeRoute({
      description: 'Get the likes of an item\nOauthScopes: READ_SPACE',
      operationId: 'getLikes',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ParticipantsLikeResultSchema) },
            'application/xml': { schema: resolver(ParticipantsLikeResultSchema) },
          },
          description: 'Likes successfully retrieved',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_SPACE'] }],
      summary: 'Get the likes of an item',
      tags: ['Spaces'],
    }),
    validator('param', z.object({ itemId: z.string().max(2048) })),
    validator(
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
    describeRoute({
      description:
        'Add recent search of a client to search controller.\nOauthScopes: WRITE_SPACE, MANAGE_SPACE, ORGANIZE_SPACE',
      operationId: 'addRecentSpaceSearch',
      responses: {
        '200': { description: 'Search successfully added.' },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_SPACE', 'MANAGE_SPACE', 'ORGANIZE_SPACE'] }],
      summary: 'Add recent search ',
      tags: ['Spaces'],
    }),
    validator(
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
    describeRoute({
      description: 'Cancels a space search of a client.\nOauthScopes: WRITE_SPACE, MANAGE_SPACE',
      operationId: 'cancelSpaceSearch',
      responses: {
        '200': { description: 'Search successfully cancelled.' },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_SPACE', 'MANAGE_SPACE'] }],
      summary: 'Cancels a space search of a client.',
      tags: ['Spaces'],
    }),
    validator('param', z.object({ searchId: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/search/recent',
    describeRoute({
      description: 'Retrieve recent space searches for a user.\nOauthScopes: READ_SPACE',
      operationId: 'getRecentSearches',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.array(SpacesSearchTermResultSchema)) } },
          description: 'Recent searches successfully retrieved (or none available).',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_SPACE'] }],
      summary: 'Retrieve recent space searches',
      tags: ['Spaces'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/search/startBasic',
    describeRoute({
      description: 'starts a basic search in spaces\nOauthScopes: READ_SPACE',
      operationId: 'startBasicSpacesSearch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BasicSearchResultSchema) },
            'application/xml': { schema: resolver(BasicSearchResultSchema) },
          },
          description: 'search successfully executed',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_SPACE'] }],
      summary: 'starts a basic search in spaces',
      tags: ['Spaces'],
    }),
    validator(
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
    describeRoute({
      description: 'starts a detailed search in a space\nOauthScopes: READ_SPACE',
      operationId: 'startDetailedSpaceSearch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(SpaceSearchResultDetailedBackSchema)) },
            'application/xml': { schema: resolver(z.array(SpaceSearchResultDetailedBackSchema)) },
          },
          description: 'search successfully executed',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_SPACE'] }],
      summary: 'starts a detailed search in a space',
      tags: ['Spaces'],
    }),
    validator(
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
    describeRoute({
      description: 'Update the tags of a topic  \nOauthScopes: WRITE_SPACE, UPDATE_SPACE_CONTENT',
      operationId: 'updateTopicTags',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SpaceTopicSchema) },
            'application/xml': { schema: resolver(SpaceTopicSchema) },
          },
          description: 'tags successfully updated',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_SPACE', 'UPDATE_SPACE_CONTENT'] }],
      summary: 'Update tags',
      tags: ['Spaces'],
    }),
    validator('param', z.object({ topicId: z.string().max(2048) })),
    validator(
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
    describeRoute({
      description: 'Unflag a space item\nOauthScopes: WRITE_SPACE, UPDATE_SPACE_CONTENT',
      operationId: 'unflagSpaceItem',
      responses: {
        '200': { description: 'Space item successfully unflagged.' },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_SPACE', 'UPDATE_SPACE_CONTENT'] }],
      summary: 'Unflag a space item',
      tags: ['Spaces'],
    }),
    validator('param', z.object({ itemId: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/unlike/:itemId',
    describeRoute({
      description: 'Unlike a space item\nOauthScopes: WRITE_SPACE, UPDATE_SPACE_CONTENT',
      operationId: 'unlikeSpaceItem',
      responses: {
        '200': { description: 'Space item successfully unliked.' },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_SPACE', 'UPDATE_SPACE_CONTENT'] }],
      summary: 'Unlike a space item',
      tags: ['Spaces'],
    }),
    validator('param', z.object({ itemId: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/:id',
    describeRoute({
      description: 'Update a space\nOauthScopes: WRITE_SPACE, UPDATE_SPACE_CONTENT',
      operationId: 'updateSpace',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ParticipantSpaceWrapperSchema) },
            'application/xml': { schema: resolver(ParticipantSpaceWrapperSchema) },
          },
          description: 'Space successfully updated.',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_SPACE', 'UPDATE_SPACE_CONTENT'] }],
      summary: 'Update a space',
      tags: ['Spaces'],
    }),
    validator('param', z.object({ id: z.string().max(2048) })),
    validator(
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
  .delete(
    '/spaces/:id',
    describeRoute({
      description: 'Delete a space\nOauthScopes: WRITE_SPACE, MANAGE_SPACE, DELETE_SPACE_CONTENT',
      operationId: 'deleteSpace',
      responses: {
        '200': { description: 'Space successfully deleted.' },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_SPACE', 'MANAGE_SPACE', 'DELETE_SPACE_CONTENT'] }],
      summary: 'Delete a space',
      tags: ['Spaces'],
    }),
    validator('param', z.object({ id: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/join',
    describeRoute({
      description: 'Join a space\nOauthScopes: WRITE_SPACE',
      operationId: 'joinSpace',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ParticipantSpaceWrapperSchema) },
            'application/xml': { schema: resolver(ParticipantSpaceWrapperSchema) },
          },
          description: 'Space successfully joined',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_SPACE'] }],
      summary: 'Join a space',
      tags: ['Spaces'],
    }),
    validator('param', z.object({ id: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/labels/assign',
    describeRoute({
      description: 'Assign labels to space\nOauthScopes: WRITE_SPACE, ORGANIZE_SPACE',
      operationId: 'assignLabels',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(LabelIdsSchema)) },
            'application/xml': { schema: resolver(z.array(LabelIdsSchema)) },
          },
          description: 'Labels successfully assigned',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_SPACE', 'ORGANIZE_SPACE'] }],
      summary: 'Assign labels',
      tags: ['Spaces'],
    }),
    validator('param', z.object({ id: z.string().max(2048) })),
    validator(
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
    describeRoute({
      description: 'Unassign labels from a space\nOauthScopes: WRITE_SPACE, ORGANIZE_SPACE',
      operationId: 'unassignLabels',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(LabelIdsSchema)) },
            'application/xml': { schema: resolver(z.array(LabelIdsSchema)) },
          },
          description: 'Labels successfully unassigned',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_SPACE', 'ORGANIZE_SPACE'] }],
      summary: 'Unassign labels',
      tags: ['Spaces'],
    }),
    validator('param', z.object({ id: z.string().max(2048) })),
    validator(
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
  .post(
    '/spaces/:id/leave',
    describeRoute({
      description: 'Leave a space\nOauthScopes: WRITE_SPACE',
      operationId: 'leaveSpace',
      responses: {
        '200': { description: 'Space successfully left' },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_SPACE'] }],
      summary: 'Leave a space',
      tags: ['Spaces'],
    }),
    validator('param', z.object({ id: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/participant',
    describeRoute({
      description: 'Add a participant to a space\nOauthScopes: WRITE_SPACE, MANAGE_SPACE',
      operationId: 'addParticipantsToSpace',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(ParticipantAddResultSchema)) },
            'application/xml': { schema: resolver(z.array(ParticipantAddResultSchema)) },
          },
          description: 'Successfully added participant.',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_SPACE', 'MANAGE_SPACE'] }],
      summary: 'Add Participant to Space',
      tags: ['Spaces'],
    }),
    validator('param', z.object({ id: z.string().max(2048) })),
    validator(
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
    describeRoute({
      description:
        'removes Participants from a space\nOauthScopes: WRITE_SPACE, MANAGE_SPACE, ORGANIZE_SPACE',
      operationId: 'v2RemoveParticipantsFromSpace',
      responses: {
        '200': { description: 'participants successfully removed' },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_SPACE', 'MANAGE_SPACE', 'ORGANIZE_SPACE'] }],
      summary: 'Removes participants from a space',
      tags: ['Spaces'],
    }),
    validator('param', z.object({ id: z.string().max(2048) })),
    validator(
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
    describeRoute({
      description: 'Get the participants of a space\nOauthScopes: READ_SPACE',
      operationId: 'getSpaceParticipants',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ParticipantsSearchResultSchema) },
            'application/xml': { schema: resolver(ParticipantsSearchResultSchema) },
          },
          description: 'Participants successfully retrieved',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_SPACE'] }],
      summary: 'Get the participants of a space',
      tags: ['Spaces'],
    }),
    validator('param', z.object({ id: z.string().max(2048) })),
    validator(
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
    describeRoute({
      description:
        'Get the pending participants of a space\nOauthScopes: WRITE_SPACE, MANAGE_SPACE',
      operationId: 'getPendingParticipants',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ParticipantsSearchResultSchema) },
            'application/xml': { schema: resolver(ParticipantsSearchResultSchema) },
          },
          description: 'Pending participants successfully retrieved',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_SPACE', 'MANAGE_SPACE'] }],
      summary: 'Get the pending participants of a space',
      tags: ['Spaces'],
    }),
    validator('param', z.object({ id: z.string().max(2048) })),
    validator(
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
    describeRoute({
      description: 'Retrieve pinned topics of a space\nOauthScopes: READ_SPACE',
      operationId: 'getPinnedTopics',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(SpacePinnedTopicSchema)) },
            'application/xml': { schema: resolver(z.array(SpacePinnedTopicSchema)) },
          },
          description: 'Pinned topics successfully retrieved (or none available). ',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_SPACE'] }],
      summary: 'Retrieve pinned topics',
      tags: ['Spaces'],
    }),
    validator('param', z.object({ id: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/searchParticipantsToAdd',
    describeRoute({
      description:
        'Finds participants to add to a space \nOauthScopes: WRITE_SPACE, MANAGE_SPACE, ORGANIZE_SPACE',
      operationId: 'searchParticipantsToAdd',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(AddParticipantsSearchResultSchema)) },
            'application/xml': { schema: resolver(z.array(AddParticipantsSearchResultSchema)) },
          },
          description: 'participants successfully found',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_SPACE', 'MANAGE_SPACE', 'ORGANIZE_SPACE'] }],
      summary: 'Finds participants to add to add to a space ',
      tags: ['Spaces'],
    }),
    validator('param', z.object({ id: z.string().max(2048) })),
    validator('query', z.object({ query: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/searchSpaceParticipants',
    describeRoute({
      description: 'Get the participants of a space\nOauthScopes: READ_SPACE',
      operationId: 'searchSpaceParticipants',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(ParticipantsSearchResultLargeSchema)) },
            'application/xml': { schema: resolver(z.array(ParticipantsSearchResultLargeSchema)) },
          },
          description: 'Participants successfully retrieved',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_SPACE'] }],
      summary: 'Get the participants of a space',
      tags: ['Spaces'],
    }),
    validator('param', z.object({ id: z.string().max(2048) })),
    validator('query', z.object({ query: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/:id/updateTimestamp',
    describeRoute({
      description: 'Update read timestamp\nOauthScopes: READ_SPACE, WRITE_SPACE',
      operationId: 'updateReadTimestamp',
      responses: {
        '200': { description: 'Read timestamp successfully updated.' },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_SPACE', 'WRITE_SPACE'] }],
      summary: 'Update read timestamp',
      tags: ['Spaces'],
    }),
    validator('param', z.object({ id: z.string().max(2048) })),
    validator(
      'form',
      z.object({
        timestamp: z.iso.datetime({ offset: true }).meta({ description: 'The new timestamp' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spaces/:spaceId/participant',
    describeRoute({
      description:
        'Update participant in space\nOauthScopes: WRITE_SPACE, MANAGE_SPACE, ORGANIZE_SPACE',
      operationId: 'updateParticipantInSpace',
      responses: {
        '200': { description: 'Role successfully updated' },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_SPACE', 'MANAGE_SPACE', 'ORGANIZE_SPACE'] }],
      summary: 'Update participant',
      tags: ['Spaces'],
    }),
    validator('param', z.object({ spaceId: z.string().max(2048) })),
    validator(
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
    describeRoute({
      description: 'missing documentation\nOauthScopes: READ_SPACE',
      operationId: 'getParticipantsImportData',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ParticipantsImportDataResultSchema) },
            'application/xml': { schema: resolver(ParticipantsImportDataResultSchema) },
          },
          description: 'missing documentation',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_SPACE'] }],
      summary: 'missing documentation',
      tags: ['Spaces'],
    }),
    validator('param', z.object({ spaceId: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/participant/request',
    describeRoute({
      description: 'request access for a space\nOauthScopes: READ_SPACE',
      operationId: 'requestSpaceAcces',
      responses: {
        '200': { description: 'request is recieved' },
        '400': { description: 'invalid parameter' },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_SPACE'] }],
      summary: 'request access for a space',
      tags: ['Spaces'],
    }),
    validator('param', z.object({ spaceId: z.string().max(2048) })),
    validator(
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
    describeRoute({
      description: 'Deny access for a space\nOauthScopes: WRITE_SPACE, MANAGE_SPACE',
      operationId: 'denySpaceAcces',
      responses: {
        '200': { description: 'Access denied' },
        '400': { description: 'Invalid parameter' },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_SPACE', 'MANAGE_SPACE'] }],
      summary: 'Deny access for a space',
      tags: ['Spaces'],
    }),
    validator(
      'param',
      z.object({ spaceId: z.string().max(2048), participantId: z.string().max(2048) }),
    ),
    validator(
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
    describeRoute({
      description: 'grant access for a space\nOauthScopes: WRITE_SPACE, MANAGE_SPACE',
      operationId: 'grantSpaceAcces',
      responses: {
        '200': { description: 'access granted' },
        '400': { description: 'invalid parameter' },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_SPACE', 'MANAGE_SPACE'] }],
      summary: 'grant access for a space',
      tags: ['Spaces'],
    }),
    validator(
      'param',
      z.object({ spaceId: z.string().max(2048), participantId: z.string().max(2048) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/topic',
    describeRoute({
      description:
        'creates a new space topic\nOauthScopes: WRITE_SPACE, MANAGE_SPACE, CREATE_SPACE_CONTENT',
      operationId: 'createSpaceTopic',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SpaceTopicSchema) },
            'application/xml': { schema: resolver(SpaceTopicSchema) },
          },
          description: 'returns the created topic',
        },
        '400': { description: 'something went wrong' },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_SPACE', 'MANAGE_SPACE', 'CREATE_SPACE_CONTENT'] }],
      summary: 'creates a new space topic',
      tags: ['Spaces'],
    }),
    validator('param', z.object({ spaceId: z.string().max(2048) })),
    validator(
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
    describeRoute({
      description: 'Gets a number of Space replies with a matching topic\nOauthScopes: READ_SPACE',
      operationId: 'v2GetTopicWithReplies',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SpaceTopicWithRepliesSchema) },
            'application/xml': { schema: resolver(SpaceTopicWithRepliesSchema) },
          },
          description: 'Returns the replies with a topic',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_SPACE'] }],
      summary: 'Gets space replies and a topic',
      tags: ['Spaces'],
    }),
    validator('param', z.object({ spaceId: z.string().max(2048), topicId: z.string().max(2048) })),
    validator(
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
    describeRoute({
      description: 'Updates a topic\nOauthScopes: WRITE_SPACE, UPDATE_SPACE_CONTENT',
      operationId: 'updateSpaceTopic',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SpaceTopicSchema) },
            'application/xml': { schema: resolver(SpaceTopicSchema) },
          },
          description: 'Returns the updated space topic',
        },
        '400': { description: 'Http_bad_request' },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_SPACE', 'UPDATE_SPACE_CONTENT'] }],
      summary: 'Updates a topic',
      tags: ['Spaces'],
    }),
    validator('param', z.object({ spaceId: z.string().max(2048), topicId: z.string().max(2048) })),
    validator(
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
    describeRoute({
      description: 'Gets a number of Space replies\nOauthScopes: READ_SPACE',
      operationId: 'getSpaceReplies',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SpaceReplySchema) },
            'application/xml': { schema: resolver(SpaceReplySchema) },
          },
          description: 'Returns the replies',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_SPACE'] }],
      summary: 'Gets space replies',
      tags: ['Spaces'],
    }),
    validator('param', z.object({ spaceId: z.string().max(2048), topicId: z.string().max(2048) })),
    validator(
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
    describeRoute({
      description: 'creates a reply to a topic\nOauthScopes: WRITE_SPACE',
      operationId: 'createReply',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SpaceReplySchema) },
            'application/xml': { schema: resolver(SpaceReplySchema) },
          },
          description: 'returns the created reply',
        },
        '400': { description: 'invalid input' },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_SPACE'] }],
      summary: 'creates a reply to a topic',
      tags: ['Spaces'],
    }),
    validator('param', z.object({ spaceId: z.string().max(2048), topicId: z.string().max(2048) })),
    validator(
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
    describeRoute({
      description: 'Updates a space reply\nOauthScopes: WRITE_SPACE, UPDATE_SPACE_CONTENT',
      operationId: 'updateSpaceReply',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SpaceReplySchema) },
            'application/xml': { schema: resolver(SpaceReplySchema) },
          },
          description: 'The updated space reply',
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_SPACE', 'UPDATE_SPACE_CONTENT'] }],
      summary: 'Updates a space reply',
      tags: ['Spaces'],
    }),
    validator(
      'param',
      z.object({
        spaceId: z.string().max(2048),
        topicId: z.string().max(2048),
        replyId: z.string().max(2048),
      }),
    ),
    validator(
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
    describeRoute({
      description: 'Gets a number of Space topics\nOauthScopes: READ_SPACE',
      operationId: 'getSpaceTopics',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(SpaceTopicSchema)) },
            'application/xml': { schema: resolver(z.array(SpaceTopicSchema)) },
          },
          description: 'Returns the the topics',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_SPACE'] }],
      summary: 'Gets space topics',
      tags: ['Spaces'],
    }),
    validator('param', z.object({ spaceId: z.string().max(2048) })),
    validator(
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
    describeRoute({
      description:
        'Update content of the welcome box of a space\nOauthScopes: MANAGE_SPACE, WRITE_SPACE',
      operationId: 'v2UpdateWelcomeBoxContent',
      responses: {
        '200': { description: 'missing documentation' },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'MANAGE_SPACE', 'WRITE_SPACE'] }],
      summary: 'Update content of welcome box',
      tags: ['Spaces'],
    }),
    validator('param', z.object({ spaceId: z.string().max(2048), content: z.string().max(2048) })),
    validator(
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
    describeRoute({
      description: 'Pin a topic\nOauthScopes: WRITE_SPACE, MANAGE_SPACE',
      operationId: 'pinTopic',
      responses: {
        '200': { description: 'Topic successfully pinned.' },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_SPACE', 'MANAGE_SPACE'] }],
      summary: 'Pin a topic',
      tags: ['Spaces'],
    }),
    validator('param', z.object({ topicId: z.string().max(2048) })),
    validator(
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
    describeRoute({
      description: 'Unpin a topic\nOauthScopes: WRITE_SPACE, MANAGE_SPACE',
      operationId: 'unpinTopic',
      responses: {
        '200': { description: 'Topic successfully unpinned.' },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'WRITE_SPACE', 'MANAGE_SPACE'] }],
      summary: 'Unpin a topic',
      tags: ['Spaces'],
    }),
    validator('param', z.object({ topicId: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
