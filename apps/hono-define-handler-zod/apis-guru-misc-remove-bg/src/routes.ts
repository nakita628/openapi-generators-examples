import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AuthFailedSchema = z.object({
  errors: z
    .array(
      z.object({
        title: z
          .string()
          .meta({ description: 'Error message', examples: ['Missing API Key'] })
          .exactOptional(),
      }),
    )
    .exactOptional(),
})

export type AuthFailed = z.infer<typeof AuthFailedSchema>

export const ImprovementProgramJsonSchema = z.object({
  image_file_b64: z
    .string()
    .meta({
      description:
        'Source image file (base64-encoded string). (If this parameter is present, the other image source parameters must be empty.)',
      examples: [''],
    })
    .exactOptional(),
  image_filename: z
    .string()
    .meta({
      description:
        'Filename of the image, if not provided it will be autodetected form the submitted data.',
      examples: ['car.jpg'],
    })
    .exactOptional(),
  image_url: z
    .string()
    .meta({
      description:
        'Source image URL. (If this parameter is present, the other image source parameters must be empty.)',
      examples: ['https://www.remove.bg/example-hd.jpg'],
    })
    .exactOptional(),
  tag: z
    .string()
    .meta({
      description: 'Images with the same tag are grouped together.',
      examples: ['batch_1_2020'],
    })
    .exactOptional(),
})

export type ImprovementProgramJson = z.infer<typeof ImprovementProgramJsonSchema>

export const ImprovementProgramJsonResponseSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'ID of the submitted image',
      examples: ['fe09820b-be79-4511-8836-679583529882'],
    })
    .exactOptional(),
})

export type ImprovementProgramJsonResponse = z.infer<typeof ImprovementProgramJsonResponseSchema>

export const ImprovementProgramMultipartSchema = z.object({
  image_file: z
    .file()
    .meta({
      description:
        'Source image file (binary). (If this parameter is present, the other image source parameters must be empty.)',
    })
    .exactOptional(),
  image_file_b64: z
    .string()
    .meta({
      description:
        'Source image file (base64-encoded string). (If this parameter is present, the other image source parameters must be empty.)',
      examples: [''],
    })
    .exactOptional(),
  image_filename: z
    .string()
    .meta({
      description:
        'Filename of the image, if not provided it will be autodetected form the submitted data.',
    })
    .exactOptional(),
  image_url: z
    .string()
    .meta({
      description:
        'Source image URL. (If this parameter is present, the other image source parameters must be empty.)',
      examples: ['https://www.remove.bg/example-hd.jpg'],
    })
    .exactOptional(),
  tag: z
    .string()
    .meta({ description: 'Images with the same tag are grouped together.' })
    .exactOptional(),
})

export type ImprovementProgramMultipart = z.infer<typeof ImprovementProgramMultipartSchema>

export const RateLimitSchema = z.object({
  errors: z
    .array(
      z.object({
        title: z
          .string()
          .meta({ description: 'Error message', examples: ['Rate limit exceeded'] })
          .exactOptional(),
      }),
    )
    .exactOptional(),
})

export type RateLimit = z.infer<typeof RateLimitSchema>

