import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { MediaSchema } from '../components'

export const idHandler = new Hono()
  .delete(
    '/:id',
    describeRoute({
      description: 'Delete a previously created media item by ID.',
      operationId: 'delete-a-media-item',
      responses: { '204': { description: 'Successfully deleted' } },
      summary: 'Delete a media item',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:id/info',
    describeRoute({
      description: 'Retrieve information about a single media item',
      operationId: 'retrieve-a-media-item',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MediaSchema)) },
          },
          description: 'Successfully retrieved',
        },
      },
      summary: 'Retrieve a media item',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:id/info',
    describeRoute({
      description: 'Update a previously created media item by ID.',
      operationId: 'update-a-media-item',
      responses: { '204': { description: 'Successfully updated' } },
      summary: 'Update a media item',
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A description of the media file.',
              jsonSchemaExamples: ['This is a very important recording. Do not delete.'],
            }),
          ),
          max_downloads_allowed: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description:
                  'The maximum number of times the file may be downloaded. Unlimited when not provided.',
                jsonSchemaExamples: [100],
              }),
          ),
          metadata_primary: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A string containing metadata about the media file.',
              jsonSchemaExamples: ['foo,bar'],
            }),
          ),
          metadata_secondary: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A string containing further metadata about the media file.',
              jsonSchemaExamples: ['123'],
            }),
          ),
          mime_type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The MIME type of the media file.',
              jsonSchemaExamples: ['audio/vnd.wave'],
            }),
          ),
          public: Schema.optionalKey(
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
              .annotate({
                description: 'Whether the item is publicly available without authentication.',
                jsonSchemaExamples: [true],
              }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A string containing a title for the media file.',
              jsonSchemaExamples: ['Very important recording'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
