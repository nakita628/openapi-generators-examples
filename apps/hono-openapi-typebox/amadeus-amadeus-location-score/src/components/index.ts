import { Type, type Static } from 'typebox'

export const Error400Schema = Type.Object(
  {
    errors: Type.Optional(
      Type.Array(
        Type.Object(
          {
            code: Type.Optional(
              Type.Integer({
                description:
                  'A machine-readable error code from the Amadeus Canned Messages table, that will enable the API Consumers code to handle this type of error',
              }),
            ),
            detail: Type.Optional(
              Type.String({
                description:
                  'An easy-to-read explanation specific to this occurrence of the problem. It should give the API consumer an idea of what went wrong and how to recover from it. Like the title, this field’s value can be localized.',
              }),
            ),
            source: Type.Optional(
              Type.Object({
                example: Type.Optional(
                  Type.String({
                    description: 'A sample input to guide the user when resolving this issue',
                  }),
                ),
                parameter: Type.Optional(
                  Type.String({
                    description: 'The key of the URI path or query parameter that caused the error',
                  }),
                ),
                pointer: Type.Optional(
                  Type.String({
                    description:
                      'A JSON Pointer [RFC6901] to the associated entity in the request body that caused this error',
                  }),
                ),
              }),
            ),
            status: Type.Optional(
              Type.Integer({
                description:
                  'The [HTTP status code](https://www.iana.org/assignments/http-status-codes/http-status-codes.xhtml) of this response. This is present only in terminal errors which cause an unsuccessful response. In the case of multiple errors, they must all have the same status.',
              }),
            ),
            title: Type.Optional(
              Type.String({
                description:
                  'An error title from the Canned Messages table with a 1:1 correspondence to the error code. This may be localized',
              }),
            ),
          },
          { description: 'The Error Definition' },
        ),
      ),
    ),
  },
  { ref: 'Error_400', description: 'A set of errors' },
)

export type Error400 = Static<typeof Error400Schema>

export const Error500Schema = Type.Object(
  {
    errors: Type.Optional(
      Type.Array(
        Type.Object(
          {
            code: Type.Optional(
              Type.Integer({
                description:
                  'A machine-readable error code from the Amadeus Canned Messages table, that will enable the API Consumers code to handle this type of error',
              }),
            ),
            detail: Type.Optional(
              Type.String({
                description:
                  'An easy-to-read explanation specific to this occurrence of the problem. It should give the API consumer an idea of what went wrong and how to recover from it. Like the title, this field’s value can be localized.',
              }),
            ),
            source: Type.Optional(
              Type.Object({
                example: Type.Optional(
                  Type.String({
                    description: 'A sample input to guide the user when resolving this issue',
                  }),
                ),
                parameter: Type.Optional(
                  Type.String({
                    description: 'The key of the URI path or query parameter that caused the error',
                  }),
                ),
                pointer: Type.Optional(
                  Type.String({
                    description:
                      'A JSON Pointer [RFC6901] to the associated entity in the request body that caused this error',
                  }),
                ),
              }),
            ),
            status: Type.Optional(
              Type.Integer({
                description:
                  'The [HTTP status code](https://www.iana.org/assignments/http-status-codes/http-status-codes.xhtml) of this response. This is present only in terminal errors which cause an unsuccessful response. In the case of multiple errors, they must all have the same status.',
              }),
            ),
            title: Type.Optional(
              Type.String({
                description:
                  'An error title from the Canned Messages table with a 1:1 correspondence to the error code. This may be localized',
              }),
            ),
          },
          { description: 'The Error Definition' },
        ),
      ),
    ),
  },
  { ref: 'Error_500', description: 'A set of errors' },
)

export type Error500 = Static<typeof Error500Schema>

export const MetaSchema = Type.Object(
  {
    count: Type.Optional(
      Type.Integer({ minimum: 0, description: 'Total number of object(s) retrieved' }),
    ),
    links: Type.Optional(
      Type.Object(
        { self: Type.Optional(Type.String({ description: 'Link to the same page.' })) },
        { description: 'Links related to the returned object(s)' },
      ),
    ),
  },
  { ref: 'Meta', description: 'Meta information about the returned object(s) in "data"' },
)

export type Meta = Static<typeof MetaSchema>

