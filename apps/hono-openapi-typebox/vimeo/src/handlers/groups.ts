import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { GroupSchema, LegacyErrorSchema, UserSchema, VideoSchema } from '../components'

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

export const groupsHandler = new Hono()
  .get(
    '/groups',
    describeRoute({
      summary: 'Get all groups',
      description: 'This method returns all groups.',
      operationId: 'get_groups',
      tags: ['Groups\\Essentials'],
      responses: {
        '200': {
          description: 'The groups were returned.',
          content: {
            'application/vnd.vimeo.group+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(GroupSchema))),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          direction: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
          ),
          filter: Type.Optional(Type.Literal('featured')),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          query: Type.Optional(Type.String({ examples: ['Stop motion'] })),
          sort: Type.Optional(
            Type.Union([
              Type.Literal('alphabetical'),
              Type.Literal('date'),
              Type.Literal('followers'),
              Type.Literal('relevant'),
              Type.Literal('videos'),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups',
    describeRoute({
      summary: 'Create a group',
      description: 'This method creates a new group.',
      operationId: 'create_group',
      tags: ['Groups\\Essentials'],
      responses: {
        '200': {
          description: 'The group was created.',
          content: {
            'application/vnd.vimeo.group+json': {
              schema: resolver(toStandardSchemaV1(GroupSchema)),
            },
          },
        },
        '400': {
          description: 'A parameter is invalid.',
          content: {
            'application/vnd.vimeo.group+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '403': {
          description: "The authenticated user can't create groups.",
          content: {
            'application/vnd.vimeo.group+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['create'] }],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          description: Type.Optional(
            Type.String({
              description: 'The description of the new group.',
              examples: [
                'Want to participate in our weekly Challenges? Join the Group to receive messages and new Challenges!',
              ],
            }),
          ),
          name: Type.String({
            description: 'The name of the new group.',
            examples: ['Vimeo Weekend Challenge'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:group_id',
    describeRoute({
      summary: 'Get a specific group',
      description: 'This method returns a specific group.',
      operationId: 'get_group',
      tags: ['Groups\\Essentials'],
      responses: {
        '200': {
          description: 'The group was returned.',
          content: {
            'application/vnd.vimeo.group+json': {
              schema: resolver(toStandardSchemaV1(GroupSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          group_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/:group_id',
    describeRoute({
      summary: 'Delete a group',
      description: 'This method deletes a group.',
      operationId: 'delete_group',
      tags: ['Groups\\Essentials'],
      responses: {
        '204': { description: 'The group was deleted.' },
        '403': {
          description: "The authenticated user isn't the group owner.",
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['delete'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          group_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:group_id/users',
    describeRoute({
      summary: 'Get all the members of a group',
      description: 'This method returns all the users that belong to the specified group.',
      operationId: 'get_group_members',
      tags: ['Groups\\Users'],
      responses: {
        '200': {
          description: 'The members were returned.',
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(UserSchema))),
            },
          },
        },
        '404': {
          description: 'No such group exists.',
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          group_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          direction: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
          ),
          filter: Type.Optional(Type.Literal('moderators')),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          query: Type.Optional(Type.String({ examples: ['Stop motion'] })),
          sort: Type.Optional(Type.Union([Type.Literal('alphabetical'), Type.Literal('date')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:group_id/videos',
    describeRoute({
      summary: 'Get all the videos in a group',
      description: 'This method removes a single video from the specified group.',
      operationId: 'get_group_videos',
      tags: ['Groups\\Videos'],
      responses: {
        '200': {
          description: 'The videos were returned.',
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(VideoSchema))),
            },
          },
        },
        '304': {
          description:
            'No videos have been added to this group since the given `If-Modified-Since` header.',
        },
        '404': {
          description: 'No such group exists.',
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          group_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          direction: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
          ),
          filter: Type.Optional(Type.Literal('embeddable')),
          filter_embeddable: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          query: Type.Optional(Type.String({ examples: ['Stop motion'] })),
          sort: Type.Optional(
            Type.Union([
              Type.Literal('alphabetical'),
              Type.Literal('comments'),
              Type.Literal('date'),
              Type.Literal('duration'),
              Type.Literal('likes'),
              Type.Literal('plays'),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:group_id/videos/:video_id',
    describeRoute({
      summary: 'Get a specific video in a group',
      description:
        'This method returns a single video from a group. You can use this method to determine whether the video belongs to the group.',
      operationId: 'get_group_video',
      tags: ['Groups\\Videos'],
      responses: {
        '200': {
          description: 'The video was returned.',
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(toStandardSchemaV1(VideoSchema)),
            },
          },
        },
        '404': {
          description: 'No such video or group exists.',
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          group_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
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
    '/groups/:group_id/videos/:video_id',
    describeRoute({
      summary: 'Add a video to a group',
      description: 'This method adds a video to the specified group.',
      operationId: 'add_video_to_group',
      tags: ['Groups\\Videos'],
      responses: {
        '200': {
          description: 'The video was added.',
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(toStandardSchemaV1(VideoSchema)),
            },
          },
        },
        '202': { description: 'The video is in pending status.' },
        '403': {
          description:
            "* The video is already in the group.\n* The authenticated user can't add videos to the group.",
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          group_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/:group_id/videos/:video_id',
    describeRoute({
      summary: 'Remove a video from a group',
      description: 'This method removes a single video from the specified group.',
      operationId: 'delete_video_from_group',
      tags: ['Groups\\Videos'],
      responses: {
        '204': { description: 'The video was deleted.' },
        '403': {
          description: "The authenticated user can't modify this group's videos.",
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          group_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
