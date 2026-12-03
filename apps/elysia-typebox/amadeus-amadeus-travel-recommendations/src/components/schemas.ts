import { t } from 'elysia'

export const Error400Schema = t.Object(
  {
    errors: t.Optional(
      t.Array(
        t.Object(
          {
            code: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'A machine-readable error code from the Amadeus Canned Messages table, that will enable the API Consumers code to handle this type of error',
              }),
            ),
            detail: t.Optional(
              t.String({
                description:
                  'An easy-to-read explanation specific to this occurrence of the problem. It should give the API consumer an idea of what went wrong and how to recover from it. Like the title, this field’s value can be localized.',
              }),
            ),
            source: t.Optional(
              t.Object(
                {
                  example: t.Optional(
                    t.String({
                      description: 'A sample input to guide the user when resolving this issue',
                    }),
                  ),
                  parameter: t.Optional(
                    t.String({
                      description:
                        'The key of the URI path or query parameter that caused the error',
                    }),
                  ),
                  pointer: t.Optional(
                    t.String({
                      description:
                        'A JSON Pointer [RFC6901] to the associated entity in the request body that caused this error',
                    }),
                  ),
                },
                { title: 'Error_Source' },
              ),
            ),
            status: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'The [HTTP status code](https://www.iana.org/assignments/http-status-codes/http-status-codes.xhtml) of this response. This is present only in terminal errors which cause an unsuccessful response. In the case of multiple errors, they must all have the same status.',
              }),
            ),
            title: t.Optional(
              t.String({
                description:
                  'An error title from the Canned Messages table with a 1:1 correspondence to the error code. This may be localized',
              }),
            ),
          },
          { title: 'Error', description: 'The Error Definition' },
        ),
      ),
    ),
  },
  { title: 'Error 400', description: 'A set of errors' },
)

export const Error500Schema = t.Object(
  {
    errors: t.Optional(
      t.Array(
        t.Object(
          {
            code: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'A machine-readable error code from the Amadeus Canned Messages table, that will enable the API Consumers code to handle this type of error',
              }),
            ),
            detail: t.Optional(
              t.String({
                description:
                  'An easy-to-read explanation specific to this occurrence of the problem. It should give the API consumer an idea of what went wrong and how to recover from it. Like the title, this field’s value can be localized.',
              }),
            ),
            source: t.Optional(
              t.Object(
                {
                  example: t.Optional(
                    t.String({
                      description: 'A sample input to guide the user when resolving this issue',
                    }),
                  ),
                  parameter: t.Optional(
                    t.String({
                      description:
                        'The key of the URI path or query parameter that caused the error',
                    }),
                  ),
                  pointer: t.Optional(
                    t.String({
                      description:
                        'A JSON Pointer [RFC6901] to the associated entity in the request body that caused this error',
                    }),
                  ),
                },
                { title: 'Error_Source' },
              ),
            ),
            status: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'The [HTTP status code](https://www.iana.org/assignments/http-status-codes/http-status-codes.xhtml) of this response. This is present only in terminal errors which cause an unsuccessful response. In the case of multiple errors, they must all have the same status.',
              }),
            ),
            title: t.Optional(
              t.String({
                description:
                  'An error title from the Canned Messages table with a 1:1 correspondence to the error code. This may be localized',
              }),
            ),
          },
          { title: 'Error', description: 'The Error Definition' },
        ),
      ),
    ),
  },
  { title: 'Error 500', description: 'A set of errors' },
)

export const MetaSchema = t.Object(
  {
    count: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Total number of object(s) retrieved',
      }),
    ),
    links: t.Optional(
      t.Object(
        { self: t.Optional(t.String({ format: 'url', description: 'Link to the same page.' })) },
        { title: 'Links', description: 'Links related to the returned object(s)' },
      ),
    ),
  },
  { title: 'Meta', description: 'Meta information about the returned object(s) in "data"' },
)

export const RecommendedLocationSchema = t.Intersect(
  [
    t.Object(
      {
        geoCode: t.Optional(
          t.Object(
            {
              latitude: t.Optional(
                t.Number({
                  format: 'float',
                  minimum: -90,
                  maximum: 90,
                  example: 48.85837,
                  description:
                    'Latitude of the position expressed in decimal degrees (WSG 84), e.g. 6.244203. A positive value denotes northern hemisphere or the equator, and a negative value denotes southern hemisphere. The number of digits to represent the precision of the coordinate.',
                }),
              ),
              longitude: t.Optional(
                t.Number({
                  format: 'float',
                  minimum: -180,
                  maximum: 180,
                  example: 2.294481,
                  description:
                    'Longitude of the position expressed in decimal degrees (WSG 84), e.g. -75.581211. A positive value denotes east longitude or the prime meridian, and a negative value denotes west longitude.  The number of digits to represent the precision of the coordinate.',
                }),
              ),
            },
            {
              title: 'GeoCode',
              description:
                'Geographic coordinates describing the position of any location on the surface of Earth',
            },
          ),
        ),
        iataCode: t.Optional(t.String({ example: 'PAR', description: 'IATA location code' })),
        name: t.Optional(
          t.String({
            example: 'Eiffel Tower',
            description: 'Label associated to the location (e.g. Eiffel Tower, Madison Square)',
          }),
        ),
        subtype: t.Optional(
          t.String({
            description: 'Location sub-type (e.g. airport, port, rail-station, restaurant, atm...)',
          }),
        ),
      },
      {
        title: 'Location',
        description: 'Description of a particular point or place in physical space',
      },
    ),
    t.Object({
      relevance: t.Optional(
        t.Number({
          description: 'percentage of similarity.\n\n0 for not similar to 1 for exactly the same',
        }),
      ),
      type: t.Optional(t.String({ description: 'Ressource type' })),
    }),
  ],
  { title: '', description: 'Similar Location' },
)

export const WarningSchema = t.Object(
  {
    code: t.Integer({
      maximum: 9007199254740991,
      description:
        'A machine-readable error code from the Canned Messages table, that will enable the API Consumers code to handle this type of error',
    }),
    detail: t.Optional(
      t.String({
        description:
          'An easy-to-read explanation specific to this occurrence of the problem. It should give the API consumer an idea of what went wrong and how to recover from it. Like the title, this field’s value can be localized.',
      }),
    ),
    source: t.Optional(
      t.Object(
        {
          example: t.Optional(
            t.String({ description: 'A sample input to guide the user when resolving this issu' }),
          ),
          parameter: t.Optional(
            t.String({
              description: 'The key of the URI path or query parameter that caused the error',
            }),
          ),
          pointer: t.Optional(
            t.String({
              description:
                'A JSON Pointer [RFC6901] to the associated entity in the request body that caused this error',
            }),
          ),
        },
        { title: 'Warning_Source', description: 'The Warning Source Definition' },
      ),
    ),
    title: t.String({
      description:
        'An error title from the Canned Messages table with a 1:1 correspondence to the error code. This may be localized',
    }),
  },
  { title: 'Warning', description: 'The Warning Definition' },
)
