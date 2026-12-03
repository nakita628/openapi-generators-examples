import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { UserSchema, MediaInfoSchema, PageInfoSchema } from '../components'

export const mediaHandler = new Hono()
  .get(
    '/media',
    describeRoute({
      summary: 'Get media',
      description: 'Returns all media (can be filtered and limited) in a JSON object.',
      tags: ['media'],
      responses: {
        '200': {
          description: 'Returned media',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    pageInfo: Schema.optionalKey(PageInfoSchema),
                    results: Schema.optionalKey(Schema.Array(MediaInfoSchema)),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          take: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  ),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [20] }),
          ),
          skip: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  ),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [0] }),
          ),
          filter: Schema.optionalKey(
            Schema.NullOr(
              Schema.Literals([
                'all',
                'available',
                'partial',
                'allavailable',
                'processing',
                'pending',
                'deleted',
              ]),
            ),
          ),
          sort: Schema.Literals(['added', 'modified', 'mediaAdded']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('added')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/media/:mediaId',
    describeRoute({
      summary: 'Delete media item',
      description:
        'Removes a media item. The `MANAGE_REQUESTS` permission is required to perform this action.',
      tags: ['media'],
      responses: { '204': { description: 'Succesfully removed media item' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ mediaId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/media/:mediaId/:status',
    describeRoute({
      summary: 'Update media status',
      description: "Updates a media item's status and returns the media in JSON format",
      tags: ['media'],
      responses: {
        '200': {
          description: 'Returned media',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MediaInfoSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mediaId: Schema.String,
          status: Schema.Literals([
            'available',
            'partial',
            'processing',
            'pending',
            'unknown',
            'deleted',
          ]),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          is4k: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/media/:mediaId/watch_data',
    describeRoute({
      summary: 'Get watch data',
      description:
        'Returns play count, play duration, and users who have watched the media.\n\nRequires the `ADMIN` permission.\n',
      tags: ['media'],
      responses: {
        '200': {
          description: 'Users',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(
                      Schema.Struct({
                        playCount7Days: Schema.optionalKey(Schema.Number),
                        playCount30Days: Schema.optionalKey(Schema.Number),
                        playCount: Schema.optionalKey(Schema.Number),
                        users: Schema.optionalKey(Schema.Array(UserSchema)),
                      }),
                    ),
                    data4k: Schema.optionalKey(
                      Schema.Struct({
                        playCount7Days: Schema.optionalKey(Schema.Number),
                        playCount30Days: Schema.optionalKey(Schema.Number),
                        playCount: Schema.optionalKey(Schema.Number),
                        users: Schema.optionalKey(Schema.Array(UserSchema)),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ mediaId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
