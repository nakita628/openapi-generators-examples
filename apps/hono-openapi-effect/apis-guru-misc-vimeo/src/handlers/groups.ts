import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { GroupSchema, LegacyErrorSchema, UserSchema, VideoSchema } from '../components'

export const groupsHandler = new Hono()
  .get(
    '/groups',
    describeRoute({
      operationId: 'get_groups',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.group+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(GroupSchema))),
            },
          },
          description: 'The groups were returned.',
        },
      },
      summary: 'Get all groups',
      tags: ['Groups\\Essentials'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          filter: Schema.optionalKey(Schema.Literal('featured')),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [10] }),
          ),
          query: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] }),
          ),
          sort: Schema.optionalKey(
            Schema.Literals(['alphabetical', 'date', 'followers', 'relevant', 'videos']),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups',
    describeRoute({
      operationId: 'create_group',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.group+json': {
              schema: resolver(Schema.toStandardSchemaV1(GroupSchema)),
            },
          },
          description: 'The group was created.',
        },
        '400': {
          content: {
            'application/vnd.vimeo.group+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'A parameter is invalid.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.group+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "The authenticated user can't create groups.",
        },
      },
      security: [{ oauth2: ['create'] }],
      summary: 'Create a group',
      tags: ['Groups\\Essentials'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The description of the new group.',
              jsonSchemaExamples: [
                'Want to participate in our weekly Challenges? Join the Group to receive messages and new Challenges!',
              ],
            }),
          ),
          name: Schema.String.annotate({
            description: 'The name of the new group.',
            jsonSchemaExamples: ['Vimeo Weekend Challenge'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:group_id',
    describeRoute({
      operationId: 'get_group',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.group+json': {
              schema: resolver(Schema.toStandardSchemaV1(GroupSchema)),
            },
          },
          description: 'The group was returned.',
        },
      },
      summary: 'Get a specific group',
      tags: ['Groups\\Essentials'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [1108] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/:group_id',
    describeRoute({
      operationId: 'delete_group',
      responses: {
        '204': { description: 'The group was deleted.' },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description: "The authenticated user isn't the group owner.",
        },
      },
      security: [{ oauth2: ['delete'] }],
      summary: 'Delete a group',
      tags: ['Groups\\Essentials'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [1108] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:group_id/users',
    describeRoute({
      operationId: 'get_group_members',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(UserSchema))),
            },
          },
          description: 'The members were returned.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such group exists.',
        },
      },
      summary: 'Get all the members of a group',
      tags: ['Groups\\Users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [1108] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          filter: Schema.optionalKey(Schema.Literal('moderators')),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [10] }),
          ),
          query: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] }),
          ),
          sort: Schema.optionalKey(Schema.Literals(['alphabetical', 'date'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:group_id/videos',
    describeRoute({
      operationId: 'get_group_videos',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(VideoSchema))),
            },
          },
          description: 'The videos were returned.',
        },
        '304': {
          description:
            'No videos have been added to this group since the given `If-Modified-Since` header.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such group exists.',
        },
      },
      summary: 'Get all the videos in a group',
      tags: ['Groups\\Videos'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [1108] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          filter: Schema.optionalKey(Schema.Literal('embeddable')),
          filter_embeddable: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: ['true'] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [10] }),
          ),
          query: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] }),
          ),
          sort: Schema.optionalKey(
            Schema.Literals(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays']),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:group_id/videos/:video_id',
    describeRoute({
      description: 'Check if a group has a video.',
      operationId: 'get_group_video',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(VideoSchema)),
            },
          },
          description: 'The video was returned.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such video or group exists.',
        },
      },
      summary: 'Get a specific video in a group',
      tags: ['Groups\\Videos'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [1108] }),
          video_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [258684937] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/groups/:group_id/videos/:video_id',
    describeRoute({
      operationId: 'add_video_to_group',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(VideoSchema)),
            },
          },
          description: 'The video was added.',
        },
        '202': { description: 'The video is in pending status.' },
        '403': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description:
            "* The video is already in the group.\n* The user can't add videos to the group.",
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Add a video to a group',
      tags: ['Groups\\Videos'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [1108] }),
          video_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [258684937] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/:group_id/videos/:video_id',
    describeRoute({
      operationId: 'delete_video_from_group',
      responses: {
        '204': { description: 'The video was deleted.' },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description: "The authenticated user can't modify this group's videos.",
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Remove a video from a group',
      tags: ['Groups\\Videos'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [1108] }),
          video_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [258684937] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
