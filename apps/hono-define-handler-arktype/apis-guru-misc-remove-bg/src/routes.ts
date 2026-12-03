import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AuthFailedSchema = type({
  'errors?': type(type({ 'title?': type('string').describe('Error message') })).array(),
})

export type AuthFailed = typeof AuthFailedSchema.infer

export const ImprovementProgramJsonSchema = type({
  'image_file_b64?': type('string').describe(
    'Source image file (base64-encoded string). (If this parameter is present, the other image source parameters must be empty.)',
  ),
  'image_filename?': type('string').describe(
    'Filename of the image, if not provided it will be autodetected form the submitted data.',
  ),
  'image_url?': type('string').describe(
    'Source image URL. (If this parameter is present, the other image source parameters must be empty.)',
  ),
  'tag?': type('string').describe('Images with the same tag are grouped together.'),
})

export type ImprovementProgramJson = typeof ImprovementProgramJsonSchema.infer

export const ImprovementProgramJsonResponseSchema = type({
  'id?': type('string').describe('ID of the submitted image'),
})

export type ImprovementProgramJsonResponse = typeof ImprovementProgramJsonResponseSchema.infer

export const ImprovementProgramMultipartSchema = type({
  'image_file?': type('File').describe(
    'Source image file (binary). (If this parameter is present, the other image source parameters must be empty.)',
  ),
  'image_file_b64?': type('string').describe(
    'Source image file (base64-encoded string). (If this parameter is present, the other image source parameters must be empty.)',
  ),
  'image_filename?': type('string').describe(
    'Filename of the image, if not provided it will be autodetected form the submitted data.',
  ),
  'image_url?': type('string').describe(
    'Source image URL. (If this parameter is present, the other image source parameters must be empty.)',
  ),
  'tag?': type('string').describe('Images with the same tag are grouped together.'),
})

export type ImprovementProgramMultipart = typeof ImprovementProgramMultipartSchema.infer

export const RateLimitSchema = type({
  'errors?': type(type({ 'title?': type('string').describe('Error message') })).array(),
})

export type RateLimit = typeof RateLimitSchema.infer