export const RemoveBgJsonSchema = z.object({
  add_shadow: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Whether to add an artificial shadow to the result (default: false). NOTE: Adding shadows is currently only supported for car photos. Other subjects are returned without shadow, even if set to true (this might change in the future).\n',
    })
    .exactOptional(),
  bg_color: z
    .string()
    .meta({
      description:
        'Adds a solid color background. Can be a hex color code (e.g. 81d4fa, fff) or a color name (e.g. green). For semi-transparency, 4-/8-digit hex codes are also supported (e.g. 81d4fa77). (If this parameter is present, the other bg_ parameters must be empty.)\n',
      examples: [''],
    })
    .exactOptional(),
  bg_image_url: z
    .string()
    .meta({
      description:
        'Adds a background image from a URL. The image is centered and resized to fill the canvas while preserving the aspect ratio, unless it already has the exact same dimensions as the foreground image. (If this parameter is present, the other bg_ parameters must be empty.)',
      examples: [''],
    })
    .exactOptional(),
  channels: z
    .enum(['rgba', 'alpha'])
    .default('rgba')
    .meta({
      description:
        'Request either the finalized image ("rgba", default) or an alpha mask ("alpha"). Note: Since remove.bg also applies RGB color corrections on edges, using only the alpha mask often leads to a lower final image quality. Therefore "rgba" is recommended.\n',
    })
    .exactOptional(),
  crop: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Whether to crop off all empty regions (default: false). Note that cropping has no effect on the amount of charged credits.\n',
    })
    .exactOptional(),
  crop_margin: z
    .string()
    .default('0')
    .meta({
      description:
        'Adds a margin around the cropped subject (default: 0). Can be an absolute value (e.g. "30px") or relative to the subject size (e.g. "10%"). Can be a single value (all sides), two values (top/bottom and left/right) or four values (top, right, bottom, left). This parameter only has an effect when "crop=true". The maximum margin that can be added on each side is 50% of the subject dimensions or 500 pixels.\n',
    })
    .exactOptional(),
  format: z
    .enum(['auto', 'png', 'jpg', 'zip'])
    .default('auto')
    .meta({
      description:
        'Result image format:\n"auto" = Use PNG format if transparent regions exist, otherwise use JPG format (default),\n"png" = PNG format with alpha transparency,\n"jpg" = JPG format, no transparency,\n"zip" = ZIP format, contains color image and alpha matte image, supports transparency (recommended).\n',
    })
    .exactOptional(),
  image_file_b64: z
    .string()
    .meta({
      description:
        'Source image file (base64-encoded string). (If this parameter is present, the other image source parameters must be empty.)',
      examples: [''],
    })
    .exactOptional(),
  image_url: z
    .string()
    .meta({
      description:
        'Source image URL. (If this parameter is present, the other image source parameters must be empty.)',
      examples: ['https://www.remove.bg/example-hd.jpg'],
    })
    .exactOptional(),
  position: z
    .string()
    .default('original')
    .meta({
      description:
        'Positions the subject within the image canvas. Can be "original" (default unless "scale" is given), "center" (default when "scale" is given) or a value from "0%" to "100%" (both horizontal and vertical) or two values (horizontal, vertical).\n',
    })
    .exactOptional(),
  roi: z
    .string()
    .default('0% 0% 100% 100%')
    .meta({
      description:
        'Region of interest: Only contents of this rectangular region can be detected as foreground. Everything outside is considered background and will be removed. The rectangle is defined as two x/y coordinates in the format "x1 y1 x2 y2". The coordinates can be in absolute pixels (suffix \'px\') or relative to the width/height of the image (suffix \'%\'). By default, the whole image is the region of interest ("0% 0% 100% 100%").\n',
    })
    .exactOptional(),
  scale: z
    .string()
    .default('original')
    .meta({
      description:
        'Scales the subject relative to the total image size. Can be any value from "10%" to "100%", or "original" (default). Scaling the subject implies "position=center" (unless specified otherwise).\n',
    })
    .exactOptional(),
  semitransparency: z
    .boolean()
    .default(true)
    .meta({
      description:
        'Whether to have semi-transparent regions in the result (default: true). NOTE: Semitransparency is currently only supported for car windows (this might change in the future). Other objects are returned without semitransparency, even if set to true.\n',
    })
    .exactOptional(),
  size: z
    .enum(['preview', 'full', 'auto'])
    .default('preview')
    .meta({
      description:
        'Maximum output image resolution:\n"preview" (default) = Resize image to 0.25 megapixels (e.g. 625×400 pixels) – 0.25 credits per image,\n"full" = Use original image resolution, up to 25 megapixels (e.g. 6250x4000) with formats ZIP or JPG, or up to 10 megapixels (e.g. 4000x2500) with PNG – 1 credit per image),\n"auto" = Use highest available resolution (based on image size and available credits).\n\nFor backwards-compatibility this parameter also accepts the values "medium" (up to 1.5 megapixels) and "hd" (up to 4 megapixels) for 1 credit per image. The value "full" is also available under the name "4k" and the value "preview" is aliased as "small" and "regular".\n',
    })
    .exactOptional(),
  type: z
    .enum(['auto', 'person', 'product', 'car'])
    .default('auto')
    .meta({
      description:
        'Foreground type:\n"auto" = Automatically detect kind of foreground,\n"person" = Use person(s) as foreground,\n"product" = Use product(s) as foreground.\n"car" = Use car as foreground,\n',
    })
    .exactOptional(),
  type_level: z
    .union([z.literal('none'), z.literal(1), z.literal(2), z.literal('latest')])
    .default(1)
    .meta({
      description:
        'Classification level of the detected foreground type:\n"none" = No classification (X-Type Header won\'t bet set on the response)\n"1" = Use coarse classification classes: [person, product, animal, car, other]\n"2" = Use more specific classification classes: [person, product, animal, car, car_interior, car_part, transportation, graphics, other]\n"latest" = Always use the latest classification classes available\n',
    })
    .exactOptional(),
})

