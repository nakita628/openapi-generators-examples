import { t, type UnwrapSchema } from 'elysia'

export const ImagesModel = {
  createImageEditBody: t.Form({
    image: t.File({
      description:
        'The image to edit. Must be a valid PNG file, less than 4MB, and square. If mask is not provided, image must have transparency, which will be used as the mask.',
    }),
    mask: t.Optional(
      t.File({
        description:
          'An additional image whose fully transparent areas (e.g. where alpha is zero) indicate where `image` should be edited. Must be a valid PNG file, less than 4MB, and have the same dimensions as `image`.',
      }),
    ),
    n: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                minimum: 1,
                maximum: 10,
                example: 1,
                description: 'The number of images to generate. Must be between 1 and 10.',
                default: 1,
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    prompt: t.String({
      example: 'A cute baby sea otter wearing a beret',
      description:
        'A text description of the desired image(s). The maximum length is 1000 characters.',
    }),
    response_format: t.Optional(
      t.Union([
        t.UnionEnum(['url', 'b64_json'], {
          example: 'url',
          description:
            'The format in which the generated images are returned. Must be one of `url` or `b64_json`.',
          default: 'url',
        }),
        t.Null(),
      ]),
    ),
    size: t.Optional(
      t.Union([
        t.UnionEnum(['256x256', '512x512', '1024x1024'], {
          example: '1024x1024',
          description:
            'The size of the generated images. Must be one of `256x256`, `512x512`, or `1024x1024`.',
          default: '1024x1024',
        }),
        t.Null(),
      ]),
    ),
    user: t.Optional(
      t.String({
        example: 'user-1234',
        description:
          'A unique identifier representing your end-user, which can help OpenAI to monitor and detect abuse. [Learn more](/docs/guides/safety-best-practices/end-user-ids).\n',
      }),
    ),
  }),
  createImageVariationBody: t.Form({
    image: t.File({
      description:
        'The image to use as the basis for the variation(s). Must be a valid PNG file, less than 4MB, and square.',
    }),
    n: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                minimum: 1,
                maximum: 10,
                example: 1,
                description: 'The number of images to generate. Must be between 1 and 10.',
                default: 1,
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    response_format: t.Optional(
      t.Union([
        t.UnionEnum(['url', 'b64_json'], {
          example: 'url',
          description:
            'The format in which the generated images are returned. Must be one of `url` or `b64_json`.',
          default: 'url',
        }),
        t.Null(),
      ]),
    ),
    size: t.Optional(
      t.Union([
        t.UnionEnum(['256x256', '512x512', '1024x1024'], {
          example: '1024x1024',
          description:
            'The size of the generated images. Must be one of `256x256`, `512x512`, or `1024x1024`.',
          default: '1024x1024',
        }),
        t.Null(),
      ]),
    ),
    user: t.Optional(
      t.String({
        example: 'user-1234',
        description:
          'A unique identifier representing your end-user, which can help OpenAI to monitor and detect abuse. [Learn more](/docs/guides/safety-best-practices/end-user-ids).\n',
      }),
    ),
  }),
} as const

export type ImagesModel = { [k in keyof typeof ImagesModel]: UnwrapSchema<(typeof ImagesModel)[k]> }
