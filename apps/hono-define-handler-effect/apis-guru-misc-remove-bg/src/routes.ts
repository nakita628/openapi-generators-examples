import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AuthFailedSchema = Schema.Struct({
  errors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        title: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Error message',
            jsonSchemaExamples: ['Missing API Key'],
          }),
        ),
      }),
    ),
  ),
})

export type AuthFailed = Schema.Schema.Type<typeof AuthFailedSchema>

export const ImprovementProgramJsonSchema = Schema.Struct({
  image_file_b64: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Source image file (base64-encoded string). (If this parameter is present, the other image source parameters must be empty.)',
      jsonSchemaExamples: [''],
    }),
  ),
  image_filename: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Filename of the image, if not provided it will be autodetected form the submitted data.',
      jsonSchemaExamples: ['car.jpg'],
    }),
  ),
  image_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Source image URL. (If this parameter is present, the other image source parameters must be empty.)',
      jsonSchemaExamples: ['https://www.remove.bg/example-hd.jpg'],
    }),
  ),
  tag: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Images with the same tag are grouped together.',
      jsonSchemaExamples: ['batch_1_2020'],
    }),
  ),
})

export type ImprovementProgramJson = Schema.Schema.Type<typeof ImprovementProgramJsonSchema>

export const ImprovementProgramJsonResponseSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of the submitted image',
      jsonSchemaExamples: ['fe09820b-be79-4511-8836-679583529882'],
    }),
  ),
})

export type ImprovementProgramJsonResponse = Schema.Schema.Type<
  typeof ImprovementProgramJsonResponseSchema
>

export const ImprovementProgramMultipartSchema = Schema.Struct({
  image_file: Schema.optionalKey(
    Schema.instanceOf(File).annotate({
      description:
        'Source image file (binary). (If this parameter is present, the other image source parameters must be empty.)',
    }),
  ),
  image_file_b64: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Source image file (base64-encoded string). (If this parameter is present, the other image source parameters must be empty.)',
      jsonSchemaExamples: [''],
    }),
  ),
  image_filename: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Filename of the image, if not provided it will be autodetected form the submitted data.',
    }),
  ),
  image_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Source image URL. (If this parameter is present, the other image source parameters must be empty.)',
      jsonSchemaExamples: ['https://www.remove.bg/example-hd.jpg'],
    }),
  ),
  tag: Schema.optionalKey(
    Schema.String.annotate({ description: 'Images with the same tag are grouped together.' }),
  ),
})

export type ImprovementProgramMultipart = Schema.Schema.Type<
  typeof ImprovementProgramMultipartSchema
>

export const RateLimitSchema = Schema.Struct({
  errors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        title: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Error message',
            jsonSchemaExamples: ['Rate limit exceeded'],
          }),
        ),
      }),
    ),
  ),
})

export type RateLimit = Schema.Schema.Type<typeof RateLimitSchema>