export const RemoveBgJsonSchema = type({
  'add_shadow?': type('boolean').describe(
    'Whether to add an artificial shadow to the result (default: false). NOTE: Adding shadows is currently only supported for car photos. Other subjects are returned without shadow, even if set to true (this might change in the future).\n',
  ),
  'bg_color?': type('string').describe(
    'Adds a solid color background. Can be a hex color code (e.g. 81d4fa, fff) or a color name (e.g. green). For semi-transparency, 4-/8-digit hex codes are also supported (e.g. 81d4fa77). (If this parameter is present, the other bg_ parameters must be empty.)\n',
  ),
  'bg_image_url?': type('string').describe(
    'Adds a background image from a URL. The image is centered and resized to fill the canvas while preserving the aspect ratio, unless it already has the exact same dimensions as the foreground image. (If this parameter is present, the other bg_ parameters must be empty.)',
  ),
  'channels?': type("'rgba' | 'alpha'").describe(
    'Request either the finalized image ("rgba", default) or an alpha mask ("alpha"). Note: Since remove.bg also applies RGB color corrections on edges, using only the alpha mask often leads to a lower final image quality. Therefore "rgba" is recommended.\n',
  ),
  'crop?': type('boolean').describe(
    'Whether to crop off all empty regions (default: false). Note that cropping has no effect on the amount of charged credits.\n',
  ),
  'crop_margin?': type('string').describe(
    'Adds a margin around the cropped subject (default: 0). Can be an absolute value (e.g. "30px") or relative to the subject size (e.g. "10%"). Can be a single value (all sides), two values (top/bottom and left/right) or four values (top, right, bottom, left). This parameter only has an effect when "crop=true". The maximum margin that can be added on each side is 50% of the subject dimensions or 500 pixels.\n',
  ),
  'format?': type("'auto' | 'png' | 'jpg' | 'zip'").describe(
    'Result image format:\n"auto" = Use PNG format if transparent regions exist, otherwise use JPG format (default),\n"png" = PNG format with alpha transparency,\n"jpg" = JPG format, no transparency,\n"zip" = ZIP format, contains color image and alpha matte image, supports transparency (recommended).\n',
  ),
  'image_file_b64?': type('string').describe(
    'Source image file (base64-encoded string). (If this parameter is present, the other image source parameters must be empty.)',
  ),
  'image_url?': type('string').describe(
    'Source image URL. (If this parameter is present, the other image source parameters must be empty.)',
  ),
  'position?': type('string').describe(
    'Positions the subject within the image canvas. Can be "original" (default unless "scale" is given), "center" (default when "scale" is given) or a value from "0%" to "100%" (both horizontal and vertical) or two values (horizontal, vertical).\n',
  ),
  'roi?': type('string').describe(
    'Region of interest: Only contents of this rectangular region can be detected as foreground. Everything outside is considered background and will be removed. The rectangle is defined as two x/y coordinates in the format "x1 y1 x2 y2". The coordinates can be in absolute pixels (suffix \'px\') or relative to the width/height of the image (suffix \'%\'). By default, the whole image is the region of interest ("0% 0% 100% 100%").\n',
  ),
  'scale?': type('string').describe(
    'Scales the subject relative to the total image size. Can be any value from "10%" to "100%", or "original" (default). Scaling the subject implies "position=center" (unless specified otherwise).\n',
  ),
  'semitransparency?': type('boolean').describe(
    'Whether to have semi-transparent regions in the result (default: true). NOTE: Semitransparency is currently only supported for car windows (this might change in the future). Other objects are returned without semitransparency, even if set to true.\n',
  ),
  'size?': type("'preview' | 'full' | 'auto'").describe(
    'Maximum output image resolution:\n"preview" (default) = Resize image to 0.25 megapixels (e.g. 625×400 pixels) – 0.25 credits per image,\n"full" = Use original image resolution, up to 25 megapixels (e.g. 6250x4000) with formats ZIP or JPG, or up to 10 megapixels (e.g. 4000x2500) with PNG – 1 credit per image),\n"auto" = Use highest available resolution (based on image size and available credits).\n\nFor backwards-compatibility this parameter also accepts the values "medium" (up to 1.5 megapixels) and "hd" (up to 4 megapixels) for 1 credit per image. The value "full" is also available under the name "4k" and the value "preview" is aliased as "small" and "regular".\n',
  ),
  'type?': type("'auto' | 'person' | 'product' | 'car'").describe(
    'Foreground type:\n"auto" = Automatically detect kind of foreground,\n"person" = Use person(s) as foreground,\n"product" = Use product(s) as foreground.\n"car" = Use car as foreground,\n',
  ),
  'type_level?': type("'none' | 1 | 2 | 'latest'").describe(
    'Classification level of the detected foreground type:\n"none" = No classification (X-Type Header won\'t bet set on the response)\n"1" = Use coarse classification classes: [person, product, animal, car, other]\n"2" = Use more specific classification classes: [person, product, animal, car, car_interior, car_part, transportation, graphics, other]\n"latest" = Always use the latest classification classes available\n',
  ),
})

export type RemoveBgJson = typeof RemoveBgJsonSchema.infer

export const RemoveBgJsonResponseSchema = type({
  'data?': type({
    'foreground_height?': type('number.integer').describe(
      'Height of the foreground image. In case the input image resolution is higher than the limit (> 25 megapixels) this value is expressed with respect to the input image resolution.',
    ),
    'foreground_left?': type('number.integer').describe(
      'Left position of the foreground image along the horizontal axis. In case the input image resolution is higher than the limit (> 25 megapixels) this value is expressed with respect to the input image resolution.',
    ),
    'foreground_top?': type('number.integer').describe(
      'Top position of the foreground image along the vertical axis. In case the input image resolution is higher than the limit (> 25 megapixels) this value is expressed with respect to the input image resolution.',
    ),
    'foreground_width?': type('number.integer').describe(
      'Width of the foreground image. In case the input image resolution is higher than the limit (> 25 megapixels) this value is expressed with respect to the input image resolution.',
    ),
    'result_b64?': type('string').describe('Base64 encoded string of result image'),
  }),
})

