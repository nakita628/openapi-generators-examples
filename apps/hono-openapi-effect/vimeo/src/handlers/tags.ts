import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { LegacyErrorSchema, TagSchema, VideoSchema } from '../components'

export const tagsHandler = new Hono()
  .get(
    '/tags/:word',
    describeRoute({
      summary: 'Get a specific tag',
      description: 'This method gets a specific tag from all available tags.',
      operationId: 'get_tag',
      tags: ['Tags\\Essentials'],
      responses: {
        '200': {
          description: 'The tag was returned.',
          content: {
            'application/vnd.vimeo.tag+json': {
              schema: resolver(Schema.toStandardSchemaV1(TagSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ word: Schema.String.annotate({ jsonSchemaExamples: ['awesome'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tags/:word/videos',
    describeRoute({
      summary: 'Get all the videos with a specific tag',
      description: 'This method returns all the videos associated with the specified tag.',
      operationId: 'get_videos_with_tag',
      tags: ['Videos\\Tags'],
      responses: {
        '200': {
          description: 'The videos were returned.',
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(VideoSchema))),
            },
          },
        },
        '404': {
          description: 'No such tag exists.',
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
        Schema.Struct({ word: Schema.String.annotate({ jsonSchemaExamples: ['awesome'] }) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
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
          sort: Schema.optionalKey(Schema.Literals(['created_time', 'duration', 'name'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
