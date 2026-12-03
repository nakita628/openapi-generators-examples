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

export const RecommendedLocationSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.pipe(
        v.partial(
          v.object({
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
            iataCode: v.pipe(
              v.string(),
              v.description('IATA location code'),
              v.metadata({ examples: ['PAR'] }),
            ),
            name: v.pipe(
              v.string(),
              v.description('Label associated to the location (e.g. Eiffel Tower, Madison Square)'),
              v.metadata({ examples: ['Eiffel Tower'] }),
            ),
            subtype: v.pipe(
              v.string(),
              v.description(
                'Location sub-type (e.g. airport, port, rail-station, restaurant, atm...)',
              ),
            ),
          }),
        ),
        v.description('Description of a particular point or place in physical space'),
      ),
      v.partial(
        v.object({
          relevance: v.pipe(
            v.number(),
            v.description(
              'percentage of similarity.\n\n0 for not similar to 1 for exactly the same',
            ),
          ),
          type: v.pipe(v.string(), v.description('Ressource type')),
        }),
      ),
    ]),
    v.description('Similar Location'),
  ),
  v.metadata({ ref: 'RecommendedLocation' }),
)

export type RecommendedLocation = v.InferOutput<typeof RecommendedLocationSchema>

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
