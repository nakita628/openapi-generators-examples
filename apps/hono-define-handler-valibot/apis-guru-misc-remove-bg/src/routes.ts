import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AuthFailedSchema = v.partial(
  v.object({
    errors: v.array(
      v.partial(
        v.object({
          title: v.pipe(
            v.string(),
            v.description('Error message'),
            v.metadata({ examples: ['Missing API Key'] }),
          ),
        }),
      ),
    ),
  }),
)

export type AuthFailed = v.InferOutput<typeof AuthFailedSchema>

export const ImprovementProgramJsonSchema = v.partial(
  v.object({
    image_file_b64: v.pipe(
      v.string(),
      v.description(
        'Source image file (base64-encoded string). (If this parameter is present, the other image source parameters must be empty.)',
      ),
      v.metadata({ examples: [''] }),
    ),
    image_filename: v.pipe(
      v.string(),
      v.description(
        'Filename of the image, if not provided it will be autodetected form the submitted data.',
      ),
      v.metadata({ examples: ['car.jpg'] }),
    ),
    image_url: v.pipe(
      v.string(),
      v.description(
        'Source image URL. (If this parameter is present, the other image source parameters must be empty.)',
      ),
      v.metadata({ examples: ['https://www.remove.bg/example-hd.jpg'] }),
    ),
    tag: v.pipe(
      v.string(),
      v.description('Images with the same tag are grouped together.'),
      v.metadata({ examples: ['batch_1_2020'] }),
    ),
  }),
)

export type ImprovementProgramJson = v.InferOutput<typeof ImprovementProgramJsonSchema>

export const ImprovementProgramJsonResponseSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('ID of the submitted image'),
      v.metadata({ examples: ['fe09820b-be79-4511-8836-679583529882'] }),
    ),
  }),
)

export type ImprovementProgramJsonResponse = v.InferOutput<
  typeof ImprovementProgramJsonResponseSchema
>

export const ImprovementProgramMultipartSchema = v.partial(
  v.object({
    image_file: v.pipe(
      v.file(),
      v.description(
        'Source image file (binary). (If this parameter is present, the other image source parameters must be empty.)',
      ),
    ),
    image_file_b64: v.pipe(
      v.string(),
      v.description(
        'Source image file (base64-encoded string). (If this parameter is present, the other image source parameters must be empty.)',
      ),
      v.metadata({ examples: [''] }),
    ),
    image_filename: v.pipe(
      v.string(),
      v.description(
        'Filename of the image, if not provided it will be autodetected form the submitted data.',
      ),
    ),
    image_url: v.pipe(
      v.string(),
      v.description(
        'Source image URL. (If this parameter is present, the other image source parameters must be empty.)',
      ),
      v.metadata({ examples: ['https://www.remove.bg/example-hd.jpg'] }),
    ),
    tag: v.pipe(v.string(), v.description('Images with the same tag are grouped together.')),
  }),
)

export type ImprovementProgramMultipart = v.InferOutput<typeof ImprovementProgramMultipartSchema>

export const RateLimitSchema = v.partial(
  v.object({
    errors: v.array(
      v.partial(
        v.object({
          title: v.pipe(
            v.string(),
            v.description('Error message'),
            v.metadata({ examples: ['Rate limit exceeded'] }),
          ),
        }),
      ),
    ),
  }),
)

export type RateLimit = v.InferOutput<typeof RateLimitSchema>

