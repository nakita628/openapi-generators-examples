import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BufferRequestDtoSchema,
  GroupInfoDtoSchema,
  IgnoreWaitRequestDtoSchema,
  JoinGroupRequestDtoSchema,
  MovePlaylistItemRequestDtoSchema,
  NewGroupRequestDtoSchema,
  NextItemRequestDtoSchema,
  PingRequestDtoSchema,
  PlayRequestDtoSchema,
  PreviousItemRequestDtoSchema,
  QueueRequestDtoSchema,
  ReadyRequestDtoSchema,
  RemoveFromPlaylistRequestDtoSchema,
  SeekRequestDtoSchema,
  SetPlaylistItemRequestDtoSchema,
  SetRepeatModeRequestDtoSchema,
  SetShuffleModeRequestDtoSchema,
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

export const syncPlayHandler = new Hono()
  .post(
    '/SyncPlay/Buffering',
    describeRoute({
      operationId: 'SyncPlayBuffering',
      responses: {
        '204': { description: 'Group state update sent to all group members.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Notify SyncPlay group that member is buffering.',
      tags: ['SyncPlay'],
    }),
    validator('json', toStandardSchemaV1(BufferRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/Join',
    describeRoute({
      operationId: 'SyncPlayJoinGroup',
      responses: {
        '204': { description: 'Group join successful.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Join an existing SyncPlay group.',
      tags: ['SyncPlay'],
    }),
    validator('json', toStandardSchemaV1(JoinGroupRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/Leave',
    describeRoute({
      operationId: 'SyncPlayLeaveGroup',
      responses: {
        '204': { description: 'Group leave successful.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Leave the joined SyncPlay group.',
      tags: ['SyncPlay'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/SyncPlay/List',
    describeRoute({
      operationId: 'SyncPlayGetGroups',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(GroupInfoDtoSchema))),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(Type.Array(GroupInfoDtoSchema))),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(Type.Array(GroupInfoDtoSchema))),
            },
          },
          description: 'Groups returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets all SyncPlay groups.',
      tags: ['SyncPlay'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/MovePlaylistItem',
    describeRoute({
      operationId: 'SyncPlayMovePlaylistItem',
      responses: {
        '204': { description: 'Queue update sent to all group members.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Request to move an item in the playlist in SyncPlay group.',
      tags: ['SyncPlay'],
    }),
    validator('json', toStandardSchemaV1(MovePlaylistItemRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/New',
    describeRoute({
      operationId: 'SyncPlayCreateGroup',
      responses: {
        '204': { description: 'New group created.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Create a new SyncPlay group.',
      tags: ['SyncPlay'],
    }),
    validator('json', toStandardSchemaV1(NewGroupRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/NextItem',
    describeRoute({
      operationId: 'SyncPlayNextItem',
      responses: {
        '204': { description: 'Next item update sent to all group members.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Request next item in SyncPlay group.',
      tags: ['SyncPlay'],
    }),
    validator('json', toStandardSchemaV1(NextItemRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/Pause',
    describeRoute({
      operationId: 'SyncPlayPause',
      responses: {
        '204': { description: 'Pause update sent to all group members.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Request pause in SyncPlay group.',
      tags: ['SyncPlay'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/Ping',
    describeRoute({
      operationId: 'SyncPlayPing',
      responses: {
        '204': { description: 'Ping updated.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Update session ping.',
      tags: ['SyncPlay'],
    }),
    validator('json', toStandardSchemaV1(PingRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/PreviousItem',
    describeRoute({
      operationId: 'SyncPlayPreviousItem',
      responses: {
        '204': { description: 'Previous item update sent to all group members.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Request previous item in SyncPlay group.',
      tags: ['SyncPlay'],
    }),
    validator('json', toStandardSchemaV1(PreviousItemRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/Queue',
    describeRoute({
      operationId: 'SyncPlayQueue',
      responses: {
        '204': { description: 'Queue update sent to all group members.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Request to queue items to the playlist of a SyncPlay group.',
      tags: ['SyncPlay'],
    }),
    validator('json', toStandardSchemaV1(QueueRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/Ready',
    describeRoute({
      operationId: 'SyncPlayReady',
      responses: {
        '204': { description: 'Group state update sent to all group members.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Notify SyncPlay group that member is ready for playback.',
      tags: ['SyncPlay'],
    }),
    validator('json', toStandardSchemaV1(ReadyRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/RemoveFromPlaylist',
    describeRoute({
      operationId: 'SyncPlayRemoveFromPlaylist',
      responses: {
        '204': { description: 'Queue update sent to all group members.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Request to remove items from the playlist in SyncPlay group.',
      tags: ['SyncPlay'],
    }),
    validator('json', toStandardSchemaV1(RemoveFromPlaylistRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/Seek',
    describeRoute({
      operationId: 'SyncPlaySeek',
      responses: {
        '204': { description: 'Seek update sent to all group members.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Request seek in SyncPlay group.',
      tags: ['SyncPlay'],
    }),
    validator('json', toStandardSchemaV1(SeekRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/SetIgnoreWait',
    describeRoute({
      operationId: 'SyncPlaySetIgnoreWait',
      responses: {
        '204': { description: 'Member state updated.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Request SyncPlay group to ignore member during group-wait.',
      tags: ['SyncPlay'],
    }),
    validator('json', toStandardSchemaV1(IgnoreWaitRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/SetNewQueue',
    describeRoute({
      operationId: 'SyncPlaySetNewQueue',
      responses: {
        '204': { description: 'Queue update sent to all group members.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Request to set new playlist in SyncPlay group.',
      tags: ['SyncPlay'],
    }),
    validator('json', toStandardSchemaV1(PlayRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/SetPlaylistItem',
    describeRoute({
      operationId: 'SyncPlaySetPlaylistItem',
      responses: {
        '204': { description: 'Queue update sent to all group members.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Request to change playlist item in SyncPlay group.',
      tags: ['SyncPlay'],
    }),
    validator('json', toStandardSchemaV1(SetPlaylistItemRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/SetRepeatMode',
    describeRoute({
      operationId: 'SyncPlaySetRepeatMode',
      responses: {
        '204': { description: 'Play queue update sent to all group members.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Request to set repeat mode in SyncPlay group.',
      tags: ['SyncPlay'],
    }),
    validator('json', toStandardSchemaV1(SetRepeatModeRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/SetShuffleMode',
    describeRoute({
      operationId: 'SyncPlaySetShuffleMode',
      responses: {
        '204': { description: 'Play queue update sent to all group members.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Request to set shuffle mode in SyncPlay group.',
      tags: ['SyncPlay'],
    }),
    validator('json', toStandardSchemaV1(SetShuffleModeRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/Stop',
    describeRoute({
      operationId: 'SyncPlayStop',
      responses: {
        '204': { description: 'Stop update sent to all group members.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Request stop in SyncPlay group.',
      tags: ['SyncPlay'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/Unpause',
    describeRoute({
      operationId: 'SyncPlayUnpause',
      responses: {
        '204': { description: 'Unpause update sent to all group members.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Request unpause in SyncPlay group.',
      tags: ['SyncPlay'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
