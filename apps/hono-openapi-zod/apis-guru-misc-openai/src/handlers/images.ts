import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        image: z
          .file()
          .meta({
            description:
              'The image to edit. Must be a valid PNG file, less than 4MB, and square. If mask is not provided, image must have transparency, which will be used as the mask.',
          }),
        mask: z
          .file()
          .meta({
            description:
              'An additional image whose fully transparent areas (e.g. where alpha is zero) indicate where `image` should be edited. Must be a valid PNG file, less than 4MB, and have the same dimensions as `image`.',
          })
          .exactOptional(),
        n: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(10),
              )
              .nullable()
              .default(1)
              .meta({
                description: 'The number of images to generate. Must be between 1 and 10.',
                examples: [1],
              }),
          )
          .exactOptional(),
        prompt: z
          .string()
          .meta({
            description:
              'A text description of the desired image(s). The maximum length is 1000 characters.',
            examples: ['A cute baby sea otter wearing a beret'],
          }),
        response_format: z
          .enum(['url', 'b64_json'])
          .nullable()
          .default('url')
          .meta({
            description:
              'The format in which the generated images are returned. Must be one of `url` or `b64_json`.',
            examples: ['url'],
          })
          .exactOptional(),
        size: z
          .enum(['256x256', '512x512', '1024x1024'])
          .nullable()
          .default('1024x1024')
          .meta({
            description:
              'The size of the generated images. Must be one of `256x256`, `512x512`, or `1024x1024`.',
            examples: ['1024x1024'],
          })
          .exactOptional(),
        user: z
          .string()
          .meta({
            description:
              'A unique identifier representing your end-user, which can help OpenAI to monitor and detect abuse. [Learn more](/docs/guides/safety-best-practices/end-user-ids).\n',
            examples: ['user-1234'],
          })
          .exactOptional(),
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
      z.object({
        image: z
          .file()
          .meta({
            description:
              'The image to use as the basis for the variation(s). Must be a valid PNG file, less than 4MB, and square.',
          }),
        n: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(10),
              )
              .nullable()
              .default(1)
              .meta({
                description: 'The number of images to generate. Must be between 1 and 10.',
                examples: [1],
              }),
          )
          .exactOptional(),
        response_format: z
          .enum(['url', 'b64_json'])
          .nullable()
          .default('url')
          .meta({
            description:
              'The format in which the generated images are returned. Must be one of `url` or `b64_json`.',
            examples: ['url'],
          })
          .exactOptional(),
        size: z
          .enum(['256x256', '512x512', '1024x1024'])
          .nullable()
          .default('1024x1024')
          .meta({
            description:
              'The size of the generated images. Must be one of `256x256`, `512x512`, or `1024x1024`.',
            examples: ['1024x1024'],
          })
          .exactOptional(),
        user: z
          .string()
          .meta({
            description:
              'A unique identifier representing your end-user, which can help OpenAI to monitor and detect abuse. [Learn more](/docs/guides/safety-best-practices/end-user-ids).\n',
            examples: ['user-1234'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
