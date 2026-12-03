import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        image: type('File').describe(
          'The image to edit. Must be a valid PNG file, less than 4MB, and square. If mask is not provided, image must have transparency, which will be used as the mask.',
        ),
        'mask?': type('File').describe(
          'An additional image whose fully transparent areas (e.g. where alpha is zero) indicate where `image` should be edited. Must be a valid PNG file, less than 4MB, and have the same dimensions as `image`.',
        ),
        'n?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 10'),
          )
            .or('null')
            .describe('The number of images to generate. Must be between 1 and 10.'),
        ),
        prompt: type('string').describe(
          'A text description of the desired image(s). The maximum length is 1000 characters.',
        ),
        'response_format?': type("'url' | 'b64_json' | null").describe(
          'The format in which the generated images are returned. Must be one of `url` or `b64_json`.',
        ),
        'size?': type("'256x256' | '512x512' | '1024x1024' | null").describe(
          'The size of the generated images. Must be one of `256x256`, `512x512`, or `1024x1024`.',
        ),
        'user?': type('string').describe(
          'A unique identifier representing your end-user, which can help OpenAI to monitor and detect abuse. [Learn more](/docs/guides/safety-best-practices/end-user-ids).\n',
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
      type({
        image: type('File').describe(
          'The image to use as the basis for the variation(s). Must be a valid PNG file, less than 4MB, and square.',
        ),
        'n?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 10'),
          )
            .or('null')
            .describe('The number of images to generate. Must be between 1 and 10.'),
        ),
        'response_format?': type("'url' | 'b64_json' | null").describe(
          'The format in which the generated images are returned. Must be one of `url` or `b64_json`.',
        ),
        'size?': type("'256x256' | '512x512' | '1024x1024' | null").describe(
          'The size of the generated images. Must be one of `256x256`, `512x512`, or `1024x1024`.',
        ),
        'user?': type('string').describe(
          'A unique identifier representing your end-user, which can help OpenAI to monitor and detect abuse. [Learn more](/docs/guides/safety-best-practices/end-user-ids).\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
