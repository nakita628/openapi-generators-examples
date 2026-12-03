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

export const RecommendedLocationSchema = Type.Intersect(
  [
    Type.Object(
      {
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
        iataCode: Type.Optional(
          Type.String({ description: 'IATA location code', examples: ['PAR'] }),
        ),
        name: Type.Optional(
          Type.String({
            description: 'Label associated to the location (e.g. Eiffel Tower, Madison Square)',
            examples: ['Eiffel Tower'],
          }),
        ),
        subtype: Type.Optional(
          Type.String({
            description: 'Location sub-type (e.g. airport, port, rail-station, restaurant, atm...)',
          }),
        ),
      },
      { description: 'Description of a particular point or place in physical space' },
    ),
    Type.Object({
      relevance: Type.Optional(
        Type.Number({
          description: 'percentage of similarity.\n\n0 for not similar to 1 for exactly the same',
        }),
      ),
      type: Type.Optional(Type.String({ description: 'Ressource type' })),
    }),
  ],
  { ref: 'RecommendedLocation', description: 'Similar Location' },
)

export type RecommendedLocation = Static<typeof RecommendedLocationSchema>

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
