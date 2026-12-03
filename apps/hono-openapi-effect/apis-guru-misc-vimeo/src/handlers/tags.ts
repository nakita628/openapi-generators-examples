import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { LegacyErrorSchema, TagSchema, VideoSchema } from '../components'

export const tagsHandler = new Hono()
  .get(
    '/tags/:word',
    describeRoute({
      operationId: 'get_tag',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.tag+json': {
              schema: resolver(Schema.toStandardSchemaV1(TagSchema)),
            },
          },
          description: 'The tag was returned.',
        },
      },
      summary: 'Get a specific tag',
      tags: ['Tags\\Essentials'],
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
      operationId: 'get_videos_with_tag',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(VideoSchema))),
            },
          },
          description: 'The videos were returned.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such tag exists.',
        },
      },
      summary: 'Get all the videos with a specific tag',
      tags: ['Videos\\Tags'],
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