export const RemoveBgJsonSchema = Schema.Struct({
  add_shadow: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Whether to add an artificial shadow to the result (default: false). NOTE: Adding shadows is currently only supported for car photos. Other subjects are returned without shadow, even if set to true (this might change in the future).\n',
  }),
  bg_color: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Adds a solid color background. Can be a hex color code (e.g. 81d4fa, fff) or a color name (e.g. green). For semi-transparency, 4-/8-digit hex codes are also supported (e.g. 81d4fa77). (If this parameter is present, the other bg_ parameters must be empty.)\n',
      jsonSchemaExamples: [''],
    }),
  ),
  bg_image_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Adds a background image from a URL. The image is centered and resized to fill the canvas while preserving the aspect ratio, unless it already has the exact same dimensions as the foreground image. (If this parameter is present, the other bg_ parameters must be empty.)',
      jsonSchemaExamples: [''],
    }),
  ),
  channels: Schema.Literals(['rgba', 'alpha'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('rgba')))
    .annotate({
      description:
        'Request either the finalized image ("rgba", default) or an alpha mask ("alpha"). Note: Since remove.bg also applies RGB color corrections on edges, using only the alpha mask often leads to a lower final image quality. Therefore "rgba" is recommended.\n',
    }),
  crop: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Whether to crop off all empty regions (default: false). Note that cropping has no effect on the amount of charged credits.\n',
  }),
  crop_margin: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))).annotate({
    description:
      'Adds a margin around the cropped subject (default: 0). Can be an absolute value (e.g. "30px") or relative to the subject size (e.g. "10%"). Can be a single value (all sides), two values (top/bottom and left/right) or four values (top, right, bottom, left). This parameter only has an effect when "crop=true". The maximum margin that can be added on each side is 50% of the subject dimensions or 500 pixels.\n',
  }),
  format: Schema.Literals(['auto', 'png', 'jpg', 'zip'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('auto')))
    .annotate({
      description:
        'Result image format:\n"auto" = Use PNG format if transparent regions exist, otherwise use JPG format (default),\n"png" = PNG format with alpha transparency,\n"jpg" = JPG format, no transparency,\n"zip" = ZIP format, contains color image and alpha matte image, supports transparency (recommended).\n',
    }),
  image_file_b64: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Source image file (base64-encoded string). (If this parameter is present, the other image source parameters must be empty.)',
      jsonSchemaExamples: [''],
    }),
  ),
  image_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Source image URL. (If this parameter is present, the other image source parameters must be empty.)',
      jsonSchemaExamples: ['https://www.remove.bg/example-hd.jpg'],
    }),
  ),
  position: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('original'))).annotate({
    description:
      'Positions the subject within the image canvas. Can be "original" (default unless "scale" is given), "center" (default when "scale" is given) or a value from "0%" to "100%" (both horizontal and vertical) or two values (horizontal, vertical).\n',
  }),
  roi: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0% 0% 100% 100%'))).annotate({
    description:
      'Region of interest: Only contents of this rectangular region can be detected as foreground. Everything outside is considered background and will be removed. The rectangle is defined as two x/y coordinates in the format "x1 y1 x2 y2". The coordinates can be in absolute pixels (suffix \'px\') or relative to the width/height of the image (suffix \'%\'). By default, the whole image is the region of interest ("0% 0% 100% 100%").\n',
  }),
  scale: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('original'))).annotate({
    description:
      'Scales the subject relative to the total image size. Can be any value from "10%" to "100%", or "original" (default). Scaling the subject implies "position=center" (unless specified otherwise).\n',
  }),
  semitransparency: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      'Whether to have semi-transparent regions in the result (default: true). NOTE: Semitransparency is currently only supported for car windows (this might change in the future). Other objects are returned without semitransparency, even if set to true.\n',
  }),
  size: Schema.Literals(['preview', 'full', 'auto'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('preview')))
    .annotate({
      description:
        'Maximum output image resolution:\n"preview" (default) = Resize image to 0.25 megapixels (e.g. 625×400 pixels) – 0.25 credits per image,\n"full" = Use original image resolution, up to 25 megapixels (e.g. 6250x4000) with formats ZIP or JPG, or up to 10 megapixels (e.g. 4000x2500) with PNG – 1 credit per image),\n"auto" = Use highest available resolution (based on image size and available credits).\n\nFor backwards-compatibility this parameter also accepts the values "medium" (up to 1.5 megapixels) and "hd" (up to 4 megapixels) for 1 credit per image. The value "full" is also available under the name "4k" and the value "preview" is aliased as "small" and "regular".\n',
    }),
  type: Schema.Literals(['auto', 'person', 'product', 'car'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('auto')))
    .annotate({
      description:
        'Foreground type:\n"auto" = Automatically detect kind of foreground,\n"person" = Use person(s) as foreground,\n"product" = Use product(s) as foreground.\n"car" = Use car as foreground,\n',
    }),
  type_level: Schema.Literals(['none', 1, 2, 'latest'])
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        'Classification level of the detected foreground type:\n"none" = No classification (X-Type Header won\'t bet set on the response)\n"1" = Use coarse classification classes: [person, product, animal, car, other]\n"2" = Use more specific classification classes: [person, product, animal, car, car_interior, car_part, transportation, graphics, other]\n"latest" = Always use the latest classification classes available\n',
    }),
})

export type RemoveBgJson = Schema.Schema.Type<typeof RemoveBgJsonSchema>

