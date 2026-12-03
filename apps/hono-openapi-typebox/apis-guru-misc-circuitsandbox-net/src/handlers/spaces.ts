import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const spacesHandler = new Hono()
  .get(
    '/spaces',
    describeRoute({
      description: 'Get the spaces\nOauthScopes: READ_SPACE',
      operationId: 'getSpaces',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetSpacesResultSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(GetSpacesResultSchema)) },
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
      toStandardSchemaV1(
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(ParticipantSpaceWrapperSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(ParticipantSpaceWrapperSchema)),
            },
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
      toStandardSchemaV1(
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
            'application/json': { schema: resolver(toStandardSchemaV1(DirectoryResultSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(DirectoryResultSchema)) },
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
      toStandardSchemaV1(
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
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String({ maxLength: 2048 }) }))),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ itemId: Type.String({ maxLength: 2048 }) })),
    ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(FlaggedItemsResultSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(FlaggedItemsResultSchema)) },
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
      toStandardSchemaV1(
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
            'application/json': { schema: resolver(toStandardSchemaV1(GetSpacesResultSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(GetSpacesResultSchema)) },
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
      toStandardSchemaV1(Type.Object({ ids: Type.Array(Type.String({ maxLength: 2048 })) })),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ itemId: Type.String({ maxLength: 2048 }) })),
    ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ itemId: Type.String({ maxLength: 2048 }) })),
    ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(ParticipantsLikeResultSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(ParticipantsLikeResultSchema)),
            },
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ itemId: Type.String({ maxLength: 2048 }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
      toStandardSchemaV1(
        Type.Object({
          endTime: Type.Optional(
            Type.String({ format: 'date-time', description: 'The end time.' }),
          ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ searchId: Type.String({ maxLength: 2048 }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/search/recent',
    describeRoute({
      description: 'Retrieve recent space searches for a user.\nOauthScopes: READ_SPACE',
      operationId: 'getRecentSearches',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(toStandardSchemaV1(Type.Array(SpacesSearchTermResultSchema))),
            },
          },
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
            'application/json': { schema: resolver(toStandardSchemaV1(BasicSearchResultSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(BasicSearchResultSchema)) },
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
      toStandardSchemaV1(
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(SpaceSearchResultDetailedBackSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(SpaceSearchResultDetailedBackSchema))),
            },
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
      toStandardSchemaV1(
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
            'application/json': { schema: resolver(toStandardSchemaV1(SpaceTopicSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(SpaceTopicSchema)) },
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ topicId: Type.String({ maxLength: 2048 }) })),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          tags: Type.Array(Type.String({ maxLength: 2048 }), { description: 'The tags to update' }),
        }),
      ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ itemId: Type.String({ maxLength: 2048 }) })),
    ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ itemId: Type.String({ maxLength: 2048 }) })),
    ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(ParticipantSpaceWrapperSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(ParticipantSpaceWrapperSchema)),
            },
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ maxLength: 2048 }) }))),
    validator(
      'form',
      toStandardSchemaV1(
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ maxLength: 2048 }) }))),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(ParticipantSpaceWrapperSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(ParticipantSpaceWrapperSchema)),
            },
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ maxLength: 2048 }) }))),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(LabelIdsSchema))),
            },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Array(LabelIdsSchema))) },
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ maxLength: 2048 }) }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          labels: Type.Array(Type.String({ maxLength: 2048 }), {
            description: 'The labels to assign to the space',
          }),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(LabelIdsSchema))),
            },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Array(LabelIdsSchema))) },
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ maxLength: 2048 }) }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          labelIds: Type.Array(Type.String({ maxLength: 2048 }), {
            description: 'missing documentation',
          }),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ maxLength: 2048 }) }))),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ParticipantAddResultSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(ParticipantAddResultSchema))),
            },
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ maxLength: 2048 }) }))),
    validator(
      'form',
      toStandardSchemaV1(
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ maxLength: 2048 }) }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          userIds: Type.Array(Type.String({ maxLength: 2048 }), {
            description: 'The ids of the participants to remove ',
          }),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(ParticipantsSearchResultSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(ParticipantsSearchResultSchema)),
            },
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ maxLength: 2048 }) }))),
    validator(
      'query',
      toStandardSchemaV1(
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(ParticipantsSearchResultSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(ParticipantsSearchResultSchema)),
            },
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ maxLength: 2048 }) }))),
    validator(
      'query',
      toStandardSchemaV1(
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(SpacePinnedTopicSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(SpacePinnedTopicSchema))),
            },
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ maxLength: 2048 }) }))),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AddParticipantsSearchResultSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(AddParticipantsSearchResultSchema))),
            },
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ maxLength: 2048 }) }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ query: Type.String({ maxLength: 2048 }) })),
    ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ParticipantsSearchResultLargeSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(ParticipantsSearchResultLargeSchema))),
            },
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ maxLength: 2048 }) }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ query: Type.String({ maxLength: 2048 }) })),
    ),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ maxLength: 2048 }) }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          timestamp: Type.String({ format: 'date-time', description: 'The new timestamp' }),
        }),
      ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ spaceId: Type.String({ maxLength: 2048 }) })),
    ),
    validator(
      'form',
      toStandardSchemaV1(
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(ParticipantsImportDataResultSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(ParticipantsImportDataResultSchema)),
            },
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ spaceId: Type.String({ maxLength: 2048 }) })),
    ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ spaceId: Type.String({ maxLength: 2048 }) })),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          reason: Type.Optional(
            Type.String({
              maxLength: 2048,
              description: 'Reason why the Access has been requested',
            }),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          spaceId: Type.String({ maxLength: 2048 }),
          participantId: Type.String({ maxLength: 2048 }),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          reason: Type.Optional(
            Type.String({ maxLength: 2048, description: 'Reason why the request has been denied' }),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          spaceId: Type.String({ maxLength: 2048 }),
          participantId: Type.String({ maxLength: 2048 }),
        }),
      ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(SpaceTopicSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(SpaceTopicSchema)) },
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ spaceId: Type.String({ maxLength: 2048 }) })),
    ),
    validator(
      'form',
      toStandardSchemaV1(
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(SpaceTopicWithRepliesSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(SpaceTopicWithRepliesSchema)),
            },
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          spaceId: Type.String({ maxLength: 2048 }),
          topicId: Type.String({ maxLength: 2048 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
            'application/json': { schema: resolver(toStandardSchemaV1(SpaceTopicSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(SpaceTopicSchema)) },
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          spaceId: Type.String({ maxLength: 2048 }),
          topicId: Type.String({ maxLength: 2048 }),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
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
            'application/json': { schema: resolver(toStandardSchemaV1(SpaceReplySchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(SpaceReplySchema)) },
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          spaceId: Type.String({ maxLength: 2048 }),
          topicId: Type.String({ maxLength: 2048 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
            'application/json': { schema: resolver(toStandardSchemaV1(SpaceReplySchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(SpaceReplySchema)) },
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          spaceId: Type.String({ maxLength: 2048 }),
          topicId: Type.String({ maxLength: 2048 }),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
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
            'application/json': { schema: resolver(toStandardSchemaV1(SpaceReplySchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(SpaceReplySchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          spaceId: Type.String({ maxLength: 2048 }),
          topicId: Type.String({ maxLength: 2048 }),
          replyId: Type.String({ maxLength: 2048 }),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(SpaceTopicSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(SpaceTopicSchema))),
            },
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ spaceId: Type.String({ maxLength: 2048 }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          spaceId: Type.String({ maxLength: 2048 }),
          content: Type.String({ maxLength: 2048 }),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ topicId: Type.String({ maxLength: 2048 }) })),
    ),
    validator(
      'form',
      toStandardSchemaV1(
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ topicId: Type.String({ maxLength: 2048 }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
