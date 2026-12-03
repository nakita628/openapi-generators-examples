import * as v from 'valibot'

export const Error400Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        errors: v.array(
          v.pipe(
            v.partial(
              v.object({
                code: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'A machine-readable error code from the Amadeus Canned Messages table, that will enable the API Consumers code to handle this type of error',
                  ),
                ),
                detail: v.pipe(
                  v.string(),
                  v.description(
                    'An easy-to-read explanation specific to this occurrence of the problem. It should give the API consumer an idea of what went wrong and how to recover from it. Like the title, this field’s value can be localized.',
                  ),
                ),
                source: v.partial(
                  v.object({
                    example: v.pipe(
                      v.string(),
                      v.description('A sample input to guide the user when resolving this issue'),
                    ),
                    parameter: v.pipe(
                      v.string(),
                      v.description(
                        'The key of the URI path or query parameter that caused the error',
                      ),
                    ),
                    pointer: v.pipe(
                      v.string(),
                      v.description(
                        'A JSON Pointer [RFC6901] to the associated entity in the request body that caused this error',
                      ),
                    ),
                  }),
                ),
                status: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The [HTTP status code](https://www.iana.org/assignments/http-status-codes/http-status-codes.xhtml) of this response. This is present only in terminal errors which cause an unsuccessful response. In the case of multiple errors, they must all have the same status.',
                  ),
                ),
                title: v.pipe(
                  v.string(),
                  v.description(
                    'An error title from the Canned Messages table with a 1:1 correspondence to the error code. This may be localized',
                  ),
                ),
              }),
            ),
            v.description('The Error Definition'),
          ),
        ),
      }),
    ),
    v.description('A set of errors'),
  ),
  v.metadata({ ref: 'Error_400' }),
)

export type Error400 = v.InferOutput<typeof Error400Schema>

export const Error500Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        errors: v.array(
          v.pipe(
            v.partial(
              v.object({
                code: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'A machine-readable error code from the Amadeus Canned Messages table, that will enable the API Consumers code to handle this type of error',
                  ),
                ),
                detail: v.pipe(
                  v.string(),
                  v.description(
                    'An easy-to-read explanation specific to this occurrence of the problem. It should give the API consumer an idea of what went wrong and how to recover from it. Like the title, this field’s value can be localized.',
                  ),
                ),
                source: v.partial(
                  v.object({
                    example: v.pipe(
                      v.string(),
                      v.description('A sample input to guide the user when resolving this issue'),
                    ),
                    parameter: v.pipe(
                      v.string(),
                      v.description(
                        'The key of the URI path or query parameter that caused the error',
                      ),
                    ),
                    pointer: v.pipe(
                      v.string(),
                      v.description(
                        'A JSON Pointer [RFC6901] to the associated entity in the request body that caused this error',
                      ),
                    ),
                  }),
                ),
                status: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The [HTTP status code](https://www.iana.org/assignments/http-status-codes/http-status-codes.xhtml) of this response. This is present only in terminal errors which cause an unsuccessful response. In the case of multiple errors, they must all have the same status.',
                  ),
                ),
                title: v.pipe(
                  v.string(),
                  v.description(
                    'An error title from the Canned Messages table with a 1:1 correspondence to the error code. This may be localized',
                  ),
                ),
              }),
            ),
            v.description('The Error Definition'),
          ),
        ),
      }),
    ),
    v.description('A set of errors'),
  ),
  v.metadata({ ref: 'Error_500' }),
)

export type Error500 = v.InferOutput<typeof Error500Schema>

export const MetaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        count: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          v.description('Total number of object(s) retrieved'),
        ),
        links: v.pipe(
          v.partial(
            v.object({
              self: v.pipe(v.pipe(v.string(), v.url()), v.description('Link to the same page.')),
            }),
          ),
          v.description('Links related to the returned object(s)'),
        ),
      }),
    ),
    v.description('Meta information about the returned object(s) in "data"'),
  ),
  v.metadata({ ref: 'Meta' }),
)

export type Meta = v.InferOutput<typeof MetaSchema>

