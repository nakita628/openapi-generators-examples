import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { GroupSchema, LegacyErrorSchema, UserSchema, VideoSchema } from '../components'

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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(GroupSchema))),
            },
          },
        },
      },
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
      summary: 'Create a group',
      description: 'This method creates a new group.',
      operationId: 'create_group',
      tags: ['Groups\\Essentials'],
      responses: {
        '200': {
          description: 'The group was created.',
          content: {
            'application/vnd.vimeo.group+json': {
              schema: resolver(Schema.toStandardSchemaV1(GroupSchema)),
            },
          },
        },
        '400': {
          description: 'A parameter is invalid.',
          content: {
            'application/vnd.vimeo.group+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '403': {
          description: "The authenticated user can't create groups.",
          content: {
            'application/vnd.vimeo.group+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['create'] }],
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
      summary: 'Get a specific group',
      description: 'This method returns a specific group.',
      operationId: 'get_group',
      tags: ['Groups\\Essentials'],
      responses: {
        '200': {
          description: 'The group was returned.',
          content: {
            'application/vnd.vimeo.group+json': {
              schema: resolver(Schema.toStandardSchemaV1(GroupSchema)),
            },
          },
        },
      },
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
      summary: 'Delete a group',
      description: 'This method deletes a group.',
      operationId: 'delete_group',
      tags: ['Groups\\Essentials'],
      responses: {
        '204': { description: 'The group was deleted.' },
        '403': {
          description: "The authenticated user isn't the group owner.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['delete'] }],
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
      summary: 'Get all the members of a group',
      description: 'This method returns all the users that belong to the specified group.',
      operationId: 'get_group_members',
      tags: ['Groups\\Users'],
      responses: {
        '200': {
          description: 'The members were returned.',
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(UserSchema))),
            },
          },
        },
        '404': {
          description: 'No such group exists.',
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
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
      summary: 'Get all the videos in a group',
      description: 'This method removes a single video from the specified group.',
      operationId: 'get_group_videos',
      tags: ['Groups\\Videos'],
      responses: {
        '200': {
          description: 'The videos were returned.',
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(VideoSchema))),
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
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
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
              .annotate({ jsonSchemaExamples: [true] }),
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
              schema: resolver(Schema.toStandardSchemaV1(VideoSchema)),
            },
          },
        },
        '404': {
          description: 'No such video or group exists.',
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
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
      summary: 'Add a video to a group',
      description: 'This method adds a video to the specified group.',
      operationId: 'add_video_to_group',
      tags: ['Groups\\Videos'],
      responses: {
        '200': {
          description: 'The video was added.',
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(VideoSchema)),
            },
          },
        },
        '202': { description: 'The video is in pending status.' },
        '403': {
          description:
            "* The video is already in the group.\n* The authenticated user can't add videos to the group.",
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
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
      summary: 'Remove a video from a group',
      description: 'This method removes a single video from the specified group.',
      operationId: 'delete_video_from_group',
      tags: ['Groups\\Videos'],
      responses: {
        '204': { description: 'The video was deleted.' },
        '403': {
          description: "The authenticated user can't modify this group's videos.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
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
