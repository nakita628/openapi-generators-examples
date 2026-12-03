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

export const CategoryRatedAreasSchema = t.Intersect(
  [
    t.Object({
      categoryScores: t.Optional(
        t.Object(
          {
            nightLife: t.Optional(
              t.Object(
                {
                  overall: t.Optional(
                    t.Number({
                      description:
                        'score of nigh life possibility from 0 (nothing to do at night) to 100 (many night activities to enjoy)',
                    }),
                  ),
                },
                { description: 'night life category' },
              ),
            ),
            restaurant: t.Optional(
              t.Object(
                {
                  overall: t.Optional(
                    t.Number({
                      description:
                        'score of eating possibility from 0 (no place to eat) to 100 (many restaurants to enjoy)',
                    }),
                  ),
                  vegetarian: t.Optional(
                    t.Number({
                      description:
                        'score of vegetatian eating possibility from 0 (no place to eat vegetatian) to 100 (many restaurants to enjoy)',
                    }),
                  ),
                },
                { description: 'restaurant category' },
              ),
            ),
            shopping: t.Optional(
              t.Object(
                {
                  luxury: t.Optional(
                    t.Number({
                      description:
                        'score of luxury shopping possibility from 0 (no luxury shop) to 100 (many luxury shops to enjoy)',
                    }),
                  ),
                  overall: t.Optional(
                    t.Number({
                      description:
                        'score of shopping possibility from 0 (no shop) to 100 (many shops to enjoy)',
                    }),
                  ),
                },
                { description: 'shopping category' },
              ),
            ),
            sight: t.Optional(
              t.Object(
                {
                  beachAndPark: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'score of outdoor activity possibility from 0 (no outdoor spaces) to 100 (many parks or beaches to enjoy)',
                    }),
                  ),
                  historical: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'score of historical discovery possibility from 0 (no historical site) to 100 (many historical site to enjoy)',
                    }),
                  ),
                  overall: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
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
      radius: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Radius of the area in meters' }),
      ),
    }),
    t.Object(
      {
        type: t.Optional(
          t.String({ example: 'PNR', description: 'Type of the manipulatd resource' }),
        ),
      },
      {
        title: 'Abstract Resource',
        description: 'Identification of a specific version of a resource  ',
      },
    ),
  ],
  { title: 'scored-locations', description: '' },
)