export const WarningSchema = v.pipe(
  v.pipe(
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'A machine-readable error code from the Canned Messages table, that will enable the API Consumers code to handle this type of error',
        ),
      ),
      detail: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An easy-to-read explanation specific to this occurrence of the problem. It should give the API consumer an idea of what went wrong and how to recover from it. Like the title, this field’s value can be localized.',
          ),
        ),
      ),
      source: v.optional(
        v.pipe(
          v.partial(
            v.object({
              example: v.pipe(
                v.string(),
                v.description('A sample input to guide the user when resolving this issu'),
              ),
              parameter: v.pipe(
                v.string(),
                v.description('The key of the URI path or query parameter that caused the error'),
              ),
              pointer: v.pipe(
                v.string(),
                v.description(
                  'A JSON Pointer [RFC6901] to the associated entity in the request body that caused this error',
                ),
              ),
            }),
          ),
          v.description('The Warning Source Definition'),
        ),
      ),
      title: v.pipe(
        v.string(),
        v.description(
          'An error title from the Canned Messages table with a 1:1 correspondence to the error code. This may be localized',
        ),
      ),
    }),
    v.description('The Warning Definition'),
  ),
  v.metadata({ ref: 'Warning' }),
)

export type Warning = v.InferOutput<typeof WarningSchema>

export const CategoryRatedAreasSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.partial(
        v.object({
          categoryScores: v.pipe(
            v.partial(
              v.object({
                nightLife: v.pipe(
                  v.partial(
                    v.object({
                      overall: v.pipe(
                        v.number(),
                        v.description(
                          'score of nigh life possibility from 0 (nothing to do at night) to 100 (many night activities to enjoy)',
                        ),
                      ),
                    }),
                  ),
                  v.description('night life category'),
                ),
                restaurant: v.pipe(
                  v.partial(
                    v.object({
                      overall: v.pipe(
                        v.number(),
                        v.description(
                          'score of eating possibility from 0 (no place to eat) to 100 (many restaurants to enjoy)',
                        ),
                      ),
                      vegetarian: v.pipe(
                        v.number(),
                        v.description(
                          'score of vegetatian eating possibility from 0 (no place to eat vegetatian) to 100 (many restaurants to enjoy)',
                        ),
                      ),
                    }),
                  ),
                  v.description('restaurant category'),
                ),
                shopping: v.pipe(
                  v.partial(
                    v.object({
                      luxury: v.pipe(
                        v.number(),
                        v.description(
                          'score of luxury shopping possibility from 0 (no luxury shop) to 100 (many luxury shops to enjoy)',
                        ),
                      ),
                      overall: v.pipe(
                        v.number(),
                        v.description(
                          'score of shopping possibility from 0 (no shop) to 100 (many shops to enjoy)',
                        ),
                      ),
                    }),
                  ),
                  v.description('shopping category'),
                ),
                sight: v.pipe(
                  v.partial(
                    v.object({
                      beachAndPark: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'score of outdoor activity possibility from 0 (no outdoor spaces) to 100 (many parks or beaches to enjoy)',
                        ),
                      ),
                      historical: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'score of historical discovery possibility from 0 (no historical site) to 100 (many historical site to enjoy)',
                        ),
                      ),
                      overall: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'score of sight seeing possibility from 0 (nothing to see) to 100 (many sceneries to enjoy)',
                        ),
                      ),
                    }),
                  ),
                  v.description('sight category'),
                ),
              }),
            ),
            v.description('category scoring of the location'),
          ),
          geoCode: v.pipe(
            v.partial(
              v.object({
                latitude: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                    v.minValue(-90),
                    v.maxValue(90),
                  ),
                  v.description(
                    'Latitude of the position expressed in decimal degrees (WSG 84), e.g. 6.244203. A positive value denotes northern hemisphere or the equator, and a negative value denotes southern hemisphere. The number of digits to represent the precision of the coordinate.',
                  ),
                  v.metadata({ examples: [48.85837] }),
                ),
                longitude: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                    v.minValue(-180),
                    v.maxValue(180),
                  ),
                  v.description(
                    'Longitude of the position expressed in decimal degrees (WSG 84), e.g. -75.581211. A positive value denotes east longitude or the prime meridian, and a negative value denotes west longitude.  The number of digits to represent the precision of the coordinate.',
                  ),
                  v.metadata({ examples: [2.294481] }),
                ),
              }),
            ),
            v.description(
              'Geographic coordinates describing the position of any location on the surface of Earth',
            ),
          ),
          radius: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Radius of the area in meters'),
          ),
        }),
      ),
      v.pipe(
        v.partial(
          v.object({
            type: v.pipe(
              v.string(),
              v.description('Type of the manipulatd resource'),
              v.metadata({ examples: ['PNR'] }),
            ),
          }),
        ),
        v.description('Identification of a specific version of a resource  '),
      ),
    ]),
    v.description(''),
  ),
  v.metadata({ ref: 'category-rated-areas' }),
)

export type CategoryRatedAreas = v.InferOutput<typeof CategoryRatedAreasSchema>