export const RemoveBgJsonSchema = v.object({
  add_shadow: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Whether to add an artificial shadow to the result (default: false). NOTE: Adding shadows is currently only supported for car photos. Other subjects are returned without shadow, even if set to true (this might change in the future).\n',
    ),
  ),
  bg_color: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Adds a solid color background. Can be a hex color code (e.g. 81d4fa, fff) or a color name (e.g. green). For semi-transparency, 4-/8-digit hex codes are also supported (e.g. 81d4fa77). (If this parameter is present, the other bg_ parameters must be empty.)\n',
      ),
      v.metadata({ examples: [''] }),
    ),
  ),
  bg_image_url: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Adds a background image from a URL. The image is centered and resized to fill the canvas while preserving the aspect ratio, unless it already has the exact same dimensions as the foreground image. (If this parameter is present, the other bg_ parameters must be empty.)',
      ),
      v.metadata({ examples: [''] }),
    ),
  ),
  channels: v.pipe(
    v.optional(v.picklist(['rgba', 'alpha']), 'rgba'),
    v.description(
      'Request either the finalized image ("rgba", default) or an alpha mask ("alpha"). Note: Since remove.bg also applies RGB color corrections on edges, using only the alpha mask often leads to a lower final image quality. Therefore "rgba" is recommended.\n',
    ),
  ),
  crop: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Whether to crop off all empty regions (default: false). Note that cropping has no effect on the amount of charged credits.\n',
    ),
  ),
  crop_margin: v.pipe(
    v.optional(v.string(), '0'),
    v.description(
      'Adds a margin around the cropped subject (default: 0). Can be an absolute value (e.g. "30px") or relative to the subject size (e.g. "10%"). Can be a single value (all sides), two values (top/bottom and left/right) or four values (top, right, bottom, left). This parameter only has an effect when "crop=true". The maximum margin that can be added on each side is 50% of the subject dimensions or 500 pixels.\n',
    ),
  ),
  format: v.pipe(
    v.optional(v.picklist(['auto', 'png', 'jpg', 'zip']), 'auto'),
    v.description(
      'Result image format:\n"auto" = Use PNG format if transparent regions exist, otherwise use JPG format (default),\n"png" = PNG format with alpha transparency,\n"jpg" = JPG format, no transparency,\n"zip" = ZIP format, contains color image and alpha matte image, supports transparency (recommended).\n',
    ),
  ),
  image_file_b64: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Source image file (base64-encoded string). (If this parameter is present, the other image source parameters must be empty.)',
      ),
      v.metadata({ examples: [''] }),
    ),
  ),
  image_url: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Source image URL. (If this parameter is present, the other image source parameters must be empty.)',
      ),
      v.metadata({ examples: ['https://www.remove.bg/example-hd.jpg'] }),
    ),
  ),
  position: v.pipe(
    v.optional(v.string(), 'original'),
    v.description(
      'Positions the subject within the image canvas. Can be "original" (default unless "scale" is given), "center" (default when "scale" is given) or a value from "0%" to "100%" (both horizontal and vertical) or two values (horizontal, vertical).\n',
    ),
  ),
  roi: v.pipe(
    v.optional(v.string(), '0% 0% 100% 100%'),
    v.description(
      'Region of interest: Only contents of this rectangular region can be detected as foreground. Everything outside is considered background and will be removed. The rectangle is defined as two x/y coordinates in the format "x1 y1 x2 y2". The coordinates can be in absolute pixels (suffix \'px\') or relative to the width/height of the image (suffix \'%\'). By default, the whole image is the region of interest ("0% 0% 100% 100%").\n',
    ),
  ),
  scale: v.pipe(
    v.optional(v.string(), 'original'),
    v.description(
      'Scales the subject relative to the total image size. Can be any value from "10%" to "100%", or "original" (default). Scaling the subject implies "position=center" (unless specified otherwise).\n',
    ),
  ),
  semitransparency: v.pipe(
    v.optional(v.boolean(), true),
    v.description(
      'Whether to have semi-transparent regions in the result (default: true). NOTE: Semitransparency is currently only supported for car windows (this might change in the future). Other objects are returned without semitransparency, even if set to true.\n',
    ),
  ),
  size: v.pipe(
    v.optional(v.picklist(['preview', 'full', 'auto']), 'preview'),
    v.description(
      'Maximum output image resolution:\n"preview" (default) = Resize image to 0.25 megapixels (e.g. 625×400 pixels) – 0.25 credits per image,\n"full" = Use original image resolution, up to 25 megapixels (e.g. 6250x4000) with formats ZIP or JPG, or up to 10 megapixels (e.g. 4000x2500) with PNG – 1 credit per image),\n"auto" = Use highest available resolution (based on image size and available credits).\n\nFor backwards-compatibility this parameter also accepts the values "medium" (up to 1.5 megapixels) and "hd" (up to 4 megapixels) for 1 credit per image. The value "full" is also available under the name "4k" and the value "preview" is aliased as "small" and "regular".\n',
    ),
  ),
  type: v.pipe(
    v.optional(v.picklist(['auto', 'person', 'product', 'car']), 'auto'),
    v.description(
      'Foreground type:\n"auto" = Automatically detect kind of foreground,\n"person" = Use person(s) as foreground,\n"product" = Use product(s) as foreground.\n"car" = Use car as foreground,\n',
    ),
  ),
  type_level: v.pipe(
    v.optional(v.union([v.literal('none'), v.literal(1), v.literal(2), v.literal('latest')]), 1),
    v.description(
      'Classification level of the detected foreground type:\n"none" = No classification (X-Type Header won\'t bet set on the response)\n"1" = Use coarse classification classes: [person, product, animal, car, other]\n"2" = Use more specific classification classes: [person, product, animal, car, car_interior, car_part, transportation, graphics, other]\n"latest" = Always use the latest classification classes available\n',
    ),
  ),
})

