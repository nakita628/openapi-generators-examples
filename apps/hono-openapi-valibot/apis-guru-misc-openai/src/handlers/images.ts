import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { CreateImageRequestSchema, ImagesResponseSchema } from '../components'

export const imagesHandler = new Hono()
  .post(
    '/images/edits',
    describeRoute({
      operationId: 'createImageEdit',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ImagesResponseSchema) } },
          description: 'OK',
        },
      },
      summary: 'Creates an edited or extended image given an original image and a prompt.',
      tags: ['OpenAI'],
    }),
    validator(
      'form',
      v.object({
        image: v.pipe(
          v.file(),
          v.description(
            'The image to edit. Must be a valid PNG file, less than 4MB, and square. If mask is not provided, image must have transparency, which will be used as the mask.',
          ),
        ),
        mask: v.optional(
          v.pipe(
            v.file(),
            v.description(
              'An additional image whose fully transparent areas (e.g. where alpha is zero) indicate where `image` should be edited. Must be a valid PNG file, less than 4MB, and have the same dimensions as `image`.',
            ),
          ),
        ),
        n: v.pipe(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 10 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(10),
                ),
              ),
            ),
            '1',
          ),
          v.description('The number of images to generate. Must be between 1 and 10.'),
          v.metadata({ examples: [1], default: 1 }),
        ),
        prompt: v.pipe(
          v.string(),
          v.description(
            'A text description of the desired image(s). The maximum length is 1000 characters.',
          ),
          v.metadata({ examples: ['A cute baby sea otter wearing a beret'] }),
        ),
        response_format: v.pipe(
          v.optional(v.nullable(v.picklist(['url', 'b64_json'])), 'url'),
          v.description(
            'The format in which the generated images are returned. Must be one of `url` or `b64_json`.',
          ),
          v.metadata({ examples: ['url'] }),
        ),
        size: v.pipe(
          v.optional(v.nullable(v.picklist(['256x256', '512x512', '1024x1024'])), '1024x1024'),
          v.description(
            'The size of the generated images. Must be one of `256x256`, `512x512`, or `1024x1024`.',
          ),
          v.metadata({ examples: ['1024x1024'] }),
        ),
        user: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A unique identifier representing your end-user, which can help OpenAI to monitor and detect abuse. [Learn more](/docs/guides/safety-best-practices/end-user-ids).\n',
            ),
            v.metadata({ examples: ['user-1234'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/images/generations',
    describeRoute({
      operationId: 'createImage',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ImagesResponseSchema) } },
          description: 'OK',
        },
      },
      summary: 'Creates an image given a prompt.',
      tags: ['OpenAI'],
    }),
    validator('json', CreateImageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/images/variations',
    describeRoute({
      operationId: 'createImageVariation',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ImagesResponseSchema) } },
          description: 'OK',
        },
      },
      summary: 'Creates a variation of a given image.',
      tags: ['OpenAI'],
    }),
    validator(
      'form',
      v.object({
        image: v.pipe(
          v.file(),
          v.description(
            'The image to use as the basis for the variation(s). Must be a valid PNG file, less than 4MB, and square.',
          ),
        ),
        n: v.pipe(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 10 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(10),
                ),
              ),
            ),
            '1',
          ),
          v.description('The number of images to generate. Must be between 1 and 10.'),
          v.metadata({ examples: [1], default: 1 }),
        ),
        response_format: v.pipe(
          v.optional(v.nullable(v.picklist(['url', 'b64_json'])), 'url'),
          v.description(
            'The format in which the generated images are returned. Must be one of `url` or `b64_json`.',
          ),
          v.metadata({ examples: ['url'] }),
        ),
        size: v.pipe(
          v.optional(v.nullable(v.picklist(['256x256', '512x512', '1024x1024'])), '1024x1024'),
          v.description(
            'The size of the generated images. Must be one of `256x256`, `512x512`, or `1024x1024`.',
          ),
          v.metadata({ examples: ['1024x1024'] }),
        ),
        user: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A unique identifier representing your end-user, which can help OpenAI to monitor and detect abuse. [Learn more](/docs/guides/safety-best-practices/end-user-ids).\n',
            ),
            v.metadata({ examples: ['user-1234'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