export const WarningSchema = Type.Object(
  {
    code: Type.Integer({
      description:
        'A machine-readable error code from the Canned Messages table, that will enable the API Consumers code to handle this type of error',
    }),
    detail: Type.Optional(
      Type.String({
        description:
          'An easy-to-read explanation specific to this occurrence of the problem. It should give the API consumer an idea of what went wrong and how to recover from it. Like the title, this field’s value can be localized.',
      }),
    ),
    source: Type.Optional(
      Type.Object(
        {
          example: Type.Optional(
            Type.String({
              description: 'A sample input to guide the user when resolving this issu',
            }),
          ),
          parameter: Type.Optional(
            Type.String({
              description: 'The key of the URI path or query parameter that caused the error',
            }),
          ),
          pointer: Type.Optional(
            Type.String({
              description:
                'A JSON Pointer [RFC6901] to the associated entity in the request body that caused this error',
            }),
          ),
        },
        { description: 'The Warning Source Definition' },
      ),
    ),
    title: Type.String({
      description:
        'An error title from the Canned Messages table with a 1:1 correspondence to the error code. This may be localized',
    }),
  },
  { ref: 'Warning', description: 'The Warning Definition' },
)

export type Warning = Static<typeof WarningSchema>

export const CategoryRatedAreasSchema = Type.Intersect(
  [
    Type.Object({
      categoryScores: Type.Optional(
        Type.Object(
          {
            nightLife: Type.Optional(
              Type.Object(
                {
                  overall: Type.Optional(
                    Type.Number({
                      description:
                        'score of nigh life possibility from 0 (nothing to do at night) to 100 (many night activities to enjoy)',
                    }),
                  ),
                },
                { description: 'night life category' },
              ),
            ),
            restaurant: Type.Optional(
              Type.Object(
                {
                  overall: Type.Optional(
                    Type.Number({
                      description:
                        'score of eating possibility from 0 (no place to eat) to 100 (many restaurants to enjoy)',
                    }),
                  ),
                  vegetarian: Type.Optional(
                    Type.Number({
                      description:
                        'score of vegetatian eating possibility from 0 (no place to eat vegetatian) to 100 (many restaurants to enjoy)',
                    }),
                  ),
                },
                { description: 'restaurant category' },
              ),
            ),
            shopping: Type.Optional(
              Type.Object(
                {
                  luxury: Type.Optional(
                    Type.Number({
                      description:
                        'score of luxury shopping possibility from 0 (no luxury shop) to 100 (many luxury shops to enjoy)',
                    }),
                  ),
                  overall: Type.Optional(
                    Type.Number({
                      description:
                        'score of shopping possibility from 0 (no shop) to 100 (many shops to enjoy)',
                    }),
                  ),
                },
                { description: 'shopping category' },
              ),
            ),
            sight: Type.Optional(
              Type.Object(
                {
                  beachAndPark: Type.Optional(
                    Type.Integer({
                      description:
                        'score of outdoor activity possibility from 0 (no outdoor spaces) to 100 (many parks or beaches to enjoy)',
                    }),
                  ),
                  historical: Type.Optional(
                    Type.Integer({
                      description:
                        'score of historical discovery possibility from 0 (no historical site) to 100 (many historical site to enjoy)',
                    }),
                  ),
                  overall: Type.Optional(
                    Type.Integer({
                      description:
                        'score of sight seeing possibility from 0 (nothing to see) to 100 (many sceneries to enjoy)',
                    }),
                  ),
                },
                { description: 'sight category' },
              ),
            ),
          },
          { description: 'category scoring of the location' },
        ),
      ),
      geoCode: Type.Optional(
        Type.Object(
          {
            latitude: Type.Optional(
              Type.Number({
                minimum: -90,
                maximum: 90,
                description:
                  'Latitude of the position expressed in decimal degrees (WSG 84), e.g. 6.244203. A positive value denotes northern hemisphere or the equator, and a negative value denotes southern hemisphere. The number of digits to represent the precision of the coordinate.',
                examples: [48.85837],
              }),
            ),
            longitude: Type.Optional(
              Type.Number({
                minimum: -180,
                maximum: 180,
                description:
                  'Longitude of the position expressed in decimal degrees (WSG 84), e.g. -75.581211. A positive value denotes east longitude or the prime meridian, and a negative value denotes west longitude.  The number of digits to represent the precision of the coordinate.',
                examples: [2.294481],
              }),
            ),
          },
          {
            description:
              'Geographic coordinates describing the position of any location on the surface of Earth',
          },
        ),
      ),
      radius: Type.Optional(Type.Integer({ description: 'Radius of the area in meters' })),
    }),
    Type.Object(
      {
        type: Type.Optional(
          Type.String({ description: 'Type of the manipulatd resource', examples: ['PNR'] }),
        ),
      },
      { description: 'Identification of a specific version of a resource  ' },
    ),
  ],
  { ref: 'category-rated-areas', description: '' },
)

export type CategoryRatedAreas = Static<typeof CategoryRatedAreasSchema>
