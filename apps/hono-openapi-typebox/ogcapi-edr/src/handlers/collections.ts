import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const collectionsHandler = new Hono()
  .get(
    '/collections',
    describeRoute({
      tags: ['Capabilities'],
      summary: 'List the avialable collections from the service',
      operationId: 'listCollections',
      responses: {
        '200': {
          description: 'Metadata about the Environmental data collections shared by this API',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    links: Type.Array(
                      Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                      {
                        examples: [
                          {
                            href: 'https://example.org/edr/collections',
                            hreflang: 'en',
                            rel: 'self',
                            type: 'application/yaml',
                          },
                        ],
                      },
                    ),
                    collections: Type.Array(
                      Paths1collections1CollectionIdGetResponses200ContentApplication1jsonSchema,
                    ),
                  }),
                ),
              ),
            },
            'text/html': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
        default: {
          description: 'An error occured.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ code: Type.String(), description: Type.Optional(Type.String()) }),
                ),
              ),
            },
            'text/html': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          bbox: Type.Optional(
            Type.Union([
              Type.Array(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                { minItems: 4, maxItems: 4 },
              ),
              Type.Array(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                { minItems: 6, maxItems: 6 },
              ),
            ]),
          ),
          datetime: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId',
    describeRoute({
      tags: ['Collection metadata'],
      summary: 'List query types supported by the collection',
      description:
        'This will provide information about the query types that are supported by the chosen collection Use content negotiation to request HTML or JSON',
      operationId: 'getQueries',
      responses: {
        '200': {
          description: 'Metadata about the {collectionId} collection shared by this API',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    links: Type.Array(
                      Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                      {
                        examples: [
                          {
                            href: 'https://example.org/service/description.html',
                            hreflang: 'en',
                            rel: 'service-doc',
                            type: 'text/html',
                            title: '',
                          },
                        ],
                      },
                    ),
                    id: Type.String({
                      description: 'id of the collection',
                      examples: ['Metar data'],
                    }),
                    title: Type.Optional(
                      Type.String({
                        description: 'title of the collection',
                        examples: ['Metar observations'],
                      }),
                    ),
                    description: Type.Optional(
                      Type.String({
                        description: 'description of the collection',
                        examples: ['Last 24 hours Metar observations'],
                      }),
                    ),
                    keywords: Type.Optional(
                      Type.Array(Type.String(), {
                        description: 'List of keywords which help to describe the collection',
                      }),
                    ),
                    extent: Type.Object(
                      {
                        spatial: Type.Optional(
                          Type.Object(
                            {
                              bbox: Type.Array(
                                Type.Union(
                                  [
                                    Type.Array(Type.Number(), { minItems: 4, maxItems: 4 }),
                                    Type.Array(Type.Number(), { minItems: 6, maxItems: 6 }),
                                  ],
                                  {
                                    description:
                                      'Each bounding box is provided as four or six numbers, depending on\nwhether the coordinate reference system includes a vertical axis\n(height or depth):\n\n* Lower left corner, coordinate axis 1\n* Lower left corner, coordinate axis 2\n* Minimum value, coordinate axis 3 (optional)\n* Upper right corner, coordinate axis 1\n* Upper right corner, coordinate axis 2\n* Maximum value, coordinate axis 3 (optional)\n\nThe coordinate reference system of the values is WGS 84 longitude/latitude\n(https://www.opengis.net/def/crs/OGC/1.3/CRS84) unless a different coordinate\nreference system is specified in `crs`.\n\nFor WGS 84 longitude/latitude the values are in most cases the sequence of\nminimum longitude, minimum latitude, maximum longitude and maximum latitude.\nHowever, in cases where the box spans the antimeridian the first value\n(west-most box edge) is larger than the third value (east-most box edge).\n\nIf the vertical axis is included, the third and the sixth number are\nthe bottom and the top of the 3-dimensional bounding box.\n\nIf a feature has multiple spatial geometry properties, it is the decision of the\nserver whether only a single spatial geometry property is used to determine\nthe extent or all relevant geometries.',
                                  },
                                ),
                                {
                                  minItems: 1,
                                  description:
                                    'One or more bounding boxes that describe the spatial extent of the dataset.\nIn the Core only a single bounding box is supported. Extensions may support\nadditional areas. If multiple areas are provided, the union of the bounding\nboxes describes the spatial extent.',
                                  examples: [[[-180, -90, 180, 90]]],
                                },
                              ),
                              values: Type.Optional(
                                Type.Object(
                                  {
                                    x: Type.Array(Type.String(), {
                                      description:
                                        'x coordinates as number of repetitions / minimum value / interval \n(e.g. "R720/0/0.5") or a list of the values \n(e.g. 0, 0.5, 1.0, 1.5 ... 715, 720)',
                                    }),
                                    y: Type.Array(Type.String(), {
                                      description:
                                        'y coordinates as number of repetitions / minimum value / interval \n(e.g. "R361/90/-0.5") or a list of the values \n(e.g. 90, 89.5, 89, 88.5 ... -89.5,-90)',
                                    }),
                                  },
                                  {
                                    description:
                                      'Provides information about the spatial resolution available in the collection\nfor the x and y coordinates  \nas number of repetitions / minimum value / interval (e.g. "R720/0/0.5") \nor a list of the values (e.g. 0, 0.5, 1.0, 1.5 ... 715, 720)',
                                  },
                                ),
                              ),
                              crs: Type.Optional(
                                Type.String({
                                  description:
                                    'Coordinate reference system of the coordinates in the spatial extent\n(property `bbox`). The default reference system is WGS 84 longitude/latitude.\nIn the Core this is the only supported coordinate reference system.\nExtensions may support additional coordinate reference systems ',
                                  default:
                                    'GEOGCS["WGS 84",DATUM["WGS_1984",SPHEROID["WGS 84",6378137,298.257223563,AUTHORITY["EPSG","7030"]],AUTHORITY["EPSG","6326"]],PRIMEM["Greenwich",0,AUTHORITY["EPSG","8901"]],UNIT["degree",0.01745329251994328,AUTHORITY["EPSG","9122"]],AUTHORITY["EPSG","4326"]]',
                                }),
                              ),
                              name: Type.Optional(
                                Type.String({
                                  description: 'Name of the vertical coordinate reference system',
                                }),
                              ),
                            },
                            {
                              description:
                                'The spatial extent of the information in the collection.',
                            },
                          ),
                        ),
                        temporal: Type.Optional(
                          Type.Object(
                            {
                              interval: Type.Array(
                                Type.Array(Type.Union([Type.String(), Type.Null()]), {
                                  minItems: 2,
                                  maxItems: 2,
                                  description:
                                    'Begin and end times of the time interval. The timestamps are in the\ntemporal coordinate reference system specified in `trs`. By default\nthis is the Gregorian calendar.',
                                }),
                                {
                                  minItems: 1,
                                  description: 'RFC3339 compliant Date and Time',
                                  examples: [[['2020-11-12T12:15Z', '2020-11-12T12:15Z']]],
                                },
                              ),
                              values: Type.Optional(
                                Type.Array(
                                  Type.Union([
                                    Type.String({
                                      examples: [
                                        [
                                          'R12/2022-01-14T09:00Z/PT1H',
                                          'R4/2022-01-14T21:00Z/PT3H',
                                          'R4/2022-01-15T09:00Z/PT6H',
                                        ],
                                      ],
                                    }),
                                    Type.Null(),
                                  ]),
                                  {
                                    minItems: 1,
                                    description:
                                      'Provides information about the time intervals available in the collection \nas ISO8601 compliant dates, either as a time range specified \nas start time / end time  (e.g. 2017-11-14T09:00Z/2017-11-14T21:00Z)  or\nas number of repetitions / start time / interval (e.g. R4/2017-11-14T21:00Z/PT3H) \nor a list of time values (e.g.\n2017-11-14T09:00Z,2017-11-14T12:00Z,2017-11-14T15:00Z,2017-11-14T18:00Z,2017-11-14T21:00Z)',
                                  },
                                ),
                              ),
                              trs: Type.Optional(
                                Type.String({
                                  description:
                                    'Coordinate reference system of the coordinates in the temporal extent\n(property `interval`). The default reference system is the Gregorian calendar.\nIn the Core this is the only supported temporal coordinate reference system.\nExtensions may support additional temporal coordinate reference systems ',
                                  examples: [
                                    'TIMECRS["DateTime",TDATUM["Gregorian Calendar"],CS[TemporalDateTime,1],AXIS["Time (T)",future]]',
                                  ],
                                  default: 'https://www.opengis.net/def/uom/ISO-8601/0/Gregorian',
                                }),
                              ),
                              name: Type.Optional(
                                Type.String({
                                  description: 'Name of the temporal coordinate reference system',
                                }),
                              ),
                            },
                            {
                              description:
                                'The temporal extent of the information in the collection.',
                            },
                          ),
                        ),
                        vertical: Type.Optional(
                          Type.Object(
                            {
                              interval: Type.Array(
                                Type.Array(Type.Union([Type.String(), Type.Null()]), {
                                  minItems: 1,
                                  description:
                                    'minimum and maximum heights of the vertical interval. The values are in the\nvertical coordinate reference system specified in `vrs`. By default\nthis is the vertical coordinate reference system of the source information.',
                                  examples: [[['2', '100']]],
                                }),
                                {
                                  minItems: 1,
                                  description:
                                    'If multiple intervals are provided, the union of the intervals describes the vertical extent.',
                                },
                              ),
                              values: Type.Optional(
                                Type.Array(
                                  Type.Union([
                                    Type.String({ examples: [['R20/1000/-50']] }),
                                    Type.Null(),
                                  ]),
                                  {
                                    minItems: 1,
                                    description:
                                      'Vertical level intervals that data in the collection is available at \nthese can be defined as follows:\nmin level / max level (e.g. "2/100") or \nas number of repetitions / start level / interval (e.g."R5/100/50") \nor a list of vertical levels (e.g. "2",10,"80","100"}\nThe value `null` is supported and indicates an open vertical interval.',
                                  },
                                ),
                              ),
                              vrs: Type.Optional(
                                Type.String({
                                  description:
                                    'Coordinate reference system of the coordinates in the vertical extent\n(property `interval`). ',
                                  examples: [
                                    'VERTCS["WGS_1984",DATUM["D_WGS_1984",SPHEROID["WGS_1984",6378137.0,298.257223563]],PARAMETER["Vertical_Shift",0.0],PARAMETER["Direction",1.0],UNIT["Meter",1.0]],AXIS["Up",UP]',
                                  ],
                                  default:
                                    'VERTCS["WGS_1984",DATUM["D_WGS_1984",SPHEROID["WGS_1984",6378137.0,298.257223563]],PARAMETER["Vertical_Shift",0.0],PARAMETER["Direction",1.0],UNIT["Meter",1.0]],AXIS["Up",UP]',
                                }),
                              ),
                              name: Type.Optional(
                                Type.String({
                                  description: 'Name of the vertical coordinate reference system',
                                }),
                              ),
                            },
                            {
                              description:
                                'The vertical extent of the information in the collection.',
                            },
                          ),
                        ),
                        custom: Type.Optional(
                          Type.Array(
                            Type.Object(
                              {
                                id: Type.String({
                                  description: 'The name of the custom dimension.',
                                  examples: ['members'],
                                }),
                                interval: Type.Array(
                                  Type.Array(Type.Union([Type.String(), Type.Null()]), {
                                    minItems: 1,
                                    description:
                                      'minimum and maximum vakues of the custom interval.',
                                    examples: [[['0', '50']]],
                                  }),
                                  {
                                    minItems: 1,
                                    description:
                                      'If multiple intervals are provided, the union of the intervals describes the custom extent.',
                                  },
                                ),
                                values: Type.Optional(
                                  Type.Array(
                                    Type.Union([
                                      Type.String({ examples: [['R20/0/5']] }),
                                      Type.Null(),
                                    ]),
                                    {
                                      minItems: 1,
                                      description:
                                        'values that  data in the collection is available at \nthese can be defined as follows:\nmin level / max level (e.g. "2/100") or \nas number of repetitions / start level / interval (e.g."R5/100/50") \nor a list of custom dimension values (e.g. "25",50,"75"}\nThe value `null` is supported and indicates an open custom interval.',
                                    },
                                  ),
                                ),
                                reference: Type.String({
                                  description:
                                    'URI to a definition or description of the custom dimension',
                                  examples: ['https://en.wikipedia.org/wiki/Percentile'],
                                }),
                              },
                              { description: 'custom dimension defintion' },
                            ),
                            { description: 'The custom extents available in the collection.' },
                          ),
                        ),
                      },
                      {
                        description:
                          'The extent of the information in the collection. In the Core only spatial and temporal\nextents are specified. Extensions may add additional members to represent other\nextents, for example, thermal or pressure ranges.',
                      },
                    ),
                    data_queries: Type.Object(
                      {
                        position: Type.Optional(
                          Type.Object({
                            link: Type.Optional(
                              Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                            ),
                          }),
                        ),
                        radius: Type.Optional(
                          Type.Object({
                            link: Type.Optional(
                              Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                            ),
                          }),
                        ),
                        area: Type.Optional(
                          Type.Object({
                            link: Type.Optional(
                              Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                            ),
                          }),
                        ),
                        cube: Type.Optional(
                          Type.Object({
                            link: Type.Optional(
                              Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                            ),
                          }),
                        ),
                        trajectory: Type.Optional(
                          Type.Object({
                            link: Type.Optional(
                              Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                            ),
                          }),
                        ),
                        corridor: Type.Optional(
                          Type.Object({
                            link: Type.Optional(
                              Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                            ),
                          }),
                        ),
                        locations: Type.Optional(
                          Type.Object({
                            link: Type.Optional(
                              Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                            ),
                          }),
                        ),
                        items: Type.Optional(
                          Type.Object({
                            link: Type.Optional(
                              Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                            ),
                          }),
                        ),
                        instances: Type.Optional(
                          Type.Object({
                            link: Type.Optional(
                              Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                            ),
                          }),
                        ),
                      },
                      { description: 'Detailed information relevant to individual query types' },
                    ),
                    crs: Type.Array(Type.String(), {
                      description:
                        'list of the coordinate reference systems the collection results can support',
                    }),
                    output_formats: Type.Array(Type.String(), {
                      description: 'list of formats the results can be presented in',
                      examples: ['CoverageJSON'],
                    }),
                    parameter_names: Type.Record(Type.String(), Type.Any(), {
                      description: 'list of the data parameters available in the collection',
                    }),
                  }),
                ),
              ),
            },
            'text/html': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
        default: { $ref: '#/paths/~1collections/get/responses/default' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ collectionId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/position',
    describeRoute({
      tags: ['Collection data queries'],
      summary: 'Query end point for position queries  of collection {collectionId}',
      description: 'Query end point for position queries',
      operationId: 'GetDataForPoint',
      responses: {
        '200': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/200' },
        '202': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/202' },
        '308': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/308' },
        '400': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/400' },
        '404': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/404' },
        '413': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/413' },
        default: { $ref: '#/paths/~1collections/get/responses/default' },
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ coords: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collectionId/position',
    describeRoute({
      tags: ['Collection data queries'],
      summary: 'Query end point for position queries  of collection {collectionId}',
      description: 'Query end point for position queries',
      operationId: 'PostDataForPoint',
      responses: {
        '200': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/200' },
        '202': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/202' },
        '308': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/308' },
        '400': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/400' },
        '404': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/404' },
        '413': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/413' },
        default: { $ref: '#/paths/~1collections/get/responses/default' },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          coords: Type.String({ description: 'Well Known Text Point definition' }),
          z: Type.Optional(Type.String()),
          datetime: Type.Optional(Type.String()),
          'parameter-name': Type.Optional(Type.Array(Type.String())),
          crs: Type.Optional(Type.String()),
          f: Type.Optional(Type.String()),
          limit: Type.Optional(Type.Number()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/radius',
    describeRoute({
      tags: ['Collection data queries'],
      summary: 'Query end point for radius queries  of collection {collectionId}',
      description:
        'Query end point for to return values within a defined radius of a point queries',
      operationId: 'GetDataForRadius',
      responses: {
        '200': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/200' },
        '202': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/202' },
        '308': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/308' },
        '400': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/400' },
        '404': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/404' },
        '413': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/413' },
        default: { $ref: '#/paths/~1collections/get/responses/default' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          coords: Type.String(),
          within: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          'within-units': Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collectionId/radius',
    describeRoute({
      tags: ['Collection data queries'],
      summary: 'Query end point for radius queries  of collection {collectionId}',
      description:
        'Query end point for to return values within a defined radius of a point queries',
      operationId: 'PostDataForRadius',
      responses: {
        '200': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/200' },
        '202': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/202' },
        '308': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/308' },
        '400': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/400' },
        '404': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/404' },
        '413': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/413' },
        default: { $ref: '#/paths/~1collections/get/responses/default' },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          coords: Type.String({ description: 'Well Known Text Point definition' }),
          within: Type.Number(),
          'within-units': Type.String(),
          z: Type.Optional(Type.String()),
          datetime: Type.Optional(Type.String()),
          'parameter-name': Type.Optional(Type.Array(Type.String())),
          crs: Type.Optional(Type.String()),
          f: Type.Optional(Type.String()),
          limit: Type.Optional(Type.Number()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/area',
    describeRoute({
      tags: ['Collection data queries'],
      summary:
        'Query end point for area queries  of collection {collectionId} defined by a polygon',
      description: 'Return the data values for the data area defined by the query parameters',
      operationId: 'GetDataForArea',
      responses: {
        '200': {
          description:
            'Data ranges required to construct valid queries for the choosen data collection',
          content: {
            'application/vnd.cov+json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      type: Type.Union(
                        [
                          Type.Literal('Coverage'),
                          Type.Literal('CoverageCollection'),
                          Type.Literal('Domain'),
                        ],
                        { description: 'Coverage domain type' },
                      ),
                      domainType: Type.Optional(Type.String()),
                      coverages: Type.Optional(
                        Type.Array(
                          Type.Object({
                            type: Type.Literal('Coverage', { description: 'Coverage domain type' }),
                            domain: Type.Object(
                              {
                                type: Type.Literal('Domain'),
                                domainType: Type.Optional(Type.String()),
                                axes: Type.Union([
                                  Type.Object(
                                    {
                                      x: Type.Union(
                                        [
                                          Type.Intersect(
                                            [
                                              Paths1collections1CollectionId1areaGetResponses200ContentApplication1vndCovJsonSchemaPropertiesCoveragesItemsPropertiesDomainPropertiesAxesOneOf0PropertiesTAllOf0,
                                              Type.Object(
                                                {
                                                  values: Type.Optional(Type.Any()),
                                                  bounds: Type.Optional(Type.Any()),
                                                },
                                                { additionalProperties: false },
                                              ),
                                            ],
                                            {
                                              description:
                                                'Axis defined by list of numeric axis values and optional bounds',
                                            },
                                          ),
                                          Type.Object(
                                            {
                                              start: Type.Number(),
                                              stop: Type.Number(),
                                              num: Type.Integer({ minimum: 1 }),
                                            },
                                            {
                                              additionalProperties: false,
                                              description: 'A regularly-spaced numeric axis',
                                            },
                                          ),
                                        ],
                                        { description: 'Simple axis with numeric values' },
                                      ),
                                      y: Paths1collections1CollectionId1areaGetResponses200ContentApplication1vndCovJsonSchemaPropertiesCoveragesItemsPropertiesDomainPropertiesAxesOneOf0PropertiesX,
                                      z: Type.Optional(
                                        Paths1collections1CollectionId1areaGetResponses200ContentApplication1vndCovJsonSchemaPropertiesCoveragesItemsPropertiesDomainPropertiesAxesOneOf0PropertiesX,
                                      ),
                                      t: Type.Optional(
                                        Type.Intersect(
                                          [
                                            Type.Object(
                                              {
                                                dataType: Type.Optional(Type.String()),
                                                values: Type.Array(Type.Any(), {
                                                  minItems: 1,
                                                  uniqueItems: true,
                                                }),
                                                coordinates: Type.Optional(
                                                  Type.Array(Type.String(), { minItems: 2 }),
                                                ),
                                                bounds: Type.Optional(
                                                  Type.Array(Type.Any(), {
                                                    minItems: 2,
                                                    description:
                                                      'Optional axis bounds. Shall be twice as long (and same data type) as "values"',
                                                  }),
                                                ),
                                              },
                                              {
                                                description:
                                                  'Base schema for values-based axis schemas',
                                              },
                                            ),
                                            Type.Object(
                                              {
                                                values: Type.Optional(Type.Any()),
                                                bounds: Type.Optional(Type.Any()),
                                              },
                                              { additionalProperties: false },
                                            ),
                                          ],
                                          {
                                            description:
                                              'Simple axis with string values (e.g. time strings)',
                                          },
                                        ),
                                      ),
                                    },
                                    {
                                      description:
                                        'Grid domain: x and y are required, z and t optional',
                                    },
                                  ),
                                  Type.Object(
                                    {
                                      axes: Type.Optional(
                                        Type.Object({
                                          composite: Type.Intersect(
                                            [
                                              Paths1collections1CollectionId1areaGetResponses200ContentApplication1vndCovJsonSchemaPropertiesCoveragesItemsPropertiesDomainPropertiesAxesOneOf0PropertiesTAllOf0,
                                              Type.Object(
                                                {
                                                  dataType: Type.Literal('tuple'),
                                                  values: Type.Any(),
                                                  coordinates: Type.Any(),
                                                },
                                                { additionalProperties: false },
                                              ),
                                            ],
                                            { description: 'Tuple-based axis' },
                                          ),
                                          z: Type.Optional(
                                            Paths1collections1CollectionId1areaGetResponses200ContentApplication1vndCovJsonSchemaPropertiesCoveragesItemsPropertiesDomainPropertiesAxesOneOf0PropertiesX,
                                          ),
                                        }),
                                      ),
                                    },
                                    {
                                      description:
                                        'Trajectory domain: mandatory composite axis and optional z axis',
                                    },
                                  ),
                                ]),
                                referencing: Type.Optional(
                                  Type.Array(
                                    Paths1collections1CollectionId1areaGetResponses200ContentApplication1vndCovJsonSchemaPropertiesReferencingItems,
                                  ),
                                ),
                              },
                              {
                                description:
                                  'A Domain, which defines a set of positions and their extent in one or more referencing systems',
                              },
                            ),
                            ranges: Type.Record(
                              Type.String(),
                              Paths1collections1CollectionId1areaGetResponses200ContentApplication1vndCovJsonSchemaPropertiesRangesAdditionalProperties,
                            ),
                          }),
                        ),
                      ),
                      parameters: Type.Optional(
                        Type.Record(
                          Type.String(),
                          Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItems,
                        ),
                      ),
                      ranges: Type.Optional(
                        Type.Record(
                          Type.String(),
                          Type.Union(
                            [
                              Type.Object({ values: Type.Optional(Type.Any()) }),
                              Type.Object({ values: Type.Optional(Type.Any()) }),
                              Type.Object({ values: Type.Optional(Type.Any()) }),
                              Type.Object({ shape: Type.Any(), axisNames: Type.Any() }),
                            ],
                            {
                              description:
                                'Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order',
                            },
                          ),
                        ),
                      ),
                      referencing: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              coordinates: Type.Array(Type.String(), { minItems: 1 }),
                              system: Type.Union([
                                Type.Object(
                                  {
                                    calendar: Type.String(),
                                    timeScale: Type.Optional(Type.String()),
                                  },
                                  { description: 'Temporal reference system' },
                                ),
                                Type.Object(
                                  {
                                    id: Type.Optional(Type.String()),
                                    label: Type.Optional(
                                      Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                                    ),
                                    description: Type.Optional(
                                      Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                                    ),
                                    targetConcept: Type.Object({
                                      id: Type.Optional(Type.String()),
                                      label:
                                        Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                                      description: Type.Optional(
                                        Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                                      ),
                                    }),
                                    identifiers: Type.Optional(
                                      Type.Record(
                                        Type.String(),
                                        Type.Object({
                                          id: Type.Optional(Type.String()),
                                          label:
                                            Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                                          description: Type.Optional(
                                            Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                                          ),
                                        }),
                                      ),
                                    ),
                                  },
                                  { description: 'An identifier-based reference system' },
                                ),
                              ]),
                            },
                            {
                              description:
                                'Reference System Connection object: connects coordinates to reference systems',
                            },
                          ),
                          { minItems: 1 },
                        ),
                      ),
                    },
                    {
                      description:
                        'A geospatial coverage interchange format based on JavaScript Object Notation (JSON)',
                    },
                  ),
                ),
              ),
            },
            'application/geo+json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    type: Type.Literal('FeatureCollection'),
                    features: Type.Array(
                      Type.Object({
                        type: Type.Literal('Feature'),
                        geometry: Type.Union([
                          Type.Object({
                            type: Type.Literal('Point'),
                            coordinates: Type.Array(Type.Number(), { minItems: 2 }),
                          }),
                          Type.Object({
                            type: Type.Literal('MultiPoint'),
                            coordinates: Type.Array(Type.Array(Type.Number(), { minItems: 2 })),
                          }),
                          Type.Object({
                            type: Type.Union([
                              Type.Literal('LineString'),
                              Type.Literal('LineStringM'),
                              Type.Literal('LineStringZ'),
                              Type.Literal('LineStringZM'),
                            ]),
                            coordinates: Type.Array(
                              Type.Array(Type.Array(Type.Number(), { minItems: 2, maxItems: 4 }), {
                                minItems: 2,
                              }),
                            ),
                          }),
                          Type.Object({
                            type: Type.Literal('MultiLineString'),
                            coordinates: Type.Array(
                              Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
                                minItems: 2,
                              }),
                            ),
                          }),
                          Type.Object({
                            type: Type.Literal('Polygon'),
                            coordinates: Type.Array(
                              Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
                                minItems: 4,
                              }),
                            ),
                          }),
                          Type.Object({
                            type: Type.Literal('MultiPolygon'),
                            coordinates: Type.Array(
                              Type.Array(
                                Type.Array(Type.Array(Type.Number(), { minItems: 2 }), {
                                  minItems: 4,
                                }),
                              ),
                            ),
                          }),
                          Type.Object({
                            type: Type.Literal('GeometryCollection'),
                            geometries: Type.Array(
                              Type.Union([
                                Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesFeaturesItemsPropertiesGeometryOneOf0,
                                Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesFeaturesItemsPropertiesGeometryOneOf1,
                                Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesFeaturesItemsPropertiesGeometryOneOf2,
                                Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesFeaturesItemsPropertiesGeometryOneOf3,
                                Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesFeaturesItemsPropertiesGeometryOneOf4,
                                Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesFeaturesItemsPropertiesGeometryOneOf5,
                              ]),
                            ),
                          }),
                        ]),
                        properties: Type.Object(
                          {
                            datetime: Type.Optional(
                              Type.String({
                                description:
                                  'Either a date-time or a period string that adheres to RFC 3339. Indicates the time instant or period for which data are available from the EDR feature.',
                                examples: ['2018-02-12T00:00:00Z/2018-03-18T12:31:12Z'],
                                default: '',
                              }),
                            ),
                            'parameter-name': Type.Array(
                              Type.Optional(
                                Type.String({
                                  description:
                                    'Each entry should contain one parameter ID that can be used to query against the feature.',
                                  examples: ['velocity'],
                                  default: '',
                                }),
                              ),
                              {
                                description:
                                  'Unique IDs of available parameters, this is the value used for querying the data and corresponds to an ID in the parameter metadata of the collection.',
                              },
                            ),
                            label: Type.Optional(
                              Type.String({
                                description:
                                  'A label such as a site name or other text to use on a link.',
                                examples: ['Site A'],
                                default: '',
                              }),
                            ),
                            edrqueryendpoint: Type.Optional(
                              Type.String({
                                description:
                                  'A URI identifying the query end point. May identify a specific location.',
                                examples: [
                                  'https://example.org/api/collections/collection/locations/location_123d}',
                                ],
                                default: '',
                              }),
                            ),
                          },
                          {
                            description:
                              'Properties to describe existing EDR features -- may be real-world or virtual sampling features.',
                            examples: [
                              [
                                {
                                  datetime: '2018-02-12T00:00:00Z/2018-03-18T12:31:12Z',
                                  label: 'Monitoring site name',
                                  'parameter-name': ['velocity', 'temperature'],
                                  edrqueryendpoint:
                                    'https://example.org/api/collections/collection/locations/location_123',
                                },
                              ],
                            ],
                          },
                        ),
                        id: Type.Optional(Type.Union([Type.String(), Type.Integer()])),
                        links: Type.Optional(
                          Type.Array(
                            Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                          ),
                        ),
                      }),
                    ),
                    parameters: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            id: Type.Optional(Type.String()),
                            type: Type.Literal('Parameter', {
                              description: 'Type of the parameter object, SHALL be "Parameter"',
                            }),
                            description: Type.Optional(
                              Type.Record(Type.String(), Type.String(), {
                                description: 'Object representing an internationalised string.',
                              }),
                            ),
                            observedProperty: Type.Object(
                              {
                                id: Type.Optional(Type.String()),
                                label:
                                  Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                                description: Type.Optional(
                                  Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                                ),
                                categories: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      id: Type.String(),
                                      label:
                                        Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                                      description: Type.Optional(
                                        Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                                      ),
                                    }),
                                    { minItems: 1 },
                                  ),
                                ),
                              },
                              { description: 'A definition of the quantity being measured.' },
                            ),
                            unit: Type.Optional(
                              Type.Union([Type.Any(), Type.Any()], {
                                description: 'The units of measure',
                              }),
                            ),
                            categoryEncoding: Type.Optional(
                              Type.Record(
                                Type.String(),
                                Type.Union([Type.Integer(), Type.Array(Type.Integer())]),
                                {
                                  description:
                                    'Maps IDs of categories in the observedProperty to range values',
                                },
                              ),
                            ),
                          },
                          { description: 'Represents metadata about the values of the coverage' },
                        ),
                        { description: 'list of the data parameters available in the collection' },
                      ),
                    ),
                    links: Type.Optional(
                      Type.Array(
                        Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                      ),
                    ),
                    timeStamp: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description:
                          'This property indicates the time and date when the response was generated.',
                        examples: ['2017-08-17T08:05:32Z'],
                      }),
                    ),
                    numberMatched: Type.Optional(
                      Type.Integer({
                        minimum: 0,
                        description:
                          'The number of features of the feature type that match the selection\nparameters like `bbox`.',
                        examples: [127],
                      }),
                    ),
                    numberReturned: Type.Optional(
                      Type.Integer({
                        minimum: 0,
                        description:
                          'The number of features in the feature collection.\n\nA server may omit this information in a response, if the information\nabout the number of features is not known or difficult to compute.\n\nIf the value is provided, the value SHALL be identical to the number\nof items in the "features" array.',
                        examples: [10],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'application/x-netcdf': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
        '202': { description: 'Data request still being processed' },
        '308': { description: 'Request will take a significant time to process' },
        '400': {
          description: 'Invalid request.',
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1collections/get/responses/default/content/application~1json/schema',
              },
            },
            'text/xml': {},
          },
        },
        '404': {
          description: 'Requested data not found.',
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1collections/get/responses/default/content/application~1json/schema',
              },
            },
            'text/xml': {},
          },
        },
        '413': {
          description: 'Requested data volume to large to be handled by this service.',
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1collections/get/responses/default/content/application~1json/schema',
              },
            },
            'text/xml': {},
          },
        },
        default: { $ref: '#/paths/~1collections/get/responses/default' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          coords: Type.String(),
          z: Type.Optional(Type.String()),
          'parameter-name': Type.Optional(Type.String()),
          crs: Type.Optional(Type.String()),
          'resolution-x': Type.Optional(Type.String()),
          'resolution-y': Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collectionId/area',
    describeRoute({
      tags: ['Collection data queries'],
      summary:
        'Query end point for area queries  of collection {collectionId} defined by a polygon',
      description: 'Return the data values for the data area defined by the query parameters',
      operationId: 'PostDataForArea',
      responses: {
        '200': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/200' },
        '202': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/202' },
        '308': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/308' },
        '400': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/400' },
        '404': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/404' },
        '413': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/413' },
        default: { $ref: '#/paths/~1collections/get/responses/default' },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          coords: Type.String({ description: 'Well Known Text Polygon definition' }),
          z: Type.Optional(Type.String()),
          datetime: Type.Optional(Type.String()),
          'parameter-name': Type.Optional(Type.Array(Type.String())),
          crs: Type.Optional(Type.String()),
          'resolution-x': Type.Optional(Type.String()),
          'resolution-y': Type.Optional(Type.String()),
          f: Type.Optional(Type.String()),
          limit: Type.Optional(Type.Number()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/cube',
    describeRoute({
      tags: ['Collection data queries'],
      summary: 'Query end point for Cube queries  of collection {collectionId} defined by a cube',
      description: 'Return the data values for the data Cube defined by the query parameters',
      operationId: 'GetDataForCube',
      responses: {
        '200': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/200' },
        '202': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/202' },
        '308': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/308' },
        '400': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/400' },
        '404': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/404' },
        '413': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/413' },
        default: { $ref: '#/paths/~1collections/get/responses/default' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          bbox: Type.Union([
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              { minItems: 4, maxItems: 4 },
            ),
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              { minItems: 6, maxItems: 6 },
            ),
          ]),
          z: Type.Optional(Type.String()),
          'resolution-z': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collectionId/cube',
    describeRoute({
      tags: ['Collection data queries'],
      summary: 'Query end point for Cube queries  of collection {collectionId} defined by a cube',
      description: 'Return the data values for the data Cube defined by the query parameters',
      operationId: 'PostDataForCube',
      responses: {
        '200': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/200' },
        '202': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/202' },
        '308': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/308' },
        '400': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/400' },
        '404': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/404' },
        '413': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/413' },
        default: { $ref: '#/paths/~1collections/get/responses/default' },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          bbox: Type.String(),
          z: Type.Optional(Type.String()),
          datetime: Type.Optional(Type.String()),
          'parameter-name': Type.Optional(Type.Array(Type.String())),
          crs: Type.Optional(Type.String()),
          f: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/trajectory',
    describeRoute({
      tags: ['Collection data queries'],
      summary:
        'Query end point for trajectory queries  of collection {collectionId} defined by a wkt linestring and a iso8601 time period',
      description: 'Return the data values for the data Polygon defined by the query parameters',
      operationId: 'GetDataForTrajectory',
      responses: {
        '200': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/200' },
        '202': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/202' },
        '308': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/308' },
        '400': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/400' },
        '404': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/404' },
        '413': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/413' },
        default: { $ref: '#/paths/~1collections/get/responses/default' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collectionId/trajectory',
    describeRoute({
      tags: ['Collection data queries'],
      summary:
        'Query end point for trajectory queries  of collection {collectionId} defined by a wkt linestring and a iso8601 time period',
      description: 'Return the data values for the data Polygon defined by the query parameters',
      operationId: 'PostDataForTrajectory',
      responses: {
        '200': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/200' },
        '202': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/202' },
        '308': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/308' },
        '400': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/400' },
        '404': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/404' },
        '413': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/413' },
        default: { $ref: '#/paths/~1collections/get/responses/default' },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          coords: Type.String({ description: 'Well Known Text LineString definition' }),
          z: Type.Optional(Type.String()),
          datetime: Type.Optional(Type.String()),
          'parameter-name': Type.Optional(Type.Array(Type.String())),
          crs: Type.Optional(Type.String()),
          f: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/corridor',
    describeRoute({
      tags: ['Collection data queries'],
      summary:
        'Query end point for Corridor queries  of collection {collectionId} defined by a polygon',
      description: 'Return the data values for the Corridor defined by the query parameters',
      operationId: 'GetDataForCorridor',
      responses: {
        '200': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/200' },
        '202': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/202' },
        '308': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/308' },
        '400': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/400' },
        '404': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/404' },
        '413': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/413' },
        default: { $ref: '#/paths/~1collections/get/responses/default' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          coords: Type.String(),
          'corridor-width': Type.String(),
          'width-units': Type.String(),
          'corridor-height': Type.String(),
          'height-units': Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collectionId/corridor',
    describeRoute({
      tags: ['Collection data queries'],
      summary:
        'Query end point for Corridor queries  of collection {collectionId} defined by a polygon',
      description: 'Return the data values for the Corridor defined by the query parameters',
      operationId: 'PostDataForCorridor',
      responses: {
        '200': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/200' },
        '202': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/202' },
        '308': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/308' },
        '400': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/400' },
        '404': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/404' },
        '413': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/413' },
        default: { $ref: '#/paths/~1collections/get/responses/default' },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          coords: Type.String({ description: 'Well Known Text LineString definition' }),
          z: Type.Optional(Type.String()),
          datetime: Type.Optional(Type.String()),
          'parameter-name': Type.Optional(Type.Array(Type.String())),
          'corridor-width': Type.String(),
          'width-units': Type.String(),
          'corridor-height': Type.String(),
          'height-units': Type.String(),
          'resolution-x': Type.Optional(Type.String()),
          'resolution-y': Type.Optional(Type.String()),
          crs: Type.Optional(Type.String()),
          f: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/items',
    describeRoute({
      tags: ['Collection data queries'],
      summary: 'List available items',
      description: 'List the items available in the collection accessible via a unique identifier',
      operationId: 'ListDataItems',
      responses: {
        '200': {
          description: 'List of pre-existing items available for retrieval',
          content: {
            'application/geo+json': {
              schema: {
                $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/200/content/application~1geo+json/schema',
              },
            },
            'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
        '202': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/202' },
        '308': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/308' },
        '400': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/400' },
        '404': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/404' },
        '413': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/413' },
        default: { $ref: '#/paths/~1collections/get/responses/default' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collectionId/items',
    describeRoute({
      tags: ['Collection data queries'],
      summary: 'List available items',
      description: 'List the items available in the collection accessible via a unique identifier',
      operationId: 'PostListDataItems',
      responses: {
        '200': { $ref: '#/paths/~1collections~1{collectionId}~1items/get/responses/200' },
        '202': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/202' },
        '308': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/308' },
        '400': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/400' },
        '404': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/404' },
        '413': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/413' },
        default: { $ref: '#/paths/~1collections/get/responses/default' },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ bbox: Type.String(), datetime: Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/items/:itemId',
    describeRoute({
      tags: ['Collection data queries'],
      summary: 'Return item {itemId} from collection {collectionId}',
      description:
        'Query end point to retrieve data from collection {collectionId} using a unique identifier',
      operationId: 'GetDataForItem',
      responses: {
        '200': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/200' },
        '202': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/202' },
        '308': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/308' },
        '400': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/400' },
        '404': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/404' },
        '413': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/413' },
        default: { $ref: '#/paths/~1collections/get/responses/default' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ itemId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collectionId/items/:itemId',
    describeRoute({
      tags: ['Collection data queries'],
      summary: 'Return item {itemId} from collection {collectionId}',
      description:
        'Query end point to retrieve data from collection {collectionId} using a unique identifier',
      operationId: 'PostDataForItem',
      responses: {
        '200': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/200' },
        '202': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/202' },
        '308': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/308' },
        '400': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/400' },
        '404': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/404' },
        '413': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/413' },
        default: { $ref: '#/paths/~1collections/get/responses/default' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/instances',
    describeRoute({
      tags: ['Instance metadata'],
      summary: 'List data instances of {collectionId}',
      description:
        'This will provide list of the avalable instances of the collection Use content negotiation to request HTML or JSON.',
      operationId: 'getCollectionInstances',
      responses: {
        '200': {
          description:
            'Metadata about the instance of {collectionId} collection shared by this API',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    links: Type.Array(
                      Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                      {
                        examples: [
                          {
                            href: 'https://example.org/edr/collections/the_collection_id/instances',
                            hreflang: 'en',
                            rel: 'self',
                            type: 'application/json',
                          },
                        ],
                      },
                    ),
                    instances: Type.Array(
                      Paths1collections1CollectionIdGetResponses200ContentApplication1jsonSchema,
                    ),
                  }),
                ),
              ),
            },
            'text/html': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
        default: { $ref: '#/paths/~1collections/get/responses/default' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/instances/:instanceId/position',
    describeRoute({
      tags: ['Instance data queries'],
      summary:
        'Query end point for position queries of instance {instanceId} of collection {collectionId}',
      description: 'Query end point for position queries',
      operationId: 'GetInstanceDataForPoint',
      responses: {
        '200': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/200' },
        '202': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/202' },
        '308': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/308' },
        '400': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/400' },
        '404': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/404' },
        '413': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/413' },
        default: { $ref: '#/paths/~1collections/get/responses/default' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collectionId/instances/:instanceId/position',
    describeRoute({
      tags: ['Instance data queries'],
      summary:
        'Query end point for position queries of instance {instanceId} of collection {collectionId}',
      description: 'Query end point for position queries',
      operationId: 'PostInstanceDataForPoint',
      responses: {
        '200': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/200' },
        '202': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/202' },
        '308': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/308' },
        '400': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/400' },
        '404': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/404' },
        '413': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/413' },
        default: { $ref: '#/paths/~1collections/get/responses/default' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/instances/:instanceId/radius',
    describeRoute({
      tags: ['Instance data queries'],
      summary:
        'Query end point to return data within defined radius of a point for an instance {instanceId} of collection {collectionId}',
      description:
        'Query end point to return all data within a defined radius of the defined point location queries',
      operationId: 'GetInstanceDataForRadius',
      responses: {
        '200': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/200' },
        '202': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/202' },
        '308': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/308' },
        '400': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/400' },
        '404': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/404' },
        '413': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/413' },
        default: { $ref: '#/paths/~1collections/get/responses/default' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collectionId/instances/:instanceId/radius',
    describeRoute({
      tags: ['Instance data queries'],
      summary:
        'Query end point to return data within defined radius of a point for an instance {instanceId} of collection {collectionId}',
      description:
        'Query end point to return all data within a defined radius of the defined point location queries',
      operationId: 'PostInstanceDataForRadius',
      responses: {
        '200': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/200' },
        '202': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/202' },
        '308': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/308' },
        '400': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/400' },
        '404': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/404' },
        '413': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/413' },
        default: { $ref: '#/paths/~1collections/get/responses/default' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/instances/:instanceId/area',
    describeRoute({
      tags: ['Instance data queries'],
      summary:
        'Query end point for area queries of instance {instanceId} of collection {collectionId} defined by a polygon',
      description: 'Return the data values for the data area defined by the query parameters',
      operationId: 'GetInstanceDataForArea',
      responses: {
        '200': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/200' },
        '202': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/202' },
        '308': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/308' },
        '400': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/400' },
        '404': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/404' },
        '413': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/413' },
        default: { $ref: '#/paths/~1collections/get/responses/default' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ instanceId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collectionId/instances/:instanceId/area',
    describeRoute({
      tags: ['Instance data queries'],
      summary:
        'Query end point for area queries of instance {instanceId} of collection {collectionId} defined by a polygon',
      description: 'Return the data values for the data area defined by the query parameters',
      operationId: 'PostInstanceDataForArea',
      responses: {
        '200': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/200' },
        '202': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/202' },
        '308': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/308' },
        '400': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/400' },
        '404': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/404' },
        '413': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/413' },
        default: { $ref: '#/paths/~1collections/get/responses/default' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/instances/:instanceId/cube',
    describeRoute({
      tags: ['Instance data queries'],
      summary:
        'Query end point for Cube queries of instance {instanceId} of collection {collectionId} defined by a cube',
      description: 'Return the data values for the data Cube defined by the query parameters',
      operationId: 'GetInstanceDataForCube',
      responses: {
        '200': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/200' },
        '202': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/202' },
        '308': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/308' },
        '400': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/400' },
        '404': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/404' },
        '413': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/413' },
        default: { $ref: '#/paths/~1collections/get/responses/default' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collectionId/instances/:instanceId/cube',
    describeRoute({
      tags: ['Instance data queries'],
      summary:
        'Query end point for Cube queries of instance {instanceId} of collection {collectionId} defined by a cube',
      description: 'Return the data values for the data Cube defined by the query parameters',
      operationId: 'PostInstanceDataForCube',
      responses: {
        '200': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/200' },
        '202': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/202' },
        '308': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/308' },
        '400': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/400' },
        '404': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/404' },
        '413': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/413' },
        default: { $ref: '#/paths/~1collections/get/responses/default' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/instances/:instanceId/trajectory',
    describeRoute({
      tags: ['Instance data queries'],
      summary:
        'Query end point for trajectory queries of instance {instanceId} of collection {collectionId} defined by a wkt linestring and a iso8601 time period',
      description: 'Return the data values for the data Polygon defined by the query parameters',
      operationId: 'GetInstanceDataForTrajectory',
      responses: {
        '200': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/200' },
        '202': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/202' },
        '308': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/308' },
        '400': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/400' },
        '404': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/404' },
        '413': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/413' },
        default: { $ref: '#/paths/~1collections/get/responses/default' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collectionId/instances/:instanceId/trajectory',
    describeRoute({
      tags: ['Instance data queries'],
      summary:
        'Query end point for trajectory queries of instance {instanceId} of collection {collectionId} defined by a wkt linestring and a iso8601 time period',
      description: 'Return the data values for the data Polygon defined by the query parameters',
      operationId: 'PostInstanceDataForTrajectory',
      responses: {
        '200': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/200' },
        '202': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/202' },
        '308': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/308' },
        '400': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/400' },
        '404': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/404' },
        '413': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/413' },
        default: { $ref: '#/paths/~1collections/get/responses/default' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/instances/:instanceId/corridor',
    describeRoute({
      tags: ['Instance data queries'],
      summary:
        'Query end point for Corridor queries of instance {instanceId} of collection {collectionId} defined by a polygon',
      description: 'Return the data values for the Corridor defined by the query parameters',
      operationId: 'GetInstanceDataForCorridor',
      responses: {
        '200': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/200' },
        '202': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/202' },
        '308': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/308' },
        '400': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/400' },
        '404': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/404' },
        '413': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/413' },
        default: { $ref: '#/paths/~1collections/get/responses/default' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collectionId/instances/:instanceId/corridor',
    describeRoute({
      tags: ['Instance data queries'],
      summary:
        'Query end point for Corridor queries of instance {instanceId} of collection {collectionId} defined by a polygon',
      description: 'Return the data values for the Corridor defined by the query parameters',
      operationId: 'PostInstanceDataForCorridor',
      responses: {
        '200': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/200' },
        '202': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/202' },
        '308': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/308' },
        '400': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/400' },
        '404': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/404' },
        '413': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/413' },
        default: { $ref: '#/paths/~1collections/get/responses/default' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/locations',
    describeRoute({
      tags: ['Collection data queries'],
      summary: 'List available location identifers for the collection',
      description: 'List the locations available for the collection',
      operationId: 'ListCollectionDataLocations',
      responses: {
        '200': { $ref: '#/paths/~1collections~1{collectionId}~1items/get/responses/200' },
        '202': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/202' },
        '308': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/308' },
        '400': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/400' },
        '404': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/404' },
        '413': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/413' },
        default: { $ref: '#/paths/~1collections/get/responses/default' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collectionId/locations',
    describeRoute({
      tags: ['Collection data queries'],
      summary: 'List available location identifers for the collection',
      description: 'List the locations available for the collection',
      operationId: 'PostListCollectionDataLocations',
      responses: {
        '200': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/200' },
        '202': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/202' },
        '308': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/308' },
        '400': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/400' },
        '404': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/404' },
        '413': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/413' },
        default: { $ref: '#/paths/~1collections/get/responses/default' },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          bbox: Type.Optional(Type.String()),
          datetime: Type.Optional(Type.String()),
          limit: Type.Optional(Type.Number()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/locations/:locationId',
    describeRoute({
      tags: ['Collection data queries'],
      summary: 'Query end point for queries of collection {collectionId} defined by a location id',
      description: 'Return data the for the location defined by locid',
      operationId: 'GetCollectionDataForLocation',
      responses: {
        '200': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/200' },
        '202': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/202' },
        '308': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/308' },
        '400': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/400' },
        '404': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/404' },
        '413': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/413' },
        default: { $ref: '#/paths/~1collections/get/responses/default' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ locationId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collectionId/locations/:locationId',
    describeRoute({
      tags: ['Collection data queries'],
      summary: 'Query end point for queries of collection {collectionId} defined by a location id',
      description: 'Return data the for the location defined by locid',
      operationId: 'PostCollectionDataForLocation',
      responses: {
        '200': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/200' },
        '202': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/202' },
        '308': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/308' },
        '400': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/400' },
        '404': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/404' },
        '413': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/413' },
        default: { $ref: '#/paths/~1collections/get/responses/default' },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          datetime: Type.Optional(Type.String()),
          'parameter-name': Type.Optional(Type.Array(Type.String())),
          crs: Type.Optional(Type.String()),
          f: Type.Optional(Type.String()),
          limit: Type.Optional(Type.Number()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/instances/:instanceId/locations',
    describeRoute({
      tags: ['Instance data queries'],
      summary: 'List available location identifers for the instance',
      description: 'List the locations available for the instance of the collection',
      operationId: 'GetListDataInstanceLocations',
      responses: {
        '200': { $ref: '#/paths/~1collections~1{collectionId}~1items/get/responses/200' },
        '202': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/202' },
        '308': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/308' },
        '400': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/400' },
        '404': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/404' },
        '413': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/413' },
        default: { $ref: '#/paths/~1collections/get/responses/default' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collectionId/instances/:instanceId/locations',
    describeRoute({
      tags: ['Instance data queries'],
      summary: 'List available location identifers for the instance',
      description: 'List the locations available for the instance of the collection',
      operationId: 'PostListDataInstanceLocations',
      responses: {
        '200': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/200' },
        '202': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/202' },
        '308': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/308' },
        '400': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/400' },
        '404': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/404' },
        '413': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/413' },
        default: { $ref: '#/paths/~1collections/get/responses/default' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/instances/:instanceId/locations/:locationId',
    describeRoute({
      tags: ['Instance data queries'],
      summary:
        'Query end point for queries of instance {instanceId} of collection {collectionId} defined by a location id',
      description: 'Return data the for the location defined by locid',
      operationId: 'GetInstanceDataForLocation',
      responses: {
        '200': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/200' },
        '202': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/202' },
        '308': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/308' },
        '400': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/400' },
        '404': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/404' },
        '413': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/413' },
        default: { $ref: '#/paths/~1collections/get/responses/default' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collectionId/instances/:instanceId/locations/:locationId',
    describeRoute({
      tags: ['Instance data queries'],
      summary:
        'Query end point for queries of instance {instanceId} of collection {collectionId} defined by a location id',
      description: 'Return data the for the location defined by locid',
      operationId: 'PostInstanceDataForLocation',
      responses: {
        '200': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/200' },
        '202': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/202' },
        '308': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/308' },
        '400': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/400' },
        '404': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/404' },
        '413': { $ref: '#/paths/~1collections~1{collectionId}~1area/get/responses/413' },
        default: { $ref: '#/paths/~1collections/get/responses/default' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