export type RemoveBgJson = v.InferOutput<typeof RemoveBgJsonSchema>

export const RemoveBgJsonResponseSchema = v.partial(
  v.object({
    data: v.partial(
      v.object({
        foreground_height: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Height of the foreground image. In case the input image resolution is higher than the limit (> 25 megapixels) this value is expressed with respect to the input image resolution.',
          ),
          v.metadata({ examples: [100] }),
        ),
        foreground_left: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Left position of the foreground image along the horizontal axis. In case the input image resolution is higher than the limit (> 25 megapixels) this value is expressed with respect to the input image resolution.',
          ),
          v.metadata({ examples: [0] }),
        ),
        foreground_top: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Top position of the foreground image along the vertical axis. In case the input image resolution is higher than the limit (> 25 megapixels) this value is expressed with respect to the input image resolution.',
          ),
          v.metadata({ examples: [0] }),
        ),
        foreground_width: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Width of the foreground image. In case the input image resolution is higher than the limit (> 25 megapixels) this value is expressed with respect to the input image resolution.',
          ),
          v.metadata({ examples: [100] }),
        ),
        result_b64: v.pipe(
          v.string(),
          v.description('Base64 encoded string of result image'),
          v.metadata({ examples: ['iVBORw0KGgoAAAANSUhEUgAAAIsAAACFC...'] }),
        ),
      }),
    ),
  }),
)

export type RemoveBgJsonResponse = v.InferOutput<typeof RemoveBgJsonResponseSchema>