export const RemoveBgJsonResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      foreground_height: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Height of the foreground image. In case the input image resolution is higher than the limit (> 25 megapixels) this value is expressed with respect to the input image resolution.',
          jsonSchemaExamples: [100],
        }),
      ),
      foreground_left: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Left position of the foreground image along the horizontal axis. In case the input image resolution is higher than the limit (> 25 megapixels) this value is expressed with respect to the input image resolution.',
          jsonSchemaExamples: [0],
        }),
      ),
      foreground_top: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Top position of the foreground image along the vertical axis. In case the input image resolution is higher than the limit (> 25 megapixels) this value is expressed with respect to the input image resolution.',
          jsonSchemaExamples: [0],
        }),
      ),
      foreground_width: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Width of the foreground image. In case the input image resolution is higher than the limit (> 25 megapixels) this value is expressed with respect to the input image resolution.',
          jsonSchemaExamples: [100],
        }),
      ),
      result_b64: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Base64 encoded string of result image',
          jsonSchemaExamples: ['iVBORw0KGgoAAAANSUhEUgAAAIsAAACFC...'],
        }),
      ),
    }),
  ),
})

export type RemoveBgJsonResponse = Schema.Schema.Type<typeof RemoveBgJsonResponseSchema>

export const RemoveBgMultipartSchema = Schema.Struct({
  add_shadow: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Whether to add an artificial shadow to the result (default: false). NOTE: Adding shadows is currently only supported for car photos. Other subjects are returned without shadow, even if set to true (this might change in the future).\n',
  }),
  bg_color: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Adds a solid color background. Can be a hex color code (e.g. 81d4fa, fff) or a color name (e.g. green). For semi-transparency, 4-/8-digit hex codes are also supported (e.g. 81d4fa77). (If this parameter is present, the other bg_ parameters must be empty.)\n',
      jsonSchemaExamples: [''],
    }),
  ),
  bg_image_file: Schema.optionalKey(
    Schema.instanceOf(File).annotate({
      description:
        'Adds a background image from a file (binary). The image is centered and resized to fill the canvas while preserving the aspect ratio, unless it already has the exact same dimensions as the foreground image. (If this parameter is present, the other bg_ parameters must be empty.)',
    }),
  ),
  bg_image_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Adds a background image from a URL. The image is centered and resized to fill the canvas while preserving the aspect ratio, unless it already has the exact same dimensions as the foreground image. (If this parameter is present, the other bg_ parameters must be empty.)',
      jsonSchemaExamples: [''],
    }),
  ),
  channels: Schema.Literals(['rgba', 'alpha'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('rgba')))
    .annotate({
      description:
        'Request either the finalized image ("rgba", default) or an alpha mask ("alpha"). Note: Since remove.bg also applies RGB color corrections on edges, using only the alpha mask often leads to a lower final image quality. Therefore "rgba" is recommended.\n',
    }),
  crop: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Whether to crop off all empty regions (default: false). Note that cropping has no effect on the amount of charged credits.\n',
  }),
  crop_margin: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))).annotate({
    description:
      'Adds a margin around the cropped subject (default: 0). Can be an absolute value (e.g. "30px") or relative to the subject size (e.g. "10%"). Can be a single value (all sides), two values (top/bottom and left/right) or four values (top, right, bottom, left). This parameter only has an effect when "crop=true". The maximum margin that can be added on each side is 50% of the subject dimensions or 500 pixels.\n',
  }),
  format: Schema.Literals(['auto', 'png', 'jpg', 'zip'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('auto')))
    .annotate({
      description:
        'Result image format:\n"auto" = Use PNG format if transparent regions exist, otherwise use JPG format (default),\n"png" = PNG format with alpha transparency,\n"jpg" = JPG format, no transparency,\n"zip" = ZIP format, contains color image and alpha matte image, supports transparency (recommended).\n',
    }),
  image_file: Schema.optionalKey(
    Schema.instanceOf(File).annotate({
      description:
        'Source image file (binary). (If this parameter is present, the other image source parameters must be empty.)',
    }),
  ),
  image_file_b64: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Source image file (base64-encoded string). (If this parameter is present, the other image source parameters must be empty.)',
      jsonSchemaExamples: [''],
    }),
  ),
  image_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Source image URL. (If this parameter is present, the other image source parameters must be empty.)',
      jsonSchemaExamples: ['https://www.remove.bg/example-hd.jpg'],
    }),
  ),
  position: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('original'))).annotate({
    description:
      'Positions the subject within the image canvas. Can be "original" (default unless "scale" is given), "center" (default when "scale" is given) or a value from "0%" to "100%" (both horizontal and vertical) or two values (horizontal, vertical).\n',
  }),
  roi: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0% 0% 100% 100%'))).annotate({
    description:
      'Region of interest: Only contents of this rectangular region can be detected as foreground. Everything outside is considered background and will be removed. The rectangle is defined as two x/y coordinates in the format "x1 y1 x2 y2". The coordinates can be in absolute pixels (suffix \'px\') or relative to the width/height of the image (suffix \'%\'). By default, the whole image is the region of interest ("0% 0% 100% 100%").\n',
  }),
  scale: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('original'))).annotate({
    description:
      'Scales the subject relative to the total image size. Can be any value from "10%" to "100%", or "original" (default). Scaling the subject implies "position=center" (unless specified otherwise).\n',
  }),
  semitransparency: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      'Whether to have semi-transparent regions in the result (default: true). NOTE: Semitransparency is currently only supported for car windows (this might change in the future). Other objects are returned without semitransparency, even if set to true.\n',
  }),
  size: Schema.Literals(['preview', 'full', 'auto'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('preview')))
    .annotate({
      description:
        'Maximum output image resolution:\n"preview" (default) = Resize image to 0.25 megapixels (e.g. 625×400 pixels) – 0.25 credits per image,\n"full" = Use original image resolution, up to 25 megapixels (e.g. 6250x4000) with formats ZIP or JPG, or up to 10 megapixels (e.g. 4000x2500) with PNG – 1 credit per image),\n"auto" = Use highest available resolution (based on image size and available credits).\n\nFor backwards-compatibility this parameter also accepts the values "medium" (up to 1.5 megapixels) and "hd" (up to 4 megapixels) for 1 credit per image. The value "full" is also available under the name "4k" and the value "preview" is aliased as "small" and "regular".\n',
    }),
  type: Schema.Literals(['auto', 'person', 'product', 'car'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('auto')))
    .annotate({
      description:
        'Foreground type:\n"auto" = Automatically detect kind of foreground,\n"person" = Use person(s) as foreground,\n"product" = Use product(s) as foreground.\n"car" = Use car as foreground,\n',
    }),
  type_level: Schema.Literals(['none', 1, 2, 'latest'])
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        'Classification level of the detected foreground type:\n"none" = No classification (X-Type Header won\'t bet set on the response)\n"1" = Use coarse classification classes: [person, product, animal, car, other]\n"2" = Use more specific classification classes: [person, product, animal, car, car_interior, car_part, transportation, graphics, other]\n"latest" = Always use the latest classification classes available\n',
    }),
})

