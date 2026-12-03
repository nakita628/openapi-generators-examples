import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ImageSchema = Schema.Struct({
  frames: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of frames in this GIF.',
      jsonSchemaExamples: ['15'],
    }),
  ),
  height: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The height of this GIF in pixels.',
      jsonSchemaExamples: ['200'],
    }),
  ),
  mp4: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL for this GIF in .MP4 format.',
      jsonSchemaExamples: ['https://media1.giphy.com/media/cZ7rmKfFYOvYI/giphy.mp4'],
    }),
  ),
  mp4_size: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The size in bytes of the .MP4 file corresponding to this GIF.',
      jsonSchemaExamples: ['25123'],
    }),
  ),
  size: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The size of this GIF in bytes.',
      jsonSchemaExamples: ['32381'],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The publicly-accessible direct URL for this GIF.',
      jsonSchemaExamples: ['https://media1.giphy.com/media/cZ7rmKfFYOvYI/200.gif'],
    }),
  ),
  webp: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL for this GIF in .webp format.',
      jsonSchemaExamples: ['https://media1.giphy.com/media/cZ7rmKfFYOvYI/giphy.webp'],
    }),
  ),
  webp_size: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The size in bytes of the .webp file corresponding to this GIF.',
      jsonSchemaExamples: ['12321'],
    }),
  ),
  width: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The width of this GIF in pixels.',
      jsonSchemaExamples: ['320'],
    }),
  ),
})

export type Image = Schema.Schema.Type<typeof ImageSchema>

export const UserSchema = Schema.Struct({
  avatar_url: Schema.optionalKey(
    Schema.String.annotate({
      description: "The URL for this user's avatar image.",
      jsonSchemaExamples: ['https://media1.giphy.com/avatars/election2016/XwYrZi5H87o6.gif'],
    }),
  ),
  banner_url: Schema.optionalKey(
    Schema.String.annotate({
      description: "The URL for the banner image that appears atop this user's profile page.",
      jsonSchemaExamples: ['https://media4.giphy.com/avatars/cheezburger/XkuejOhoGLE6.jpg'],
    }),
  ),
  display_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The display name associated with this user (contains formatting the base username might not).',
      jsonSchemaExamples: ['JoeCool4000'],
    }),
  ),
  profile_url: Schema.optionalKey(
    Schema.String.annotate({
      description: "The URL for this user's profile.",
      jsonSchemaExamples: ['https://giphy.com/cheezburger/'],
    }),
  ),
  twitter: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Twitter username associated with this user, if applicable.',
      jsonSchemaExamples: ['@joecool4000'],
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The username associated with this user.',
      jsonSchemaExamples: ['joecool4000'],
    }),
  ),
}).annotate({
  description:
    "The User Object contains information about the user associated with a GIF and URLs to assets such as that user's avatar image, profile, and more.",
})

export type User = Schema.Schema.Type<typeof UserSchema>

