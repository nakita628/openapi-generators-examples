import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const Error400Schema = z
  .object({
    errors: z
      .array(
        z
          .object({
            code: z
              .int()
              .meta({
                description:
                  'A machine-readable error code from the Amadeus Canned Messages table, that will enable the API Consumers code to handle this type of error',
              })
              .exactOptional(),
            detail: z
              .string()
              .meta({
                description:
                  'An easy-to-read explanation specific to this occurrence of the problem. It should give the API consumer an idea of what went wrong and how to recover from it. Like the title, this field’s value can be localized.',
              })
              .exactOptional(),
            source: z
              .object({
                example: z
                  .string()
                  .meta({
                    description: 'A sample input to guide the user when resolving this issue',
                  })
                  .exactOptional(),
                parameter: z
                  .string()
                  .meta({
                    description: 'The key of the URI path or query parameter that caused the error',
                  })
                  .exactOptional(),
                pointer: z
                  .string()
                  .meta({
                    description:
                      'A JSON Pointer [RFC6901] to the associated entity in the request body that caused this error',
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            status: z
              .int()
              .meta({
                description:
                  'The [HTTP status code](https://www.iana.org/assignments/http-status-codes/http-status-codes.xhtml) of this response. This is present only in terminal errors which cause an unsuccessful response. In the case of multiple errors, they must all have the same status.',
              })
              .exactOptional(),
            title: z
              .string()
              .meta({
                description:
                  'An error title from the Canned Messages table with a 1:1 correspondence to the error code. This may be localized',
              })
              .exactOptional(),
          })
          .meta({ description: 'The Error Definition' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A set of errors' })

export type Error400 = z.infer<typeof Error400Schema>

export const Error500Schema = z
  .object({
    errors: z
      .array(
        z
          .object({
            code: z
              .int()
              .meta({
                description:
                  'A machine-readable error code from the Amadeus Canned Messages table, that will enable the API Consumers code to handle this type of error',
              })
              .exactOptional(),
            detail: z
              .string()
              .meta({
                description:
                  'An easy-to-read explanation specific to this occurrence of the problem. It should give the API consumer an idea of what went wrong and how to recover from it. Like the title, this field’s value can be localized.',
              })
              .exactOptional(),
            source: z
              .object({
                example: z
                  .string()
                  .meta({
                    description: 'A sample input to guide the user when resolving this issue',
                  })
                  .exactOptional(),
                parameter: z
                  .string()
                  .meta({
                    description: 'The key of the URI path or query parameter that caused the error',
                  })
                  .exactOptional(),
                pointer: z
                  .string()
                  .meta({
                    description:
                      'A JSON Pointer [RFC6901] to the associated entity in the request body that caused this error',
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            status: z
              .int()
              .meta({
                description:
                  'The [HTTP status code](https://www.iana.org/assignments/http-status-codes/http-status-codes.xhtml) of this response. This is present only in terminal errors which cause an unsuccessful response. In the case of multiple errors, they must all have the same status.',
              })
              .exactOptional(),
            title: z
              .string()
              .meta({
                description:
                  'An error title from the Canned Messages table with a 1:1 correspondence to the error code. This may be localized',
              })
              .exactOptional(),
          })
          .meta({ description: 'The Error Definition' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A set of errors' })

export type Error500 = z.infer<typeof Error500Schema>

export const MetaSchema = z
  .object({
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().nonnegative())
      .meta({ description: 'Total number of object(s) retrieved' })
      .exactOptional(),
    links: z
      .object({ self: z.url().meta({ description: 'Link to the same page.' }).exactOptional() })
      .meta({ description: 'Links related to the returned object(s)' })
      .exactOptional(),
  })
  .meta({ description: 'Meta information about the returned object(s) in "data"' })

export type Meta = z.infer<typeof MetaSchema>

export const WarningSchema = z
  .object({
    code: z
      .int()
      .meta({
        description:
          'A machine-readable error code from the Canned Messages table, that will enable the API Consumers code to handle this type of error',
      }),
    detail: z
      .string()
      .meta({
        description:
          'An easy-to-read explanation specific to this occurrence of the problem. It should give the API consumer an idea of what went wrong and how to recover from it. Like the title, this field’s value can be localized.',
      })
      .exactOptional(),
    source: z
      .object({
        example: z
          .string()
          .meta({ description: 'A sample input to guide the user when resolving this issu' })
          .exactOptional(),
        parameter: z
          .string()
          .meta({ description: 'The key of the URI path or query parameter that caused the error' })
          .exactOptional(),
        pointer: z
          .string()
          .meta({
            description:
              'A JSON Pointer [RFC6901] to the associated entity in the request body that caused this error',
          })
          .exactOptional(),
      })
      .meta({ description: 'The Warning Source Definition' })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'An error title from the Canned Messages table with a 1:1 correspondence to the error code. This may be localized',
      }),
  })
  .meta({ description: 'The Warning Definition' })

export type Warning = z.infer<typeof WarningSchema>

export const CategoryRatedAreasSchema = z
  .intersection(
    z.object({
      categoryScores: z
        .object({
          nightLife: z
            .object({
              overall: z
                .number()
                .meta({
                  description:
                    'score of nigh life possibility from 0 (nothing to do at night) to 100 (many night activities to enjoy)',
                })
                .exactOptional(),
            })
            .meta({ description: 'night life category' })
            .exactOptional(),
          restaurant: z
            .object({
              overall: z
                .number()
                .meta({
                  description:
                    'score of eating possibility from 0 (no place to eat) to 100 (many restaurants to enjoy)',
                })
                .exactOptional(),
              vegetarian: z
                .number()
                .meta({
                  description:
                    'score of vegetatian eating possibility from 0 (no place to eat vegetatian) to 100 (many restaurants to enjoy)',
                })
                .exactOptional(),
            })
            .meta({ description: 'restaurant category' })
            .exactOptional(),
          shopping: z
            .object({
              luxury: z
                .number()
                .meta({
                  description:
                    'score of luxury shopping possibility from 0 (no luxury shop) to 100 (many luxury shops to enjoy)',
                })
                .exactOptional(),
              overall: z
                .number()
                .meta({
                  description:
                    'score of shopping possibility from 0 (no shop) to 100 (many shops to enjoy)',
                })
                .exactOptional(),
            })
            .meta({ description: 'shopping category' })
            .exactOptional(),
          sight: z
            .object({
              beachAndPark: z
                .int()
                .meta({
                  description:
                    'score of outdoor activity possibility from 0 (no outdoor spaces) to 100 (many parks or beaches to enjoy)',
                })
                .exactOptional(),
              historical: z
                .int()
                .meta({
                  description:
                    'score of historical discovery possibility from 0 (no historical site) to 100 (many historical site to enjoy)',
                })
                .exactOptional(),
              overall: z
                .int()
                .meta({
                  description:
                    'score of sight seeing possibility from 0 (nothing to see) to 100 (many sceneries to enjoy)',
                })
                .exactOptional(),
            })
            .meta({ description: 'sight category' })
            .exactOptional(),
        })
        .meta({ description: 'category scoring of the location' })
        .exactOptional(),
      geoCode: z
        .object({
          latitude: z
            .float32()
            .min(-90)
            .max(90)
            .meta({
              description:
                'Latitude of the position expressed in decimal degrees (WSG 84), e.g. 6.244203. A positive value denotes northern hemisphere or the equator, and a negative value denotes southern hemisphere. The number of digits to represent the precision of the coordinate.',
              examples: [48.85837],
            })
            .exactOptional(),
          longitude: z
            .float32()
            .min(-180)
            .max(180)
            .meta({
              description:
                'Longitude of the position expressed in decimal degrees (WSG 84), e.g. -75.581211. A positive value denotes east longitude or the prime meridian, and a negative value denotes west longitude.  The number of digits to represent the precision of the coordinate.',
              examples: [2.294481],
            })
            .exactOptional(),
        })
        .meta({
          description:
            'Geographic coordinates describing the position of any location on the surface of Earth',
        })
        .exactOptional(),
      radius: z.int().meta({ description: 'Radius of the area in meters' }).exactOptional(),
    }),
    z
      .object({
        type: z
          .string()
          .meta({ description: 'Type of the manipulatd resource', examples: ['PNR'] })
          .exactOptional(),
      })
      .meta({ description: 'Identification of a specific version of a resource  ' }),
  )
  .meta({ description: '' })

export type CategoryRatedAreas = z.infer<typeof CategoryRatedAreasSchema>

export const getLocationAnalyticsCategoryRatedAreasHandler = defineHandler({
  query: z.object({
    latitude: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    longitude: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  response: z.object({
    data: z.array(CategoryRatedAreasSchema).exactOptional(),
    meta: MetaSchema.exactOptional(),
    warnings: z.array(WarningSchema).exactOptional(),
  }),
})