export type RemoveBgMultipart = Schema.Schema.Type<typeof RemoveBgMultipartSchema>

export const APIKeyHeaderSecurityScheme = { in: 'header', name: 'X-API-Key', type: 'apiKey' }

export const getAccountHandler = defineHandler({})

export const postImproveHandler = defineHandler({
  form: Schema.toStandardSchemaV1(ImprovementProgramJsonSchema),
  json: Schema.toStandardSchemaV1(ImprovementProgramJsonSchema),
})

export const postRemovebgHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      add_shadow: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description:
            'Whether to add an artificial shadow to the result (default: false). NOTE: Adding shadows is currently only supported for car photos. Other subjects are returned without shadow, even if set to true (this might change in the future).\n',
        }),
      bg_color: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Adds a solid color background. Can be a hex color code (e.g. 81d4fa, fff) or a color name (e.g. green). For semi-transparency, 4-/8-digit hex codes are also supported (e.g. 81d4fa77). (If this parameter is present, the other bg_ parameters must be empty.)\n',
          jsonSchemaExamples: [''],
        }),
      ),
      bg_image_url: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Adds a background image from a URL. The image is centered and resized to fill the canvas while preserving the aspect ratio, unless it already has the exact same dimensions as the foreground image. (If this parameter is present, the other bg_ parameters must be empty.)',
          jsonSchemaExamples: [''],
        }),
      ),
      channels: Schema.Literals(['rgba', 'alpha'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('rgba')))
        .annotate({
          description:
            'Request either the finalized image ("rgba", default) or an alpha mask ("alpha"). Note: Since remove.bg also applies RGB color corrections on edges, using only the alpha mask often leads to a lower final image quality. Therefore "rgba" is recommended.\n',
        }),
      crop: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description:
            'Whether to crop off all empty regions (default: false). Note that cropping has no effect on the amount of charged credits.\n',
        }),
      crop_margin: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))).annotate(
        {
          description:
            'Adds a margin around the cropped subject (default: 0). Can be an absolute value (e.g. "30px") or relative to the subject size (e.g. "10%"). Can be a single value (all sides), two values (top/bottom and left/right) or four values (top, right, bottom, left). This parameter only has an effect when "crop=true". The maximum margin that can be added on each side is 50% of the subject dimensions or 500 pixels.\n',
        },
      ),
      format: Schema.Literals(['auto', 'png', 'jpg', 'zip'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('auto')))
        .annotate({
          description:
            'Result image format:\n"auto" = Use PNG format if transparent regions exist, otherwise use JPG format (default),\n"png" = PNG format with alpha transparency,\n"jpg" = JPG format, no transparency,\n"zip" = ZIP format, contains color image and alpha matte image, supports transparency (recommended).\n',
        }),
      image_file_b64: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Source image file (base64-encoded string). (If this parameter is present, the other image source parameters must be empty.)',
          jsonSchemaExamples: [''],
        }),
      ),
      image_url: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Source image URL. (If this parameter is present, the other image source parameters must be empty.)',
          jsonSchemaExamples: ['https://www.remove.bg/example-hd.jpg'],
        }),
      ),
      position: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('original')),
      ).annotate({
        description:
          'Positions the subject within the image canvas. Can be "original" (default unless "scale" is given), "center" (default when "scale" is given) or a value from "0%" to "100%" (both horizontal and vertical) or two values (horizontal, vertical).\n',
      }),
      roi: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('0% 0% 100% 100%')),
      ).annotate({
        description:
          'Region of interest: Only contents of this rectangular region can be detected as foreground. Everything outside is considered background and will be removed. The rectangle is defined as two x/y coordinates in the format "x1 y1 x2 y2". The coordinates can be in absolute pixels (suffix \'px\') or relative to the width/height of the image (suffix \'%\'). By default, the whole image is the region of interest ("0% 0% 100% 100%").\n',
      }),
      scale: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('original')),
      ).annotate({
        description:
          'Scales the subject relative to the total image size. Can be any value from "10%" to "100%", or "original" (default). Scaling the subject implies "position=center" (unless specified otherwise).\n',
      }),
      semitransparency: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
        .annotate({
          description:
            'Whether to have semi-transparent regions in the result (default: true). NOTE: Semitransparency is currently only supported for car windows (this might change in the future). Other objects are returned without semitransparency, even if set to true.\n',
        }),
      size: Schema.Literals(['preview', 'full', 'auto'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('preview')))
        .annotate({
          description:
            'Maximum output image resolution:\n"preview" (default) = Resize image to 0.25 megapixels (e.g. 625×400 pixels) – 0.25 credits per image,\n"full" = Use original image resolution, up to 25 megapixels (e.g. 6250x4000) with formats ZIP or JPG, or up to 10 megapixels (e.g. 4000x2500) with PNG – 1 credit per image),\n"auto" = Use highest available resolution (based on image size and available credits).\n\nFor backwards-compatibility this parameter also accepts the values "medium" (up to 1.5 megapixels) and "hd" (up to 4 megapixels) for 1 credit per image. The value "full" is also available under the name "4k" and the value "preview" is aliased as "small" and "regular".\n',
        }),
      type: Schema.Literals(['auto', 'person', 'product', 'car'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('auto')))
        .annotate({
          description:
            'Foreground type:\n"auto" = Automatically detect kind of foreground,\n"person" = Use person(s) as foreground,\n"product" = Use product(s) as foreground.\n"car" = Use car as foreground,\n',
        }),
      type_level: Schema.Literals(['none', 1, 2, 'latest'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({
          description:
            'Classification level of the detected foreground type:\n"none" = No classification (X-Type Header won\'t bet set on the response)\n"1" = Use coarse classification classes: [person, product, animal, car, other]\n"2" = Use more specific classification classes: [person, product, animal, car, car_interior, car_part, transportation, graphics, other]\n"latest" = Always use the latest classification classes available\n',
        }),
    }),
  ),
  json: Schema.toStandardSchemaV1(RemoveBgJsonSchema),
  response: Schema.toStandardSchemaV1(RemoveBgJsonResponseSchema),
})