export const GifSchema = Schema.Struct({
  bitly_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique bit.ly URL for this GIF',
      jsonSchemaExamples: ['http://gph.is/1gsWDcL'],
    }),
  ),
  content_url: Schema.optionalKey(Schema.String.annotate({ description: 'Currently unused' })),
  create_datetime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date this GIF was added to the GIPHY database.',
      jsonSchemaExamples: ['2013-08-01 12:41:48'],
    }),
  ),
  embded_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A URL used for embedding this GIF',
      jsonSchemaExamples: ['http://giphy.com/embed/YsTs5ltWtEhnq'],
    }),
  ),
  featured_tags: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'Tag name' })).annotate({
      description:
        'An array of featured tags for this GIF (Note: Not available when using the Public Beta Key)\n',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: "This GIF's unique ID",
      jsonSchemaExamples: ['YsTs5ltWtEhnq'],
    }),
  ),
  images: Schema.optionalKey(
    Schema.Struct({
      downsized: Schema.optionalKey(
        (() => {
          const M0 = ImageSchema
          const M1 = Schema.Unknown.annotate({
            description: 'Data surrounding a version of this GIF downsized to be under 2mb.',
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
      downsized_large: Schema.optionalKey(
        (() => {
          const M0 = ImageSchema
          const M1 = Schema.Unknown.annotate({
            description: 'Data surrounding a version of this GIF downsized to be under 8mb.',
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
      downsized_medium: Schema.optionalKey(
        (() => {
          const M0 = ImageSchema
          const M1 = Schema.Unknown.annotate({
            description: 'Data surrounding a version of this GIF downsized to be under 5mb.',
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
      downsized_small: Schema.optionalKey(
        (() => {
          const M0 = ImageSchema
          const M1 = Schema.Unknown.annotate({
            description: 'Data surrounding a version of this GIF downsized to be under 200kb.',
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
      downsized_still: Schema.optionalKey(
        (() => {
          const M0 = ImageSchema
          const M1 = Schema.Unknown.annotate({
            description:
              'Data surrounding a static preview image of the downsized version of this GIF.',
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
      fixed_height: Schema.optionalKey(
        (() => {
          const M0 = ImageSchema
          const M1 = Schema.Unknown.annotate({
            description:
              'Data surrounding versions of this GIF with a fixed height of 200 pixels. Good for mobile use.',
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
      fixed_height_downsampled: Schema.optionalKey(
        (() => {
          const M0 = ImageSchema
          const M1 = Schema.Unknown.annotate({
            description:
              'Data surrounding versions of this GIF with a fixed height of 200 pixels and the number of frames reduced to 6.',
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
      fixed_height_small: Schema.optionalKey(
        (() => {
          const M0 = ImageSchema
          const M1 = Schema.Unknown.annotate({
            description:
              'Data surrounding versions of this GIF with a fixed height of 100 pixels. Good for mobile keyboards.',
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
      fixed_height_small_still: Schema.optionalKey(
        (() => {
          const M0 = ImageSchema
          const M1 = Schema.Unknown.annotate({
            description:
              'Data surrounding a static image of this GIF with a fixed height of 100 pixels.',
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
      fixed_height_still: Schema.optionalKey(
        (() => {
          const M0 = ImageSchema
          const M1 = Schema.Unknown.annotate({
            description:
              'Data surrounding a static image of this GIF with a fixed height of 200 pixels.',
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
      fixed_width: Schema.optionalKey(
        (() => {
          const M0 = ImageSchema
          const M1 = Schema.Unknown.annotate({
            description:
              'Data surrounding versions of this GIF with a fixed width of 200 pixels. Good for mobile use.',
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
      fixed_width_downsampled: Schema.optionalKey(
        (() => {
          const M0 = ImageSchema
          const M1 = Schema.Unknown.annotate({
            description:
              'Data surrounding versions of this GIF with a fixed width of 200 pixels and the number of frames reduced to 6.',
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
      fixed_width_small: Schema.optionalKey(
        (() => {
          const M0 = ImageSchema
          const M1 = Schema.Unknown.annotate({
            description:
              'Data surrounding versions of this GIF with a fixed width of 100 pixels. Good for mobile keyboards.',
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
      fixed_width_small_still: Schema.optionalKey(
        (() => {
          const M0 = ImageSchema
          const M1 = Schema.Unknown.annotate({
            description:
              'Data surrounding a static image of this GIF with a fixed width of 100 pixels.',
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
      fixed_width_still: Schema.optionalKey(
        (() => {
          const M0 = ImageSchema
          const M1 = Schema.Unknown.annotate({
            description:
              'Data surrounding a static image of this GIF with a fixed width of 200 pixels.',
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
      looping: Schema.optionalKey(
        (() => {
          const M0 = ImageSchema
          const M1 = Schema.Unknown.annotate({
            description: 'Data surrounding a version of this GIF set to loop for 15 seconds.',
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
      original: Schema.optionalKey(
        (() => {
          const M0 = ImageSchema
          const M1 = Schema.Unknown.annotate({
            description: 'Data surrounding the original version of this GIF. Good for desktop use.',
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
      original_still: Schema.optionalKey(
        (() => {
          const M0 = ImageSchema
          const M1 = Schema.Unknown.annotate({
            description: 'Data surrounding a static preview image of the original GIF.',
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
      preview: Schema.optionalKey(
        (() => {
          const M0 = ImageSchema
          const M1 = Schema.Unknown.annotate({
            description:
              'Data surrounding a version of this GIF in .MP4 format limited to 50kb that displays the first 1-2 seconds of the GIF.',
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
      preview_gif: Schema.optionalKey(
        (() => {
          const M0 = ImageSchema
          const M1 = Schema.Unknown.annotate({
            description:
              'Data surrounding a version of this GIF limited to 50kb that displays the first 1-2 seconds of the GIF.',
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    }).annotate({
      description: 'An object containing data for various available formats and sizes of this GIF.',
    }),
  ),
  import_datetime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: "The creation or upload date from this GIF's source.",
      jsonSchemaExamples: ['2013-08-01 12:41:48'],
    }),
  ),
  rating: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The MPAA-style rating for this content. Examples include Y, G, PG, PG-13 and R',
      jsonSchemaExamples: ['g'],
    }),
  ),
  slug: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique slug used in this GIF's URL",
      jsonSchemaExamples: ['confused-flying-YsTs5ltWtEhnq'],
    }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The page on which this GIF was found',
      jsonSchemaExamples: [
        'http://www.reddit.com/r/reactiongifs/comments/1xpyaa/superman_goes_to_hollywood/',
      ],
    }),
  ),
  source_post_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL of the webpage on which this GIF was found.',
      jsonSchemaExamples: ['http://cheezburger.com/5282328320'],
    }),
  ),
  source_tld: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The top level domain of the source URL.',
      jsonSchemaExamples: ['cheezburger.com'],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'Tag name' })).annotate({
      description:
        'An array of tags for this GIF (Note: Not available when using the Public Beta Key)\n',
    }),
  ),
  trending_datetime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date on which this gif was marked trending, if applicable.',
      jsonSchemaExamples: ['2013-08-01 12:41:48'],
    }),
  ),
  type: Schema.Literal('gif')
    .pipe(Schema.withDecodingDefault(Effect.succeed('gif')))
    .annotate({ description: 'Type of the gif. By default, this is almost always gif' }),
  update_datetime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date on which this GIF was last updated.',
      jsonSchemaExamples: ['2013-08-01 12:41:48'],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique URL for this GIF',
      jsonSchemaExamples: ['http://giphy.com/gifs/confused-flying-YsTs5ltWtEhnq'],
    }),
  ),
  user: Schema.optionalKey(UserSchema),
  username: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The username this GIF is attached to, if applicable',
      jsonSchemaExamples: ['JoeCool4000'],
    }),
  ),
})

export type Gif = Schema.Schema.Type<typeof GifSchema>

export const MetaSchema = Schema.Struct({
  msg: Schema.optionalKey(
    Schema.String.annotate({ description: 'HTTP Response Message', jsonSchemaExamples: ['OK'] }),
  ),
  response_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique ID paired with this response from the API.',
      jsonSchemaExamples: ['57eea03c72381f86e05c35d2'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'HTTP Response Code',
      jsonSchemaExamples: [200],
    }),
  ),
}).annotate({
  description:
    'The Meta Object contains basic information regarding the request, whether it was successful, and the response given by the API.  Check `responses` to see a description of types of response codes the API might give you under different cirumstances.\n',
})

export type Meta = Schema.Schema.Type<typeof MetaSchema>

export const PaginationSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total number of items returned.',
      jsonSchemaExamples: [25],
    }),
  ),
  offset: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Position in pagination.',
      jsonSchemaExamples: [75],
    }),
  ),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total number of items available.',
      jsonSchemaExamples: [250],
    }),
  ),
}).annotate({
  description:
    'The Pagination Object contains information relating to the number of total results available as well as the number of results fetched and their relative positions.\n',
})

export type Pagination = Schema.Schema.Type<typeof PaginationSchema>

export const GifIdParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt32())
export const GifIdsParamsSchema = Schema.String
export const LangParamsSchema = Schema.String
export const LimitParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt32())
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(25)))
export const OffsetParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt32())
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
export const QueryParamsSchema = Schema.String
export const RatingParamsSchema = Schema.String
export const TagParamsSchema = Schema.String
export const TermParamsSchema = Schema.String

export const ApiKeySecurityScheme = { in: 'query', name: 'api_key', type: 'apiKey' }

export const BadRequestResponse = {
  description: 'Your request was formatted incorrectly or missing required parameters.',
}
export const ForbiddenResponse = {
  description:
    "You weren't authorized to make your request; most likely this indicates an issue with your API Key.",
}
export const NotFoundResponse = {
  description:
    'The particular GIF you are requesting was not found. This occurs, for example, if you request a GIF by an id that does not exist.',
}
export const TooManyRequestsResponse = {
  description:
    'Your API Key is making too many requests. Read about [requesting a Production Key](https://developers.giphy.com/docs/#access) to upgrade your API Key rate limits.\n',
}

export const getGifsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(GifSchema)),
      meta: Schema.optionalKey(MetaSchema),
      pagination: Schema.optionalKey(PaginationSchema),
    }),
  ),
})

export const getGifsRandomHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      tag: Schema.optionalKey(Schema.String),
      rating: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(GifSchema), meta: Schema.optionalKey(MetaSchema) }),
  ),
})

export const getGifsSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      q: Schema.String,
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      rating: Schema.optionalKey(Schema.String),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(GifSchema)),
      meta: Schema.optionalKey(MetaSchema),
      pagination: Schema.optionalKey(PaginationSchema),
    }),
  ),
})

export const getGifsTranslateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ s: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(GifSchema), meta: Schema.optionalKey(MetaSchema) }),
  ),
})

export const getGifsTrendingHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      rating: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(GifSchema)),
      meta: Schema.optionalKey(MetaSchema),
      pagination: Schema.optionalKey(PaginationSchema),
    }),
  ),
})

export const getGifsGifIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      gifId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(GifSchema), meta: Schema.optionalKey(MetaSchema) }),
  ),
})

export const getStickersRandomHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      tag: Schema.optionalKey(Schema.String),
      rating: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(GifSchema), meta: Schema.optionalKey(MetaSchema) }),
  ),
})

export const getStickersSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      q: Schema.String,
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      rating: Schema.optionalKey(Schema.String),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(GifSchema)),
      meta: Schema.optionalKey(MetaSchema),
      pagination: Schema.optionalKey(PaginationSchema),
    }),
  ),
})

export const getStickersTranslateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ s: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(GifSchema), meta: Schema.optionalKey(MetaSchema) }),
  ),
})

export const getStickersTrendingHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      rating: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(GifSchema)),
      meta: Schema.optionalKey(MetaSchema),
      pagination: Schema.optionalKey(PaginationSchema),
    }),
  ),
})
