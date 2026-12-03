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
  ProblemDetailsSchema,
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
  .get(
    '/SyncPlay/:id',
    describeRoute({
      tags: ['SyncPlay'],
      summary: 'Gets a SyncPlay group by id.',
      operationId: 'SyncPlayGetGroup',
      responses: {
        '200': {
          description: 'Group returned.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GroupInfoDtoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(GroupInfoDtoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(GroupInfoDtoSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [
        {
          CustomAuthentication: ['SyncPlayJoinGroup', 'SyncPlayHasAccess', 'DefaultAuthorization'],
        },
      ],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/Buffering',
    describeRoute({
      tags: ['SyncPlay'],
      summary: 'Notify SyncPlay group that member is buffering.',
      operationId: 'SyncPlayBuffering',
      responses: {
        '204': { description: 'Group state update sent to all group members.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [
        {
          CustomAuthentication: ['SyncPlayIsInGroup', 'SyncPlayHasAccess', 'DefaultAuthorization'],
        },
      ],
    }),
    validator('json', toStandardSchemaV1(BufferRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/Join',
    describeRoute({
      tags: ['SyncPlay'],
      summary: 'Join an existing SyncPlay group.',
      operationId: 'SyncPlayJoinGroup',
      responses: {
        '204': { description: 'Group join successful.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [
        {
          CustomAuthentication: ['SyncPlayJoinGroup', 'SyncPlayHasAccess', 'DefaultAuthorization'],
        },
      ],
    }),
    validator('json', toStandardSchemaV1(JoinGroupRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/Leave',
    describeRoute({
      tags: ['SyncPlay'],
      summary: 'Leave the joined SyncPlay group.',
      operationId: 'SyncPlayLeaveGroup',
      responses: {
        '204': { description: 'Group leave successful.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [
        {
          CustomAuthentication: ['SyncPlayIsInGroup', 'SyncPlayHasAccess', 'DefaultAuthorization'],
        },
      ],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/SyncPlay/List',
    describeRoute({
      tags: ['SyncPlay'],
      summary: 'Gets all SyncPlay groups.',
      operationId: 'SyncPlayGetGroups',
      responses: {
        '200': {
          description: 'Groups returned.',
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
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [
        {
          CustomAuthentication: ['SyncPlayJoinGroup', 'SyncPlayHasAccess', 'DefaultAuthorization'],
        },
      ],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/MovePlaylistItem',
    describeRoute({
      tags: ['SyncPlay'],
      summary: 'Request to move an item in the playlist in SyncPlay group.',
      operationId: 'SyncPlayMovePlaylistItem',
      responses: {
        '204': { description: 'Queue update sent to all group members.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [
        {
          CustomAuthentication: ['SyncPlayIsInGroup', 'SyncPlayHasAccess', 'DefaultAuthorization'],
        },
      ],
    }),
    validator('json', toStandardSchemaV1(MovePlaylistItemRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/New',
    describeRoute({
      tags: ['SyncPlay'],
      summary: 'Create a new SyncPlay group.',
      operationId: 'SyncPlayCreateGroup',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GroupInfoDtoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(GroupInfoDtoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(GroupInfoDtoSchema)),
            },
          },
        },
        '204': { description: 'New group created.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [
        {
          CustomAuthentication: [
            'SyncPlayCreateGroup',
            'SyncPlayHasAccess',
            'DefaultAuthorization',
          ],
        },
      ],
    }),
    validator('json', toStandardSchemaV1(NewGroupRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/NextItem',
    describeRoute({
      tags: ['SyncPlay'],
      summary: 'Request next item in SyncPlay group.',
      operationId: 'SyncPlayNextItem',
      responses: {
        '204': { description: 'Next item update sent to all group members.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [
        {
          CustomAuthentication: ['SyncPlayIsInGroup', 'SyncPlayHasAccess', 'DefaultAuthorization'],
        },
      ],
    }),
    validator('json', toStandardSchemaV1(NextItemRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/Pause',
    describeRoute({
      tags: ['SyncPlay'],
      summary: 'Request pause in SyncPlay group.',
      operationId: 'SyncPlayPause',
      responses: {
        '204': { description: 'Pause update sent to all group members.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [
        {
          CustomAuthentication: ['SyncPlayIsInGroup', 'SyncPlayHasAccess', 'DefaultAuthorization'],
        },
      ],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/Ping',
    describeRoute({
      tags: ['SyncPlay'],
      summary: 'Update session ping.',
      operationId: 'SyncPlayPing',
      responses: {
        '204': { description: 'Ping updated.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['SyncPlayHasAccess', 'DefaultAuthorization'] }],
    }),
    validator('json', toStandardSchemaV1(PingRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/PreviousItem',
    describeRoute({
      tags: ['SyncPlay'],
      summary: 'Request previous item in SyncPlay group.',
      operationId: 'SyncPlayPreviousItem',
      responses: {
        '204': { description: 'Previous item update sent to all group members.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [
        {
          CustomAuthentication: ['SyncPlayIsInGroup', 'SyncPlayHasAccess', 'DefaultAuthorization'],
        },
      ],
    }),
    validator('json', toStandardSchemaV1(PreviousItemRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/Queue',
    describeRoute({
      tags: ['SyncPlay'],
      summary: 'Request to queue items to the playlist of a SyncPlay group.',
      operationId: 'SyncPlayQueue',
      responses: {
        '204': { description: 'Queue update sent to all group members.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [
        {
          CustomAuthentication: ['SyncPlayIsInGroup', 'SyncPlayHasAccess', 'DefaultAuthorization'],
        },
      ],
    }),
    validator('json', toStandardSchemaV1(QueueRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/Ready',
    describeRoute({
      tags: ['SyncPlay'],
      summary: 'Notify SyncPlay group that member is ready for playback.',
      operationId: 'SyncPlayReady',
      responses: {
        '204': { description: 'Group state update sent to all group members.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [
        {
          CustomAuthentication: ['SyncPlayIsInGroup', 'SyncPlayHasAccess', 'DefaultAuthorization'],
        },
      ],
    }),
    validator('json', toStandardSchemaV1(ReadyRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/RemoveFromPlaylist',
    describeRoute({
      tags: ['SyncPlay'],
      summary: 'Request to remove items from the playlist in SyncPlay group.',
      operationId: 'SyncPlayRemoveFromPlaylist',
      responses: {
        '204': { description: 'Queue update sent to all group members.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [
        {
          CustomAuthentication: ['SyncPlayIsInGroup', 'SyncPlayHasAccess', 'DefaultAuthorization'],
        },
      ],
    }),
    validator('json', toStandardSchemaV1(RemoveFromPlaylistRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/Seek',
    describeRoute({
      tags: ['SyncPlay'],
      summary: 'Request seek in SyncPlay group.',
      operationId: 'SyncPlaySeek',
      responses: {
        '204': { description: 'Seek update sent to all group members.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [
        {
          CustomAuthentication: ['SyncPlayIsInGroup', 'SyncPlayHasAccess', 'DefaultAuthorization'],
        },
      ],
    }),
    validator('json', toStandardSchemaV1(SeekRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/SetIgnoreWait',
    describeRoute({
      tags: ['SyncPlay'],
      summary: 'Request SyncPlay group to ignore member during group-wait.',
      operationId: 'SyncPlaySetIgnoreWait',
      responses: {
        '204': { description: 'Member state updated.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [
        {
          CustomAuthentication: ['SyncPlayIsInGroup', 'SyncPlayHasAccess', 'DefaultAuthorization'],
        },
      ],
    }),
    validator('json', toStandardSchemaV1(IgnoreWaitRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/SetNewQueue',
    describeRoute({
      tags: ['SyncPlay'],
      summary: 'Request to set new playlist in SyncPlay group.',
      operationId: 'SyncPlaySetNewQueue',
      responses: {
        '204': { description: 'Queue update sent to all group members.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [
        {
          CustomAuthentication: ['SyncPlayIsInGroup', 'SyncPlayHasAccess', 'DefaultAuthorization'],
        },
      ],
    }),
    validator('json', toStandardSchemaV1(PlayRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/SetPlaylistItem',
    describeRoute({
      tags: ['SyncPlay'],
      summary: 'Request to change playlist item in SyncPlay group.',
      operationId: 'SyncPlaySetPlaylistItem',
      responses: {
        '204': { description: 'Queue update sent to all group members.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [
        {
          CustomAuthentication: ['SyncPlayIsInGroup', 'SyncPlayHasAccess', 'DefaultAuthorization'],
        },
      ],
    }),
    validator('json', toStandardSchemaV1(SetPlaylistItemRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/SetRepeatMode',
    describeRoute({
      tags: ['SyncPlay'],
      summary: 'Request to set repeat mode in SyncPlay group.',
      operationId: 'SyncPlaySetRepeatMode',
      responses: {
        '204': { description: 'Play queue update sent to all group members.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [
        {
          CustomAuthentication: ['SyncPlayIsInGroup', 'SyncPlayHasAccess', 'DefaultAuthorization'],
        },
      ],
    }),
    validator('json', toStandardSchemaV1(SetRepeatModeRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/SetShuffleMode',
    describeRoute({
      tags: ['SyncPlay'],
      summary: 'Request to set shuffle mode in SyncPlay group.',
      operationId: 'SyncPlaySetShuffleMode',
      responses: {
        '204': { description: 'Play queue update sent to all group members.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [
        {
          CustomAuthentication: ['SyncPlayIsInGroup', 'SyncPlayHasAccess', 'DefaultAuthorization'],
        },
      ],
    }),
    validator('json', toStandardSchemaV1(SetShuffleModeRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/Stop',
    describeRoute({
      tags: ['SyncPlay'],
      summary: 'Request stop in SyncPlay group.',
      operationId: 'SyncPlayStop',
      responses: {
        '204': { description: 'Stop update sent to all group members.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [
        {
          CustomAuthentication: ['SyncPlayIsInGroup', 'SyncPlayHasAccess', 'DefaultAuthorization'],
        },
      ],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/Unpause',
    describeRoute({
      tags: ['SyncPlay'],
      summary: 'Request unpause in SyncPlay group.',
      operationId: 'SyncPlayUnpause',
      responses: {
        '204': { description: 'Unpause update sent to all group members.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [
        {
          CustomAuthentication: ['SyncPlayIsInGroup', 'SyncPlayHasAccess', 'DefaultAuthorization'],
        },
      ],
    }),
    (c) => { throw new Error('Not implemented') },
  )
