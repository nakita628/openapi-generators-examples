import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AuthFailedSchema,
  RateLimitSchema,
  RemoveBgJsonSchema,
  RemoveBgJsonResponseSchema,
} from '../components'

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

export const removebgHandler = new Hono().post(
  '/removebg',
  describeRoute({
    description:
      'Removes the background of a JPG/PNG image.\n\n* File size: up to 12 MB\n* Image source: File upload (binary or as base64 encoded string) or download from URL\n* Image Content: Any photo with a foreground [(e.g. people, products, animals, cars, etc.)](/supported-images)\n* Output resolutions available: Preview (up to 0.25 megapixels), Full (up to 25 megapixels)\n\nRequires either an API Key to be provided in the `X-API-Key` request header or an OAuth 2.0 access token to be provided in the `Authorization` request header.\n',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(RemoveBgJsonResponseSchema)) },
          'image/*': {
            schema: resolver(
              toStandardSchemaV1(Type.String({ examples: ['(binary image data)'] })),
            ),
          },
        },
        description: 'Image background removed',
        headers: {
          'X-Credits-Charged': {
            description: 'Amount of credits charged for this call',
            schema: { format: 'float', type: 'number' },
          },
          'X-Foreground-Height': {
            description:
              'Height of the foreground image. In case the input image resolution is higher than the limit (> 25 megapixels) this value is expressed with respect to the input image resolution.',
            schema: { type: 'integer' },
          },
          'X-Foreground-Left': {
            description:
              'Left position of the foreground image along the horizontal axis. In case the input image resolution is higher than the limit (> 25 megapixels) this value is expressed with respect to the input image resolution.',
            schema: { type: 'integer' },
          },
          'X-Foreground-Top': {
            description:
              'Top position of the foreground image along the vertical axis. In case the input image resolution is higher than the limit (> 25 megapixels) this value is expressed with respect to the input image resolution.',
            schema: { type: 'integer' },
          },
          'X-Foreground-Width': {
            description:
              'Width of the foreground image. In case the input image resolution is higher than the limit (> 25 megapixels) this value is expressed with respect to the input image resolution.',
            schema: { type: 'integer' },
          },
          'X-Height': { description: 'Height of the result image', schema: { type: 'integer' } },
          'X-Type': {
            description:
              'Detected foreground type (How specific this classification is depends on the type_level parameter sent in the request)',
            schema: {
              enum: [
                'person',
                'product',
                'animal',
                'car',
                'car_interior',
                'car_part',
                'transportation',
                'graphics',
                'other',
              ],
              type: 'string',
            },
          },
          'X-Width': { description: 'Width of the result image', schema: { type: 'integer' } },
        },
      },
      '400': {
        content: {
          '*/*': {
            examples: {
              failed_bg_download: {
                value: {
                  errors: [
                    {
                      code: 'failed_bg_download',
                      title:
                        'Failed to download background image from given image_url: https://unsplash.com/',
                    },
                  ],
                },
              },
              failed_image_download: {
                value: {
                  errors: [
                    {
                      code: 'failed_image_download',
                      title: 'Failed to download image from given image_url: https://unsplash.com/',
                    },
                  ],
                },
              },
              failed_to_read_image: {
                value: {
                  errors: [
                    {
                      code: 'failed_to_read_image',
                      title: 'There was an error reading the image.',
                    },
                  ],
                },
              },
              file_too_large: {
                value: {
                  errors: [
                    {
                      code: 'file_too_large',
                      detail: 'File exceeds limit of 12MB',
                      title: 'File too large',
                    },
                  ],
                },
              },
              invalid_bg_color: {
                value: {
                  errors: [{ code: 'invalid_bg_color', title: 'Invalid bg_color parameter given' }],
                },
              },
              invalid_bg_image_url: {
                value: {
                  errors: [
                    {
                      code: 'invalid_bg_image_url',
                      title: 'Invalid bg_image_url: Please provide a valid URL.',
                    },
                  ],
                },
              },
              invalid_channels: {
                value: {
                  errors: [
                    { code: 'invalid_channels', title: "Invalid value for parameter 'channels'" },
                  ],
                },
              },
              invalid_crop_margin: {
                value: {
                  errors: [
                    { code: 'invalid_crop_margin', title: 'Invalid crop_margin parameter given' },
                  ],
                },
              },
              invalid_dimensions: {
                value: {
                  errors: [
                    {
                      code: 'invalid_dimensions',
                      detail: 'The dimensions of the given image could not be read.',
                      title: 'Failed to read image dimensions',
                    },
                  ],
                },
              },
              invalid_file_type: {
                value: {
                  errors: [
                    {
                      code: 'invalid_file_type',
                      detail: 'Expected jpg/png, received mp4',
                      title: 'Invalid file type',
                    },
                  ],
                },
              },
              invalid_format: {
                value: {
                  errors: [{ code: 'invalid_format', title: 'Invalid format parameter given' }],
                },
              },
              invalid_image_url: {
                value: {
                  errors: [
                    {
                      code: 'invalid_image_url',
                      title: 'Invalid image_url: Please provide a valid URL.',
                    },
                  ],
                },
              },
              invalid_position: {
                value: {
                  errors: [{ code: 'invalid_position', title: 'Invalid position parameter given' }],
                },
              },
              invalid_roi: {
                value: { errors: [{ code: 'invalid_roi', title: 'Invalid roi parameter given' }] },
              },
              invalid_scale: {
                value: {
                  errors: [{ code: 'invalid_scale', title: 'Invalid scale parameter given' }],
                },
              },
              invalid_semitransparency: {
                value: {
                  errors: [
                    {
                      code: 'invalid_semitransparency',
                      title: 'Invalid semitransparency parameter given',
                    },
                  ],
                },
              },
              invalid_size: {
                value: {
                  errors: [{ code: 'invalid_size', title: "Invalid value for parameter 'size'" }],
                },
              },
              missing_source: {
                value: {
                  errors: [
                    {
                      code: 'missing_source',
                      detail:
                        'Please provide the source image in the image_url, image_file or image_file_b64 parameter.',
                      title: 'No image given',
                    },
                  ],
                },
              },
              multiple_bg_sources: {
                value: {
                  errors: [
                    {
                      code: 'multiple_bg_sources',
                      title:
                        'Multiple background sources given: Please provide either the bg_color, the bg_image_url or the bg_image_file parameter.',
                    },
                  ],
                },
              },
              multiple_sources: {
                value: {
                  errors: [
                    {
                      code: 'multiple_sources',
                      title:
                        'Multiple image sources given: Please provide either the image_url, image_file or image_file_b64 parameter.',
                    },
                  ],
                },
              },
              resolution_too_high: {
                value: {
                  errors: [
                    {
                      code: 'resolution_too_high',
                      detail:
                        'Input image has 60 megapixels, maximum supported input resolution is 50 megapixels',
                      title: 'Image resolution too high',
                    },
                  ],
                },
              },
              roi_exceeds_bounds: {
                value: {
                  errors: [
                    {
                      code: 'roi_exceeds_bounds',
                      detail:
                        'The given roi parameter defines a region that exceeds the image bounds',
                      title: 'ROI exceeds image bounds',
                    },
                  ],
                },
              },
              roi_region_empty: {
                value: {
                  errors: [
                    {
                      code: 'roi_region_empty',
                      detail: 'The given roi parameter defines an empty region',
                      title: 'ROI region is empty',
                    },
                  ],
                },
              },
              unknown_foreground: {
                value: {
                  errors: [
                    {
                      code: 'unknown_foreground',
                      title:
                        'Could not identify foreground in image. For details and recommendations see https://www.remove.bg/supported-images.',
                    },
                  ],
                },
              },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  errors: Type.Optional(
                    Type.Array(
                      Type.Object({
                        code: Type.Optional(
                          Type.String({ description: 'Error code', examples: ['file_too_large'] }),
                        ),
                        detail: Type.Optional(
                          Type.String({
                            description: 'Detailed description of the error',
                            examples: ['File exceeds limit of 12MB'],
                          }),
                        ),
                        title: Type.Optional(
                          Type.String({
                            description: 'Error message',
                            examples: ['File too large'],
                          }),
                        ),
                      }),
                    ),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'Error: Invalid parameters or input file unprocessable (no credits charged)',
      },
      '402': {
        content: {
          '*/*': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  errors: Type.Optional(
                    Type.Array(
                      Type.Object({
                        title: Type.Optional(
                          Type.String({
                            description: 'Error message',
                            examples: ['Insufficient credits'],
                          }),
                        ),
                      }),
                    ),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'Error: Insufficient credits (no credits charged)',
      },
      '403': {
        content: { '*/*': { schema: resolver(toStandardSchemaV1(AuthFailedSchema)) } },
        description: 'Error: Authentication failed (no credits charged)',
      },
      '429': {
        content: { '*/*': { schema: resolver(toStandardSchemaV1(RateLimitSchema)) } },
        description: 'Error: Rate limit exceeded (no credits charged)',
      },
    },
    summary: 'Remove the background of an image',
    tags: ['Background Removal'],
  }),
  validator('json', toStandardSchemaV1(RemoveBgJsonSchema)),
  validator(
    'form',
    toStandardSchemaV1(
      Type.Object({
        add_shadow: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        bg_color: Type.Optional(
          Type.String({
            description:
              'Adds a solid color background. Can be a hex color code (e.g. 81d4fa, fff) or a color name (e.g. green). For semi-transparency, 4-/8-digit hex codes are also supported (e.g. 81d4fa77). (If this parameter is present, the other bg_ parameters must be empty.)\n',
            examples: [''],
          }),
        ),
        bg_image_url: Type.Optional(
          Type.String({
            description:
              'Adds a background image from a URL. The image is centered and resized to fill the canvas while preserving the aspect ratio, unless it already has the exact same dimensions as the foreground image. (If this parameter is present, the other bg_ parameters must be empty.)',
            examples: [''],
          }),
        ),
        channels: Type.Optional(
          Type.Union([Type.Literal('rgba'), Type.Literal('alpha')], {
            description:
              'Request either the finalized image ("rgba", default) or an alpha mask ("alpha"). Note: Since remove.bg also applies RGB color corrections on edges, using only the alpha mask often leads to a lower final image quality. Therefore "rgba" is recommended.\n',
            default: 'rgba',
          }),
        ),
        crop: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        crop_margin: Type.Optional(
          Type.String({
            description:
              'Adds a margin around the cropped subject (default: 0). Can be an absolute value (e.g. "30px") or relative to the subject size (e.g. "10%"). Can be a single value (all sides), two values (top/bottom and left/right) or four values (top, right, bottom, left). This parameter only has an effect when "crop=true". The maximum margin that can be added on each side is 50% of the subject dimensions or 500 pixels.\n',
            default: '0',
          }),
        ),
        format: Type.Optional(
          Type.Union(
            [Type.Literal('auto'), Type.Literal('png'), Type.Literal('jpg'), Type.Literal('zip')],
            {
              description:
                'Result image format:\n"auto" = Use PNG format if transparent regions exist, otherwise use JPG format (default),\n"png" = PNG format with alpha transparency,\n"jpg" = JPG format, no transparency,\n"zip" = ZIP format, contains color image and alpha matte image, supports transparency (recommended).\n',
              default: 'auto',
            },
          ),
        ),
        image_file_b64: Type.Optional(
          Type.String({
            description:
              'Source image file (base64-encoded string). (If this parameter is present, the other image source parameters must be empty.)',
            examples: [''],
          }),
        ),
        image_url: Type.Optional(
          Type.String({
            description:
              'Source image URL. (If this parameter is present, the other image source parameters must be empty.)',
            examples: ['https://www.remove.bg/example-hd.jpg'],
          }),
        ),
        position: Type.Optional(
          Type.String({
            description:
              'Positions the subject within the image canvas. Can be "original" (default unless "scale" is given), "center" (default when "scale" is given) or a value from "0%" to "100%" (both horizontal and vertical) or two values (horizontal, vertical).\n',
            default: 'original',
          }),
        ),
        roi: Type.Optional(
          Type.String({
            description:
              'Region of interest: Only contents of this rectangular region can be detected as foreground. Everything outside is considered background and will be removed. The rectangle is defined as two x/y coordinates in the format "x1 y1 x2 y2". The coordinates can be in absolute pixels (suffix \'px\') or relative to the width/height of the image (suffix \'%\'). By default, the whole image is the region of interest ("0% 0% 100% 100%").\n',
            default: '0% 0% 100% 100%',
          }),
        ),
        scale: Type.Optional(
          Type.String({
            description:
              'Scales the subject relative to the total image size. Can be any value from "10%" to "100%", or "original" (default). Scaling the subject implies "position=center" (unless specified otherwise).\n',
            default: 'original',
          }),
        ),
        semitransparency: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        size: Type.Optional(
          Type.Union([Type.Literal('preview'), Type.Literal('full'), Type.Literal('auto')], {
            description:
              'Maximum output image resolution:\n"preview" (default) = Resize image to 0.25 megapixels (e.g. 625×400 pixels) – 0.25 credits per image,\n"full" = Use original image resolution, up to 25 megapixels (e.g. 6250x4000) with formats ZIP or JPG, or up to 10 megapixels (e.g. 4000x2500) with PNG – 1 credit per image),\n"auto" = Use highest available resolution (based on image size and available credits).\n\nFor backwards-compatibility this parameter also accepts the values "medium" (up to 1.5 megapixels) and "hd" (up to 4 megapixels) for 1 credit per image. The value "full" is also available under the name "4k" and the value "preview" is aliased as "small" and "regular".\n',
            default: 'preview',
          }),
        ),
        type: Type.Optional(
          Type.Union(
            [
              Type.Literal('auto'),
              Type.Literal('person'),
              Type.Literal('product'),
              Type.Literal('car'),
            ],
            {
              description:
                'Foreground type:\n"auto" = Automatically detect kind of foreground,\n"person" = Use person(s) as foreground,\n"product" = Use product(s) as foreground.\n"car" = Use car as foreground,\n',
              default: 'auto',
            },
          ),
        ),
        type_level: Type.Optional(
          Type.Union(
            [Type.Literal('none'), Type.Literal(1), Type.Literal(2), Type.Literal('latest')],
            {
              description:
                'Classification level of the detected foreground type:\n"none" = No classification (X-Type Header won\'t bet set on the response)\n"1" = Use coarse classification classes: [person, product, animal, car, other]\n"2" = Use more specific classification classes: [person, product, animal, car, car_interior, car_part, transportation, graphics, other]\n"latest" = Always use the latest classification classes available\n',
              default: 1,
            },
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