export type RemoveBgJson = z.infer<typeof RemoveBgJsonSchema>

export const RemoveBgJsonResponseSchema = z.object({
  data: z
    .object({
      foreground_height: z
        .int()
        .meta({
          description:
            'Height of the foreground image. In case the input image resolution is higher than the limit (> 25 megapixels) this value is expressed with respect to the input image resolution.',
          examples: [100],
        })
        .exactOptional(),
      foreground_left: z
        .int()
        .meta({
          description:
            'Left position of the foreground image along the horizontal axis. In case the input image resolution is higher than the limit (> 25 megapixels) this value is expressed with respect to the input image resolution.',
          examples: [0],
        })
        .exactOptional(),
      foreground_top: z
        .int()
        .meta({
          description:
            'Top position of the foreground image along the vertical axis. In case the input image resolution is higher than the limit (> 25 megapixels) this value is expressed with respect to the input image resolution.',
          examples: [0],
        })
        .exactOptional(),
      foreground_width: z
        .int()
        .meta({
          description:
            'Width of the foreground image. In case the input image resolution is higher than the limit (> 25 megapixels) this value is expressed with respect to the input image resolution.',
          examples: [100],
        })
        .exactOptional(),
      result_b64: z
        .string()
        .meta({
          description: 'Base64 encoded string of result image',
          examples: ['iVBORw0KGgoAAAANSUhEUgAAAIsAAACFC...'],
        })
        .exactOptional(),
    })
    .exactOptional(),
})

export type RemoveBgJsonResponse = z.infer<typeof RemoveBgJsonResponseSchema>

