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

export const RecommendedLocationSchema = z
  .intersection(
    z
      .object({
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
        iataCode: z
          .string()
          .meta({ description: 'IATA location code', examples: ['PAR'] })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Label associated to the location (e.g. Eiffel Tower, Madison Square)',
            examples: ['Eiffel Tower'],
          })
          .exactOptional(),
        subtype: z
          .string()
          .meta({
            description: 'Location sub-type (e.g. airport, port, rail-station, restaurant, atm...)',
          })
          .exactOptional(),
      })
      .meta({ description: 'Description of a particular point or place in physical space' }),
    z.object({
      relevance: z
        .number()
        .meta({
          description: 'percentage of similarity.\n\n0 for not similar to 1 for exactly the same',
        })
        .exactOptional(),
      type: z.string().meta({ description: 'Ressource type' }).exactOptional(),
    }),
  )
  .meta({ description: 'Similar Location' })

export type RecommendedLocation = z.infer<typeof RecommendedLocationSchema>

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

export const getReferenceDataRecommendedLocationsHandler = defineHandler({
  query: z.object({
    cityCodes: z.string(),
    travelerCountryCode: z.string().length(2).default('FR').exactOptional(),
    destinationCountryCodes: z.string().exactOptional(),
  }),
  response: z.object({
    data: z.array(RecommendedLocationSchema).exactOptional(),
    meta: MetaSchema.exactOptional(),
    warnings: z.array(WarningSchema).exactOptional(),
  }),
})
