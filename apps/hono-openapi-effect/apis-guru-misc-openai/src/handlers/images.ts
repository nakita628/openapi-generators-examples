import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { CreateImageRequestSchema, ImagesResponseSchema } from '../components'

export const imagesHandler = new Hono()
  .post(
    '/images/edits',
    describeRoute({
      operationId: 'createImageEdit',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ImagesResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Creates an edited or extended image given an original image and a prompt.',
      tags: ['OpenAI'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          image: Schema.instanceOf(File).annotate({
            description:
              'The image to edit. Must be a valid PNG file, less than 4MB, and square. If mask is not provided, image must have transparency, which will be used as the mask.',
          }),
          mask: Schema.optionalKey(
            Schema.instanceOf(File).annotate({
              description:
                'An additional image whose fully transparent areas (e.g. where alpha is zero) indicate where `image` should be edited. Must be a valid PNG file, less than 4MB, and have the same dimensions as `image`.',
            }),
          ),
          n: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.NullOr(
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
                  .check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(1),
                    Schema.isLessThanOrEqualTo(10),
                  ),
              ),
            ),
          )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
            .annotate({
              description: 'The number of images to generate. Must be between 1 and 10.',
              jsonSchemaExamples: [1],
            }),
          prompt: Schema.String.annotate({
            description:
              'A text description of the desired image(s). The maximum length is 1000 characters.',
            jsonSchemaExamples: ['A cute baby sea otter wearing a beret'],
          }),
          response_format: Schema.NullOr(Schema.Literals(['url', 'b64_json']))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('url')))
            .annotate({
              description:
                'The format in which the generated images are returned. Must be one of `url` or `b64_json`.',
              jsonSchemaExamples: ['url'],
            }),
          size: Schema.NullOr(Schema.Literals(['256x256', '512x512', '1024x1024']))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('1024x1024')))
            .annotate({
              description:
                'The size of the generated images. Must be one of `256x256`, `512x512`, or `1024x1024`.',
              jsonSchemaExamples: ['1024x1024'],
            }),
          user: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A unique identifier representing your end-user, which can help OpenAI to monitor and detect abuse. [Learn more](/docs/guides/safety-best-practices/end-user-ids).\n',
              jsonSchemaExamples: ['user-1234'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/images/generations',
    describeRoute({
      operationId: 'createImage',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ImagesResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Creates an image given a prompt.',
      tags: ['OpenAI'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateImageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/images/variations',
    describeRoute({
      operationId: 'createImageVariation',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ImagesResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Creates a variation of a given image.',
      tags: ['OpenAI'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          image: Schema.instanceOf(File).annotate({
            description:
              'The image to use as the basis for the variation(s). Must be a valid PNG file, less than 4MB, and square.',
          }),
          n: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.NullOr(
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
                  .check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(1),
                    Schema.isLessThanOrEqualTo(10),
                  ),
              ),
            ),
          )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
            .annotate({
              description: 'The number of images to generate. Must be between 1 and 10.',
              jsonSchemaExamples: [1],
            }),
          response_format: Schema.NullOr(Schema.Literals(['url', 'b64_json']))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('url')))
            .annotate({
              description:
                'The format in which the generated images are returned. Must be one of `url` or `b64_json`.',
              jsonSchemaExamples: ['url'],
            }),
          size: Schema.NullOr(Schema.Literals(['256x256', '512x512', '1024x1024']))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('1024x1024')))
            .annotate({
              description:
                'The size of the generated images. Must be one of `256x256`, `512x512`, or `1024x1024`.',
              jsonSchemaExamples: ['1024x1024'],
            }),
          user: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A unique identifier representing your end-user, which can help OpenAI to monitor and detect abuse. [Learn more](/docs/guides/safety-best-practices/end-user-ids).\n',
              jsonSchemaExamples: ['user-1234'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