export const RemoveBgMultipartSchema = v.object({
  add_shadow: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Whether to add an artificial shadow to the result (default: false). NOTE: Adding shadows is currently only supported for car photos. Other subjects are returned without shadow, even if set to true (this might change in the future).\n',
    ),
  ),
  bg_color: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Adds a solid color background. Can be a hex color code (e.g. 81d4fa, fff) or a color name (e.g. green). For semi-transparency, 4-/8-digit hex codes are also supported (e.g. 81d4fa77). (If this parameter is present, the other bg_ parameters must be empty.)\n',
      ),
      v.metadata({ examples: [''] }),
    ),
  ),
  bg_image_file: v.optional(
    v.pipe(
      v.file(),
      v.description(
        'Adds a background image from a file (binary). The image is centered and resized to fill the canvas while preserving the aspect ratio, unless it already has the exact same dimensions as the foreground image. (If this parameter is present, the other bg_ parameters must be empty.)',
      ),
    ),
  ),
  bg_image_url: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Adds a background image from a URL. The image is centered and resized to fill the canvas while preserving the aspect ratio, unless it already has the exact same dimensions as the foreground image. (If this parameter is present, the other bg_ parameters must be empty.)',
      ),
      v.metadata({ examples: [''] }),
    ),
  ),
  channels: v.pipe(
    v.optional(v.picklist(['rgba', 'alpha']), 'rgba'),
    v.description(
      'Request either the finalized image ("rgba", default) or an alpha mask ("alpha"). Note: Since remove.bg also applies RGB color corrections on edges, using only the alpha mask often leads to a lower final image quality. Therefore "rgba" is recommended.\n',
    ),
  ),
  crop: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Whether to crop off all empty regions (default: false). Note that cropping has no effect on the amount of charged credits.\n',
    ),
  ),
  crop_margin: v.pipe(
    v.optional(v.string(), '0'),
    v.description(
      'Adds a margin around the cropped subject (default: 0). Can be an absolute value (e.g. "30px") or relative to the subject size (e.g. "10%"). Can be a single value (all sides), two values (top/bottom and left/right) or four values (top, right, bottom, left). This parameter only has an effect when "crop=true". The maximum margin that can be added on each side is 50% of the subject dimensions or 500 pixels.\n',
    ),
  ),
  format: v.pipe(
    v.optional(v.picklist(['auto', 'png', 'jpg', 'zip']), 'auto'),
    v.description(
      'Result image format:\n"auto" = Use PNG format if transparent regions exist, otherwise use JPG format (default),\n"png" = PNG format with alpha transparency,\n"jpg" = JPG format, no transparency,\n"zip" = ZIP format, contains color image and alpha matte image, supports transparency (recommended).\n',
    ),
  ),
  image_file: v.optional(
    v.pipe(
      v.file(),
      v.description(
        'Source image file (binary). (If this parameter is present, the other image source parameters must be empty.)',
      ),
    ),
  ),
  image_file_b64: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Source image file (base64-encoded string). (If this parameter is present, the other image source parameters must be empty.)',
      ),
      v.metadata({ examples: [''] }),
    ),
  ),
  image_url: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Source image URL. (If this parameter is present, the other image source parameters must be empty.)',
      ),
      v.metadata({ examples: ['https://www.remove.bg/example-hd.jpg'] }),
    ),
  ),
  position: v.pipe(
    v.optional(v.string(), 'original'),
    v.description(
      'Positions the subject within the image canvas. Can be "original" (default unless "scale" is given), "center" (default when "scale" is given) or a value from "0%" to "100%" (both horizontal and vertical) or two values (horizontal, vertical).\n',
    ),
  ),
  roi: v.pipe(
    v.optional(v.string(), '0% 0% 100% 100%'),
    v.description(
      'Region of interest: Only contents of this rectangular region can be detected as foreground. Everything outside is considered background and will be removed. The rectangle is defined as two x/y coordinates in the format "x1 y1 x2 y2". The coordinates can be in absolute pixels (suffix \'px\') or relative to the width/height of the image (suffix \'%\'). By default, the whole image is the region of interest ("0% 0% 100% 100%").\n',
    ),
  ),
  scale: v.pipe(
    v.optional(v.string(), 'original'),
    v.description(
      'Scales the subject relative to the total image size. Can be any value from "10%" to "100%", or "original" (default). Scaling the subject implies "position=center" (unless specified otherwise).\n',
    ),
  ),
  semitransparency: v.pipe(
    v.optional(v.boolean(), true),
    v.description(
      'Whether to have semi-transparent regions in the result (default: true). NOTE: Semitransparency is currently only supported for car windows (this might change in the future). Other objects are returned without semitransparency, even if set to true.\n',
    ),
  ),
  size: v.pipe(
    v.optional(v.picklist(['preview', 'full', 'auto']), 'preview'),
    v.description(
      'Maximum output image resolution:\n"preview" (default) = Resize image to 0.25 megapixels (e.g. 625×400 pixels) – 0.25 credits per image,\n"full" = Use original image resolution, up to 25 megapixels (e.g. 6250x4000) with formats ZIP or JPG, or up to 10 megapixels (e.g. 4000x2500) with PNG – 1 credit per image),\n"auto" = Use highest available resolution (based on image size and available credits).\n\nFor backwards-compatibility this parameter also accepts the values "medium" (up to 1.5 megapixels) and "hd" (up to 4 megapixels) for 1 credit per image. The value "full" is also available under the name "4k" and the value "preview" is aliased as "small" and "regular".\n',
    ),
  ),
  type: v.pipe(
    v.optional(v.picklist(['auto', 'person', 'product', 'car']), 'auto'),
    v.description(
      'Foreground type:\n"auto" = Automatically detect kind of foreground,\n"person" = Use person(s) as foreground,\n"product" = Use product(s) as foreground.\n"car" = Use car as foreground,\n',
    ),
  ),
  type_level: v.pipe(
    v.optional(v.union([v.literal('none'), v.literal(1), v.literal(2), v.literal('latest')]), 1),
    v.description(
      'Classification level of the detected foreground type:\n"none" = No classification (X-Type Header won\'t bet set on the response)\n"1" = Use coarse classification classes: [person, product, animal, car, other]\n"2" = Use more specific classification classes: [person, product, animal, car, car_interior, car_part, transportation, graphics, other]\n"latest" = Always use the latest classification classes available\n',
    ),
  ),
})

