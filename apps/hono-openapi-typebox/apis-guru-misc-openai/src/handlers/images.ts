import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CreateImageRequestSchema, ImagesResponseSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const imagesHandler = new Hono()
  .post(
    '/images/edits',
    describeRoute({
      operationId: 'createImageEdit',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ImagesResponseSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Creates an edited or extended image given an original image and a prompt.',
      tags: ['OpenAI'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          image: Type.String({
            description:
              'The image to edit. Must be a valid PNG file, less than 4MB, and square. If mask is not provided, image must have transparency, which will be used as the mask.',
          }),
          mask: Type.Optional(
            Type.String({
              description:
                'An additional image whose fully transparent areas (e.g. where alpha is zero) indicate where `image` should be edited. Must be a valid PNG file, less than 4MB, and have the same dimensions as `image`.',
            }),
          ),
          n: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 1,
                    () => 'must be >= 1',
                  ),
                  (value) => Number(value) <= 10,
                  () => 'must be <= 10',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          prompt: Type.String({
            description:
              'A text description of the desired image(s). The maximum length is 1000 characters.',
            examples: ['A cute baby sea otter wearing a beret'],
          }),
          response_format: Type.Optional(
            Type.Union([
              Type.Union([Type.Literal('url'), Type.Literal('b64_json')], {
                description:
                  'The format in which the generated images are returned. Must be one of `url` or `b64_json`.',
                examples: ['url'],
                default: 'url',
              }),
              Type.Null(),
            ]),
          ),
          size: Type.Optional(
            Type.Union([
              Type.Union(
                [Type.Literal('256x256'), Type.Literal('512x512'), Type.Literal('1024x1024')],
                {
                  description:
                    'The size of the generated images. Must be one of `256x256`, `512x512`, or `1024x1024`.',
                  examples: ['1024x1024'],
                  default: '1024x1024',
                },
              ),
              Type.Null(),
            ]),
          ),
          user: Type.Optional(
            Type.String({
              description:
                'A unique identifier representing your end-user, which can help OpenAI to monitor and detect abuse. [Learn more](/docs/guides/safety-best-practices/end-user-ids).\n',
              examples: ['user-1234'],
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
            'application/json': { schema: resolver(toStandardSchemaV1(ImagesResponseSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Creates an image given a prompt.',
      tags: ['OpenAI'],
    }),
    validator('json', toStandardSchemaV1(CreateImageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/images/variations',
    describeRoute({
      operationId: 'createImageVariation',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ImagesResponseSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Creates a variation of a given image.',
      tags: ['OpenAI'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          image: Type.String({
            description:
              'The image to use as the basis for the variation(s). Must be a valid PNG file, less than 4MB, and square.',
          }),
          n: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 1,
                    () => 'must be >= 1',
                  ),
                  (value) => Number(value) <= 10,
                  () => 'must be <= 10',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          response_format: Type.Optional(
            Type.Union([
              Type.Union([Type.Literal('url'), Type.Literal('b64_json')], {
                description:
                  'The format in which the generated images are returned. Must be one of `url` or `b64_json`.',
                examples: ['url'],
                default: 'url',
              }),
              Type.Null(),
            ]),
          ),
          size: Type.Optional(
            Type.Union([
              Type.Union(
                [Type.Literal('256x256'), Type.Literal('512x512'), Type.Literal('1024x1024')],
                {
                  description:
                    'The size of the generated images. Must be one of `256x256`, `512x512`, or `1024x1024`.',
                  examples: ['1024x1024'],
                  default: '1024x1024',
                },
              ),
              Type.Null(),
            ]),
          ),
          user: Type.Optional(
            Type.String({
              description:
                'A unique identifier representing your end-user, which can help OpenAI to monitor and detect abuse. [Learn more](/docs/guides/safety-best-practices/end-user-ids).\n',
              examples: ['user-1234'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
