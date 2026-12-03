import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { PhotoResultSchema } from '../components'

export const photosHandler = new Hono()
  .post(
    '/photos',
    describeRoute({
      operationId: 'upload_photo',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PhotoResultSchema)) },
          },
          description: 'Photo created.',
        },
        '400': { description: 'Invalid photo.' },
      },
      summary: 'Create a photo',
      tags: ['photos'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          device_pixel_ratio: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
            .annotate({
              description:
                'Client device pixel ratio used to determine thumbnail size (default 1.0).',
            }),
          photo: Schema.instanceOf(File).annotate({ description: 'Photo to upload.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/photos/multiple',
    describeRoute({
      operationId: 'get_photos_by_ids',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PhotoResultSchema))),
            },
          },
          description: 'The photos.',
        },
        '400': { description: 'Missing or invalid parameters.' },
      },
      summary: 'Retrieve multiple photos',
      tags: ['photos'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          photo_ids: Schema.String,
          device_pixel_ratio: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/photos/:photo_id',
    describeRoute({
      operationId: 'delete_photo',
      responses: {
        '200': { description: 'Photo deleted.' },
        '400': { description: 'Invalid photo.' },
        '403': { description: "The user doesn't have permission to delete the photo." },
        '404': { description: 'Photo not found.' },
      },
      summary: 'Delete a photo',
      tags: ['photos'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ photo_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/photos/:photo_id/rotate',
    describeRoute({
      operationId: 'rotate_photo',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PhotoResultSchema)) },
          },
          description: 'Photo rotated.',
        },
        '400': { description: 'Invalid photo.' },
        '403': { description: "The user doesn't have permission to rotate the photo." },
        '404': { description: 'Photo not found.' },
      },
      summary: 'Rotate a photo',
      tags: ['photos'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ photo_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          degrees: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          device_pixel_ratio: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