export const RemoveBgMultipartSchema = z.object({
  add_shadow: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Whether to add an artificial shadow to the result (default: false). NOTE: Adding shadows is currently only supported for car photos. Other subjects are returned without shadow, even if set to true (this might change in the future).\n',
    })
    .exactOptional(),
  bg_color: z
    .string()
    .meta({
      description:
        'Adds a solid color background. Can be a hex color code (e.g. 81d4fa, fff) or a color name (e.g. green). For semi-transparency, 4-/8-digit hex codes are also supported (e.g. 81d4fa77). (If this parameter is present, the other bg_ parameters must be empty.)\n',
      examples: [''],
    })
    .exactOptional(),
  bg_image_file: z
    .file()
    .meta({
      description:
        'Adds a background image from a file (binary). The image is centered and resized to fill the canvas while preserving the aspect ratio, unless it already has the exact same dimensions as the foreground image. (If this parameter is present, the other bg_ parameters must be empty.)',
    })
    .exactOptional(),
  bg_image_url: z
    .string()
    .meta({
      description:
        'Adds a background image from a URL. The image is centered and resized to fill the canvas while preserving the aspect ratio, unless it already has the exact same dimensions as the foreground image. (If this parameter is present, the other bg_ parameters must be empty.)',
      examples: [''],
    })
    .exactOptional(),
  channels: z
    .enum(['rgba', 'alpha'])
    .default('rgba')
    .meta({
      description:
        'Request either the finalized image ("rgba", default) or an alpha mask ("alpha"). Note: Since remove.bg also applies RGB color corrections on edges, using only the alpha mask often leads to a lower final image quality. Therefore "rgba" is recommended.\n',
    })
    .exactOptional(),
  crop: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Whether to crop off all empty regions (default: false). Note that cropping has no effect on the amount of charged credits.\n',
    })
    .exactOptional(),
  crop_margin: z
    .string()
    .default('0')
    .meta({
      description:
        'Adds a margin around the cropped subject (default: 0). Can be an absolute value (e.g. "30px") or relative to the subject size (e.g. "10%"). Can be a single value (all sides), two values (top/bottom and left/right) or four values (top, right, bottom, left). This parameter only has an effect when "crop=true". The maximum margin that can be added on each side is 50% of the subject dimensions or 500 pixels.\n',
    })
    .exactOptional(),
  format: z
    .enum(['auto', 'png', 'jpg', 'zip'])
    .default('auto')
    .meta({
      description:
        'Result image format:\n"auto" = Use PNG format if transparent regions exist, otherwise use JPG format (default),\n"png" = PNG format with alpha transparency,\n"jpg" = JPG format, no transparency,\n"zip" = ZIP format, contains color image and alpha matte image, supports transparency (recommended).\n',
    })
    .exactOptional(),
  image_file: z
    .file()
    .meta({
      description:
        'Source image file (binary). (If this parameter is present, the other image source parameters must be empty.)',
    })
    .exactOptional(),
  image_file_b64: z
    .string()
    .meta({
      description:
        'Source image file (base64-encoded string). (If this parameter is present, the other image source parameters must be empty.)',
      examples: [''],
    })
    .exactOptional(),
  image_url: z
    .string()
    .meta({
      description:
        'Source image URL. (If this parameter is present, the other image source parameters must be empty.)',
      examples: ['https://www.remove.bg/example-hd.jpg'],
    })
    .exactOptional(),
  position: z
    .string()
    .default('original')
    .meta({
      description:
        'Positions the subject within the image canvas. Can be "original" (default unless "scale" is given), "center" (default when "scale" is given) or a value from "0%" to "100%" (both horizontal and vertical) or two values (horizontal, vertical).\n',
    })
    .exactOptional(),
  roi: z
    .string()
    .default('0% 0% 100% 100%')
    .meta({
      description:
        'Region of interest: Only contents of this rectangular region can be detected as foreground. Everything outside is considered background and will be removed. The rectangle is defined as two x/y coordinates in the format "x1 y1 x2 y2". The coordinates can be in absolute pixels (suffix \'px\') or relative to the width/height of the image (suffix \'%\'). By default, the whole image is the region of interest ("0% 0% 100% 100%").\n',
    })
    .exactOptional(),
  scale: z
    .string()
    .default('original')
    .meta({
      description:
        'Scales the subject relative to the total image size. Can be any value from "10%" to "100%", or "original" (default). Scaling the subject implies "position=center" (unless specified otherwise).\n',
    })
    .exactOptional(),
  semitransparency: z
    .boolean()
    .default(true)
    .meta({
      description:
        'Whether to have semi-transparent regions in the result (default: true). NOTE: Semitransparency is currently only supported for car windows (this might change in the future). Other objects are returned without semitransparency, even if set to true.\n',
    })
    .exactOptional(),
  size: z
    .enum(['preview', 'full', 'auto'])
    .default('preview')
    .meta({
      description:
        'Maximum output image resolution:\n"preview" (default) = Resize image to 0.25 megapixels (e.g. 625×400 pixels) – 0.25 credits per image,\n"full" = Use original image resolution, up to 25 megapixels (e.g. 6250x4000) with formats ZIP or JPG, or up to 10 megapixels (e.g. 4000x2500) with PNG – 1 credit per image),\n"auto" = Use highest available resolution (based on image size and available credits).\n\nFor backwards-compatibility this parameter also accepts the values "medium" (up to 1.5 megapixels) and "hd" (up to 4 megapixels) for 1 credit per image. The value "full" is also available under the name "4k" and the value "preview" is aliased as "small" and "regular".\n',
    })
    .exactOptional(),
  type: z
    .enum(['auto', 'person', 'product', 'car'])
    .default('auto')
    .meta({
      description:
        'Foreground type:\n"auto" = Automatically detect kind of foreground,\n"person" = Use person(s) as foreground,\n"product" = Use product(s) as foreground.\n"car" = Use car as foreground,\n',
    })
    .exactOptional(),
  type_level: z
    .union([z.literal('none'), z.literal(1), z.literal(2), z.literal('latest')])
    .default(1)
    .meta({
      description:
        'Classification level of the detected foreground type:\n"none" = No classification (X-Type Header won\'t bet set on the response)\n"1" = Use coarse classification classes: [person, product, animal, car, other]\n"2" = Use more specific classification classes: [person, product, animal, car, car_interior, car_part, transportation, graphics, other]\n"latest" = Always use the latest classification classes available\n',
    })
    .exactOptional(),
})