export type RemoveBgMultipart = v.InferOutput<typeof RemoveBgMultipartSchema>

export const APIKeyHeaderSecurityScheme = { in: 'header', name: 'X-API-Key', type: 'apiKey' }

export const getAccountHandler = defineHandler({})

export const postImproveHandler = defineHandler({
  form: ImprovementProgramJsonSchema,
  json: ImprovementProgramJsonSchema,
})

export const postRemovebgHandler = defineHandler({
  form: v.object({
    add_shadow: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'Whether to add an artificial shadow to the result (default: false). NOTE: Adding shadows is currently only supported for car photos. Other subjects are returned without shadow, even if set to true (this might change in the future).\n',
      ),
    ),
    bg_color: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Adds a solid color background. Can be a hex color code (e.g. 81d4fa, fff) or a color name (e.g. green). For semi-transparency, 4-/8-digit hex codes are also supported (e.g. 81d4fa77). (If this parameter is present, the other bg_ parameters must be empty.)\n',
        ),
        v.metadata({ examples: [''] }),
      ),
    ),
    bg_image_url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Adds a background image from a URL. The image is centered and resized to fill the canvas while preserving the aspect ratio, unless it already has the exact same dimensions as the foreground image. (If this parameter is present, the other bg_ parameters must be empty.)',
        ),
        v.metadata({ examples: [''] }),
      ),
    ),
    channels: v.pipe(
      v.optional(v.picklist(['rgba', 'alpha']), 'rgba'),
      v.description(
        'Request either the finalized image ("rgba", default) or an alpha mask ("alpha"). Note: Since remove.bg also applies RGB color corrections on edges, using only the alpha mask often leads to a lower final image quality. Therefore "rgba" is recommended.\n',
      ),
    ),
    crop: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'Whether to crop off all empty regions (default: false). Note that cropping has no effect on the amount of charged credits.\n',
      ),
    ),
    crop_margin: v.pipe(
      v.optional(v.string(), '0'),
      v.description(
        'Adds a margin around the cropped subject (default: 0). Can be an absolute value (e.g. "30px") or relative to the subject size (e.g. "10%"). Can be a single value (all sides), two values (top/bottom and left/right) or four values (top, right, bottom, left). This parameter only has an effect when "crop=true". The maximum margin that can be added on each side is 50% of the subject dimensions or 500 pixels.\n',
      ),
    ),
    format: v.pipe(
      v.optional(v.picklist(['auto', 'png', 'jpg', 'zip']), 'auto'),
      v.description(
        'Result image format:\n"auto" = Use PNG format if transparent regions exist, otherwise use JPG format (default),\n"png" = PNG format with alpha transparency,\n"jpg" = JPG format, no transparency,\n"zip" = ZIP format, contains color image and alpha matte image, supports transparency (recommended).\n',
      ),
    ),
    image_file_b64: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Source image file (base64-encoded string). (If this parameter is present, the other image source parameters must be empty.)',
        ),
        v.metadata({ examples: [''] }),
      ),
    ),
    image_url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Source image URL. (If this parameter is present, the other image source parameters must be empty.)',
        ),
        v.metadata({ examples: ['https://www.remove.bg/example-hd.jpg'] }),
      ),
    ),
    position: v.pipe(
      v.optional(v.string(), 'original'),
      v.description(
        'Positions the subject within the image canvas. Can be "original" (default unless "scale" is given), "center" (default when "scale" is given) or a value from "0%" to "100%" (both horizontal and vertical) or two values (horizontal, vertical).\n',
      ),
    ),
    roi: v.pipe(
      v.optional(v.string(), '0% 0% 100% 100%'),
      v.description(
        'Region of interest: Only contents of this rectangular region can be detected as foreground. Everything outside is considered background and will be removed. The rectangle is defined as two x/y coordinates in the format "x1 y1 x2 y2". The coordinates can be in absolute pixels (suffix \'px\') or relative to the width/height of the image (suffix \'%\'). By default, the whole image is the region of interest ("0% 0% 100% 100%").\n',
      ),
    ),
    scale: v.pipe(
      v.optional(v.string(), 'original'),
      v.description(
        'Scales the subject relative to the total image size. Can be any value from "10%" to "100%", or "original" (default). Scaling the subject implies "position=center" (unless specified otherwise).\n',
      ),
    ),
    semitransparency: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      v.description(
        'Whether to have semi-transparent regions in the result (default: true). NOTE: Semitransparency is currently only supported for car windows (this might change in the future). Other objects are returned without semitransparency, even if set to true.\n',
      ),
    ),
    size: v.pipe(
      v.optional(v.picklist(['preview', 'full', 'auto']), 'preview'),
      v.description(
        'Maximum output image resolution:\n"preview" (default) = Resize image to 0.25 megapixels (e.g. 625×400 pixels) – 0.25 credits per image,\n"full" = Use original image resolution, up to 25 megapixels (e.g. 6250x4000) with formats ZIP or JPG, or up to 10 megapixels (e.g. 4000x2500) with PNG – 1 credit per image),\n"auto" = Use highest available resolution (based on image size and available credits).\n\nFor backwards-compatibility this parameter also accepts the values "medium" (up to 1.5 megapixels) and "hd" (up to 4 megapixels) for 1 credit per image. The value "full" is also available under the name "4k" and the value "preview" is aliased as "small" and "regular".\n',
      ),
    ),
    type: v.pipe(
      v.optional(v.picklist(['auto', 'person', 'product', 'car']), 'auto'),
      v.description(
        'Foreground type:\n"auto" = Automatically detect kind of foreground,\n"person" = Use person(s) as foreground,\n"product" = Use product(s) as foreground.\n"car" = Use car as foreground,\n',
      ),
    ),
    type_level: v.pipe(
      v.optional(
        v.union([v.literal('none'), v.literal(1), v.literal(2), v.literal('latest')]),
        '1',
      ),
      v.description(
        'Classification level of the detected foreground type:\n"none" = No classification (X-Type Header won\'t bet set on the response)\n"1" = Use coarse classification classes: [person, product, animal, car, other]\n"2" = Use more specific classification classes: [person, product, animal, car, car_interior, car_part, transportation, graphics, other]\n"latest" = Always use the latest classification classes available\n',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
  json: RemoveBgJsonSchema,
  response: RemoveBgJsonResponseSchema,
})