export type RemoveBgJsonResponse = typeof RemoveBgJsonResponseSchema.infer

export const RemoveBgMultipartSchema = type({
  'add_shadow?': type('boolean').describe(
    'Whether to add an artificial shadow to the result (default: false). NOTE: Adding shadows is currently only supported for car photos. Other subjects are returned without shadow, even if set to true (this might change in the future).\n',
  ),
  'bg_color?': type('string').describe(
    'Adds a solid color background. Can be a hex color code (e.g. 81d4fa, fff) or a color name (e.g. green). For semi-transparency, 4-/8-digit hex codes are also supported (e.g. 81d4fa77). (If this parameter is present, the other bg_ parameters must be empty.)\n',
  ),
  'bg_image_file?': type('File').describe(
    'Adds a background image from a file (binary). The image is centered and resized to fill the canvas while preserving the aspect ratio, unless it already has the exact same dimensions as the foreground image. (If this parameter is present, the other bg_ parameters must be empty.)',
  ),
  'bg_image_url?': type('string').describe(
    'Adds a background image from a URL. The image is centered and resized to fill the canvas while preserving the aspect ratio, unless it already has the exact same dimensions as the foreground image. (If this parameter is present, the other bg_ parameters must be empty.)',
  ),
  'channels?': type("'rgba' | 'alpha'").describe(
    'Request either the finalized image ("rgba", default) or an alpha mask ("alpha"). Note: Since remove.bg also applies RGB color corrections on edges, using only the alpha mask often leads to a lower final image quality. Therefore "rgba" is recommended.\n',
  ),
  'crop?': type('boolean').describe(
    'Whether to crop off all empty regions (default: false). Note that cropping has no effect on the amount of charged credits.\n',
  ),
  'crop_margin?': type('string').describe(
    'Adds a margin around the cropped subject (default: 0). Can be an absolute value (e.g. "30px") or relative to the subject size (e.g. "10%"). Can be a single value (all sides), two values (top/bottom and left/right) or four values (top, right, bottom, left). This parameter only has an effect when "crop=true". The maximum margin that can be added on each side is 50% of the subject dimensions or 500 pixels.\n',
  ),
  'format?': type("'auto' | 'png' | 'jpg' | 'zip'").describe(
    'Result image format:\n"auto" = Use PNG format if transparent regions exist, otherwise use JPG format (default),\n"png" = PNG format with alpha transparency,\n"jpg" = JPG format, no transparency,\n"zip" = ZIP format, contains color image and alpha matte image, supports transparency (recommended).\n',
  ),
  'image_file?': type('File').describe(
    'Source image file (binary). (If this parameter is present, the other image source parameters must be empty.)',
  ),
  'image_file_b64?': type('string').describe(
    'Source image file (base64-encoded string). (If this parameter is present, the other image source parameters must be empty.)',
  ),
  'image_url?': type('string').describe(
    'Source image URL. (If this parameter is present, the other image source parameters must be empty.)',
  ),
  'position?': type('string').describe(
    'Positions the subject within the image canvas. Can be "original" (default unless "scale" is given), "center" (default when "scale" is given) or a value from "0%" to "100%" (both horizontal and vertical) or two values (horizontal, vertical).\n',
  ),
  'roi?': type('string').describe(
    'Region of interest: Only contents of this rectangular region can be detected as foreground. Everything outside is considered background and will be removed. The rectangle is defined as two x/y coordinates in the format "x1 y1 x2 y2". The coordinates can be in absolute pixels (suffix \'px\') or relative to the width/height of the image (suffix \'%\'). By default, the whole image is the region of interest ("0% 0% 100% 100%").\n',
  ),
  'scale?': type('string').describe(
    'Scales the subject relative to the total image size. Can be any value from "10%" to "100%", or "original" (default). Scaling the subject implies "position=center" (unless specified otherwise).\n',
  ),
  'semitransparency?': type('boolean').describe(
    'Whether to have semi-transparent regions in the result (default: true). NOTE: Semitransparency is currently only supported for car windows (this might change in the future). Other objects are returned without semitransparency, even if set to true.\n',
  ),
  'size?': type("'preview' | 'full' | 'auto'").describe(
    'Maximum output image resolution:\n"preview" (default) = Resize image to 0.25 megapixels (e.g. 625×400 pixels) – 0.25 credits per image,\n"full" = Use original image resolution, up to 25 megapixels (e.g. 6250x4000) with formats ZIP or JPG, or up to 10 megapixels (e.g. 4000x2500) with PNG – 1 credit per image),\n"auto" = Use highest available resolution (based on image size and available credits).\n\nFor backwards-compatibility this parameter also accepts the values "medium" (up to 1.5 megapixels) and "hd" (up to 4 megapixels) for 1 credit per image. The value "full" is also available under the name "4k" and the value "preview" is aliased as "small" and "regular".\n',
  ),
  'type?': type("'auto' | 'person' | 'product' | 'car'").describe(
    'Foreground type:\n"auto" = Automatically detect kind of foreground,\n"person" = Use person(s) as foreground,\n"product" = Use product(s) as foreground.\n"car" = Use car as foreground,\n',
  ),
  'type_level?': type("'none' | 1 | 2 | 'latest'").describe(
    'Classification level of the detected foreground type:\n"none" = No classification (X-Type Header won\'t bet set on the response)\n"1" = Use coarse classification classes: [person, product, animal, car, other]\n"2" = Use more specific classification classes: [person, product, animal, car, car_interior, car_part, transportation, graphics, other]\n"latest" = Always use the latest classification classes available\n',
  ),
})