export type RemoveBgMultipart = z.infer<typeof RemoveBgMultipartSchema>

export const APIKeyHeaderSecurityScheme = { in: 'header', name: 'X-API-Key', type: 'apiKey' }

export const getAccountHandler = defineHandler({})

export const postImproveHandler = defineHandler({
  form: ImprovementProgramJsonSchema,
  json: ImprovementProgramJsonSchema,
})

export const postRemovebgHandler = defineHandler({
  form: z.object({
    add_shadow: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Whether to add an artificial shadow to the result (default: false). NOTE: Adding shadows is currently only supported for car photos. Other subjects are returned without shadow, even if set to true (this might change in the future).\n',
      })
      .exactOptional(),
    bg_color: z
      .string()
      .meta({
        description:
          'Adds a solid color background. Can be a hex color code (e.g. 81d4fa, fff) or a color name (e.g. green). For semi-transparency, 4-/8-digit hex codes are also supported (e.g. 81d4fa77). (If this parameter is present, the other bg_ parameters must be empty.)\n',
        examples: [''],
      })
      .exactOptional(),
    bg_image_url: z
      .string()
      .meta({
        description:
          'Adds a background image from a URL. The image is centered and resized to fill the canvas while preserving the aspect ratio, unless it already has the exact same dimensions as the foreground image. (If this parameter is present, the other bg_ parameters must be empty.)',
        examples: [''],
      })
      .exactOptional(),
    channels: z
      .enum(['rgba', 'alpha'])
      .default('rgba')
      .meta({
        description:
          'Request either the finalized image ("rgba", default) or an alpha mask ("alpha"). Note: Since remove.bg also applies RGB color corrections on edges, using only the alpha mask often leads to a lower final image quality. Therefore "rgba" is recommended.\n',
      })
      .exactOptional(),
    crop: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Whether to crop off all empty regions (default: false). Note that cropping has no effect on the amount of charged credits.\n',
      })
      .exactOptional(),
    crop_margin: z
      .string()
      .default('0')
      .meta({
        description:
          'Adds a margin around the cropped subject (default: 0). Can be an absolute value (e.g. "30px") or relative to the subject size (e.g. "10%"). Can be a single value (all sides), two values (top/bottom and left/right) or four values (top, right, bottom, left). This parameter only has an effect when "crop=true". The maximum margin that can be added on each side is 50% of the subject dimensions or 500 pixels.\n',
      })
      .exactOptional(),
    format: z
      .enum(['auto', 'png', 'jpg', 'zip'])
      .default('auto')
      .meta({
        description:
          'Result image format:\n"auto" = Use PNG format if transparent regions exist, otherwise use JPG format (default),\n"png" = PNG format with alpha transparency,\n"jpg" = JPG format, no transparency,\n"zip" = ZIP format, contains color image and alpha matte image, supports transparency (recommended).\n',
      })
      .exactOptional(),
    image_file_b64: z
      .string()
      .meta({
        description:
          'Source image file (base64-encoded string). (If this parameter is present, the other image source parameters must be empty.)',
        examples: [''],
      })
      .exactOptional(),
    image_url: z
      .string()
      .meta({
        description:
          'Source image URL. (If this parameter is present, the other image source parameters must be empty.)',
        examples: ['https://www.remove.bg/example-hd.jpg'],
      })
      .exactOptional(),
    position: z
      .string()
      .default('original')
      .meta({
        description:
          'Positions the subject within the image canvas. Can be "original" (default unless "scale" is given), "center" (default when "scale" is given) or a value from "0%" to "100%" (both horizontal and vertical) or two values (horizontal, vertical).\n',
      })
      .exactOptional(),
    roi: z
      .string()
      .default('0% 0% 100% 100%')
      .meta({
        description:
          'Region of interest: Only contents of this rectangular region can be detected as foreground. Everything outside is considered background and will be removed. The rectangle is defined as two x/y coordinates in the format "x1 y1 x2 y2". The coordinates can be in absolute pixels (suffix \'px\') or relative to the width/height of the image (suffix \'%\'). By default, the whole image is the region of interest ("0% 0% 100% 100%").\n',
      })
      .exactOptional(),
    scale: z
      .string()
      .default('original')
      .meta({
        description:
          'Scales the subject relative to the total image size. Can be any value from "10%" to "100%", or "original" (default). Scaling the subject implies "position=center" (unless specified otherwise).\n',
      })
      .exactOptional(),
    semitransparency: z
      .stringbool()
      .default(true)
      .meta({
        description:
          'Whether to have semi-transparent regions in the result (default: true). NOTE: Semitransparency is currently only supported for car windows (this might change in the future). Other objects are returned without semitransparency, even if set to true.\n',
      })
      .exactOptional(),
    size: z
      .enum(['preview', 'full', 'auto'])
      .default('preview')
      .meta({
        description:
          'Maximum output image resolution:\n"preview" (default) = Resize image to 0.25 megapixels (e.g. 625×400 pixels) – 0.25 credits per image,\n"full" = Use original image resolution, up to 25 megapixels (e.g. 6250x4000) with formats ZIP or JPG, or up to 10 megapixels (e.g. 4000x2500) with PNG – 1 credit per image),\n"auto" = Use highest available resolution (based on image size and available credits).\n\nFor backwards-compatibility this parameter also accepts the values "medium" (up to 1.5 megapixels) and "hd" (up to 4 megapixels) for 1 credit per image. The value "full" is also available under the name "4k" and the value "preview" is aliased as "small" and "regular".\n',
      })
      .exactOptional(),
    type: z
      .enum(['auto', 'person', 'product', 'car'])
      .default('auto')
      .meta({
        description:
          'Foreground type:\n"auto" = Automatically detect kind of foreground,\n"person" = Use person(s) as foreground,\n"product" = Use product(s) as foreground.\n"car" = Use car as foreground,\n',
      })
      .exactOptional(),
    type_level: z
      .union([z.literal('none'), z.literal(1), z.literal(2), z.literal('latest')])
      .default(1)
      .meta({
        description:
          'Classification level of the detected foreground type:\n"none" = No classification (X-Type Header won\'t bet set on the response)\n"1" = Use coarse classification classes: [person, product, animal, car, other]\n"2" = Use more specific classification classes: [person, product, animal, car, car_interior, car_part, transportation, graphics, other]\n"latest" = Always use the latest classification classes available\n',
      })
      .exactOptional(),
  }),
  json: RemoveBgJsonSchema,
  response: RemoveBgJsonResponseSchema,
})