export type RemoveBgMultipart = typeof RemoveBgMultipartSchema.infer

export const APIKeyHeaderSecurityScheme = { in: 'header', name: 'X-API-Key', type: 'apiKey' }

export const getAccountHandler = defineHandler({})

export const postImproveHandler = defineHandler({
  form: { '~standard': ImprovementProgramJsonSchema['~standard'] },
  json: { '~standard': ImprovementProgramJsonSchema['~standard'] },
})

export const postRemovebgHandler = defineHandler({
  form: {
    '~standard': type({
      'add_shadow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Whether to add an artificial shadow to the result (default: false). NOTE: Adding shadows is currently only supported for car photos. Other subjects are returned without shadow, even if set to true (this might change in the future).\n',
        ),
      'bg_color?': type('string').describe(
        'Adds a solid color background. Can be a hex color code (e.g. 81d4fa, fff) or a color name (e.g. green). For semi-transparency, 4-/8-digit hex codes are also supported (e.g. 81d4fa77). (If this parameter is present, the other bg_ parameters must be empty.)\n',
      ),
      'bg_image_url?': type('string').describe(
        'Adds a background image from a URL. The image is centered and resized to fill the canvas while preserving the aspect ratio, unless it already has the exact same dimensions as the foreground image. (If this parameter is present, the other bg_ parameters must be empty.)',
      ),
      'channels?': type("'rgba' | 'alpha'").describe(
        'Request either the finalized image ("rgba", default) or an alpha mask ("alpha"). Note: Since remove.bg also applies RGB color corrections on edges, using only the alpha mask often leads to a lower final image quality. Therefore "rgba" is recommended.\n',
      ),
      'crop?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Whether to crop off all empty regions (default: false). Note that cropping has no effect on the amount of charged credits.\n',
        ),
      'crop_margin?': type('string').describe(
        'Adds a margin around the cropped subject (default: 0). Can be an absolute value (e.g. "30px") or relative to the subject size (e.g. "10%"). Can be a single value (all sides), two values (top/bottom and left/right) or four values (top, right, bottom, left). This parameter only has an effect when "crop=true". The maximum margin that can be added on each side is 50% of the subject dimensions or 500 pixels.\n',
      ),
      'format?': type("'auto' | 'png' | 'jpg' | 'zip'").describe(
        'Result image format:\n"auto" = Use PNG format if transparent regions exist, otherwise use JPG format (default),\n"png" = PNG format with alpha transparency,\n"jpg" = JPG format, no transparency,\n"zip" = ZIP format, contains color image and alpha matte image, supports transparency (recommended).\n',
      ),
      'image_file_b64?': type('string').describe(
        'Source image file (base64-encoded string). (If this parameter is present, the other image source parameters must be empty.)',
      ),
      'image_url?': type('string').describe(
        'Source image URL. (If this parameter is present, the other image source parameters must be empty.)',
      ),
      'position?': type('string').describe(
        'Positions the subject within the image canvas. Can be "original" (default unless "scale" is given), "center" (default when "scale" is given) or a value from "0%" to "100%" (both horizontal and vertical) or two values (horizontal, vertical).\n',
      ),
      'roi?': type('string').describe(
        'Region of interest: Only contents of this rectangular region can be detected as foreground. Everything outside is considered background and will be removed. The rectangle is defined as two x/y coordinates in the format "x1 y1 x2 y2". The coordinates can be in absolute pixels (suffix \'px\') or relative to the width/height of the image (suffix \'%\'). By default, the whole image is the region of interest ("0% 0% 100% 100%").\n',
      ),
      'scale?': type('string').describe(
        'Scales the subject relative to the total image size. Can be any value from "10%" to "100%", or "original" (default). Scaling the subject implies "position=center" (unless specified otherwise).\n',
      ),
      'semitransparency?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Whether to have semi-transparent regions in the result (default: true). NOTE: Semitransparency is currently only supported for car windows (this might change in the future). Other objects are returned without semitransparency, even if set to true.\n',
        ),
      'size?': type("'preview' | 'full' | 'auto'").describe(
        'Maximum output image resolution:\n"preview" (default) = Resize image to 0.25 megapixels (e.g. 625×400 pixels) – 0.25 credits per image,\n"full" = Use original image resolution, up to 25 megapixels (e.g. 6250x4000) with formats ZIP or JPG, or up to 10 megapixels (e.g. 4000x2500) with PNG – 1 credit per image),\n"auto" = Use highest available resolution (based on image size and available credits).\n\nFor backwards-compatibility this parameter also accepts the values "medium" (up to 1.5 megapixels) and "hd" (up to 4 megapixels) for 1 credit per image. The value "full" is also available under the name "4k" and the value "preview" is aliased as "small" and "regular".\n',
      ),
      'type?': type("'auto' | 'person' | 'product' | 'car'").describe(
        'Foreground type:\n"auto" = Automatically detect kind of foreground,\n"person" = Use person(s) as foreground,\n"product" = Use product(s) as foreground.\n"car" = Use car as foreground,\n',
      ),
      'type_level?': type("'none' | 1 | 2 | 'latest'").describe(
        'Classification level of the detected foreground type:\n"none" = No classification (X-Type Header won\'t bet set on the response)\n"1" = Use coarse classification classes: [person, product, animal, car, other]\n"2" = Use more specific classification classes: [person, product, animal, car, car_interior, car_part, transportation, graphics, other]\n"latest" = Always use the latest classification classes available\n',
      ),
    })['~standard'],
  },
  json: { '~standard': RemoveBgJsonSchema['~standard'] },
  response: { '~standard': RemoveBgJsonResponseSchema['~standard'] },
})
