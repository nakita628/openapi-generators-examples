import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.object({
                  links: z
                    .array(
                      z.lazy(
                        () =>
                          Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                      ),
                    )
                    .meta({
                      examples: [
                        {
                          href: 'https://example.org/edr/collections',
                          hreflang: 'en',
                          rel: 'self',
                          type: 'application/yaml',
                        },
                      ],
                    }),
                  collections: z.array(
                    Paths1collections1CollectionIdGetResponses200ContentApplication1jsonSchema,
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(z.string()) },
          },
        },
        default: {
          description: 'An error occured.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ code: z.string(), description: z.string().exactOptional() }),
              ),
            },
            'text/html': { schema: resolver(z.string()) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        bbox: z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  ),
                )
                .length(4),
            ),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  ),
                )
                .length(6),
            ),
          ])
          .exactOptional(),
        datetime: z.string().exactOptional(),
      }),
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
                z.object({
                  links: z
                    .array(
                      z.lazy(
                        () =>
                          Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                      ),
                    )
                    .meta({
                      examples: [
                        {
                          href: 'https://example.org/service/description.html',
                          hreflang: 'en',
                          rel: 'service-doc',
                          type: 'text/html',
                          title: '',
                        },
                      ],
                    }),
                  id: z
                    .string()
                    .meta({ description: 'id of the collection', examples: ['Metar data'] }),
                  title: z
                    .string()
                    .meta({
                      description: 'title of the collection',
                      examples: ['Metar observations'],
                    })
                    .exactOptional(),
                  description: z
                    .string()
                    .meta({
                      description: 'description of the collection',
                      examples: ['Last 24 hours Metar observations'],
                    })
                    .exactOptional(),
                  keywords: z
                    .array(z.string())
                    .meta({ description: 'List of keywords which help to describe the collection' })
                    .exactOptional(),
                  extent: z
                    .object({
                      spatial: z
                        .object({
                          bbox: z
                            .array(
                              z
                                .xor([z.array(z.number()).length(4), z.array(z.number()).length(6)])
                                .meta({
                                  description:
                                    'Each bounding box is provided as four or six numbers, depending on\nwhether the coordinate reference system includes a vertical axis\n(height or depth):\n\n* Lower left corner, coordinate axis 1\n* Lower left corner, coordinate axis 2\n* Minimum value, coordinate axis 3 (optional)\n* Upper right corner, coordinate axis 1\n* Upper right corner, coordinate axis 2\n* Maximum value, coordinate axis 3 (optional)\n\nThe coordinate reference system of the values is WGS 84 longitude/latitude\n(https://www.opengis.net/def/crs/OGC/1.3/CRS84) unless a different coordinate\nreference system is specified in `crs`.\n\nFor WGS 84 longitude/latitude the values are in most cases the sequence of\nminimum longitude, minimum latitude, maximum longitude and maximum latitude.\nHowever, in cases where the box spans the antimeridian the first value\n(west-most box edge) is larger than the third value (east-most box edge).\n\nIf the vertical axis is included, the third and the sixth number are\nthe bottom and the top of the 3-dimensional bounding box.\n\nIf a feature has multiple spatial geometry properties, it is the decision of the\nserver whether only a single spatial geometry property is used to determine\nthe extent or all relevant geometries.',
                                }),
                            )
                            .min(1)
                            .meta({
                              description:
                                'One or more bounding boxes that describe the spatial extent of the dataset.\nIn the Core only a single bounding box is supported. Extensions may support\nadditional areas. If multiple areas are provided, the union of the bounding\nboxes describes the spatial extent.',
                              examples: [[[-180, -90, 180, 90]]],
                            }),
                          values: z
                            .object({
                              x: z
                                .array(z.string())
                                .meta({
                                  description:
                                    'x coordinates as number of repetitions / minimum value / interval \n(e.g. "R720/0/0.5") or a list of the values \n(e.g. 0, 0.5, 1.0, 1.5 ... 715, 720)',
                                }),
                              y: z
                                .array(z.string())
                                .meta({
                                  description:
                                    'y coordinates as number of repetitions / minimum value / interval \n(e.g. "R361/90/-0.5") or a list of the values \n(e.g. 90, 89.5, 89, 88.5 ... -89.5,-90)',
                                }),
                            })
                            .meta({
                              description:
                                'Provides information about the spatial resolution available in the collection\nfor the x and y coordinates  \nas number of repetitions / minimum value / interval (e.g. "R720/0/0.5") \nor a list of the values (e.g. 0, 0.5, 1.0, 1.5 ... 715, 720)',
                            })
                            .exactOptional(),
                          crs: z
                            .string()
                            .default(
                              'GEOGCS["WGS 84",DATUM["WGS_1984",SPHEROID["WGS 84",6378137,298.257223563,AUTHORITY["EPSG","7030"]],AUTHORITY["EPSG","6326"]],PRIMEM["Greenwich",0,AUTHORITY["EPSG","8901"]],UNIT["degree",0.01745329251994328,AUTHORITY["EPSG","9122"]],AUTHORITY["EPSG","4326"]]',
                            )
                            .meta({
                              description:
                                'Coordinate reference system of the coordinates in the spatial extent\n(property `bbox`). The default reference system is WGS 84 longitude/latitude.\nIn the Core this is the only supported coordinate reference system.\nExtensions may support additional coordinate reference systems ',
                            }),
                          name: z
                            .string()
                            .meta({
                              description: 'Name of the vertical coordinate reference system',
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description: 'The spatial extent of the information in the collection.',
                        })
                        .exactOptional(),
                      temporal: z
                        .object({
                          interval: z
                            .array(
                              z
                                .array(z.string().nullable())
                                .length(2)
                                .meta({
                                  description:
                                    'Begin and end times of the time interval. The timestamps are in the\ntemporal coordinate reference system specified in `trs`. By default\nthis is the Gregorian calendar.',
                                }),
                            )
                            .min(1)
                            .meta({
                              description: 'RFC3339 compliant Date and Time',
                              examples: [[['2020-11-12T12:15Z', '2020-11-12T12:15Z']]],
                            }),
                          values: z
                            .array(
                              z
                                .string()
                                .nullable()
                                .meta({
                                  examples: [
                                    [
                                      'R12/2022-01-14T09:00Z/PT1H',
                                      'R4/2022-01-14T21:00Z/PT3H',
                                      'R4/2022-01-15T09:00Z/PT6H',
                                    ],
                                  ],
                                }),
                            )
                            .min(1)
                            .meta({
                              description:
                                'Provides information about the time intervals available in the collection \nas ISO8601 compliant dates, either as a time range specified \nas start time / end time  (e.g. 2017-11-14T09:00Z/2017-11-14T21:00Z)  or\nas number of repetitions / start time / interval (e.g. R4/2017-11-14T21:00Z/PT3H) \nor a list of time values (e.g.\n2017-11-14T09:00Z,2017-11-14T12:00Z,2017-11-14T15:00Z,2017-11-14T18:00Z,2017-11-14T21:00Z)',
                            })
                            .exactOptional(),
                          trs: z
                            .string()
                            .default('https://www.opengis.net/def/uom/ISO-8601/0/Gregorian')
                            .meta({
                              description:
                                'Coordinate reference system of the coordinates in the temporal extent\n(property `interval`). The default reference system is the Gregorian calendar.\nIn the Core this is the only supported temporal coordinate reference system.\nExtensions may support additional temporal coordinate reference systems ',
                              examples: [
                                'TIMECRS["DateTime",TDATUM["Gregorian Calendar"],CS[TemporalDateTime,1],AXIS["Time (T)",future]]',
                              ],
                            }),
                          name: z
                            .string()
                            .meta({
                              description: 'Name of the temporal coordinate reference system',
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description: 'The temporal extent of the information in the collection.',
                        })
                        .exactOptional(),
                      vertical: z
                        .object({
                          interval: z
                            .array(
                              z
                                .array(z.string().nullable())
                                .min(1)
                                .meta({
                                  description:
                                    'minimum and maximum heights of the vertical interval. The values are in the\nvertical coordinate reference system specified in `vrs`. By default\nthis is the vertical coordinate reference system of the source information.',
                                  examples: [[['2', '100']]],
                                }),
                            )
                            .min(1)
                            .meta({
                              description:
                                'If multiple intervals are provided, the union of the intervals describes the vertical extent.',
                            }),
                          values: z
                            .array(
                              z
                                .string()
                                .nullable()
                                .meta({ examples: [['R20/1000/-50']] }),
                            )
                            .min(1)
                            .meta({
                              description:
                                'Vertical level intervals that data in the collection is available at \nthese can be defined as follows:\nmin level / max level (e.g. "2/100") or \nas number of repetitions / start level / interval (e.g."R5/100/50") \nor a list of vertical levels (e.g. "2",10,"80","100"}\nThe value `null` is supported and indicates an open vertical interval.',
                            })
                            .exactOptional(),
                          vrs: z
                            .string()
                            .default(
                              'VERTCS["WGS_1984",DATUM["D_WGS_1984",SPHEROID["WGS_1984",6378137.0,298.257223563]],PARAMETER["Vertical_Shift",0.0],PARAMETER["Direction",1.0],UNIT["Meter",1.0]],AXIS["Up",UP]',
                            )
                            .meta({
                              description:
                                'Coordinate reference system of the coordinates in the vertical extent\n(property `interval`). ',
                              examples: [
                                'VERTCS["WGS_1984",DATUM["D_WGS_1984",SPHEROID["WGS_1984",6378137.0,298.257223563]],PARAMETER["Vertical_Shift",0.0],PARAMETER["Direction",1.0],UNIT["Meter",1.0]],AXIS["Up",UP]',
                              ],
                            }),
                          name: z
                            .string()
                            .meta({
                              description: 'Name of the vertical coordinate reference system',
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description: 'The vertical extent of the information in the collection.',
                        })
                        .exactOptional(),
                      custom: z
                        .array(
                          z
                            .object({
                              id: z
                                .string()
                                .meta({
                                  description: 'The name of the custom dimension.',
                                  examples: ['members'],
                                }),
                              interval: z
                                .array(
                                  z
                                    .array(z.string().nullable())
                                    .min(1)
                                    .meta({
                                      description:
                                        'minimum and maximum vakues of the custom interval.',
                                      examples: [[['0', '50']]],
                                    }),
                                )
                                .min(1)
                                .meta({
                                  description:
                                    'If multiple intervals are provided, the union of the intervals describes the custom extent.',
                                }),
                              values: z
                                .array(
                                  z
                                    .string()
                                    .nullable()
                                    .meta({ examples: [['R20/0/5']] }),
                                )
                                .min(1)
                                .meta({
                                  description:
                                    'values that  data in the collection is available at \nthese can be defined as follows:\nmin level / max level (e.g. "2/100") or \nas number of repetitions / start level / interval (e.g."R5/100/50") \nor a list of custom dimension values (e.g. "25",50,"75"}\nThe value `null` is supported and indicates an open custom interval.',
                                })
                                .exactOptional(),
                              reference: z
                                .string()
                                .meta({
                                  description:
                                    'URI to a definition or description of the custom dimension',
                                  examples: ['https://en.wikipedia.org/wiki/Percentile'],
                                }),
                            })
                            .meta({ description: 'custom dimension defintion' }),
                        )
                        .meta({ description: 'The custom extents available in the collection.' })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'The extent of the information in the collection. In the Core only spatial and temporal\nextents are specified. Extensions may add additional members to represent other\nextents, for example, thermal or pressure ranges.',
                    }),
                  data_queries: z
                    .object({
                      position: z
                        .object({
                          link: z
                            .lazy(
                              () =>
                                Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                            )
                            .exactOptional(),
                        })
                        .exactOptional(),
                      radius: z
                        .object({
                          link: z
                            .lazy(
                              () =>
                                Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                            )
                            .exactOptional(),
                        })
                        .exactOptional(),
                      area: z
                        .object({
                          link: z
                            .lazy(
                              () =>
                                Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                            )
                            .exactOptional(),
                        })
                        .exactOptional(),
                      cube: z
                        .object({
                          link: z
                            .lazy(
                              () =>
                                Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                            )
                            .exactOptional(),
                        })
                        .exactOptional(),
                      trajectory: z
                        .object({
                          link: z
                            .lazy(
                              () =>
                                Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                            )
                            .exactOptional(),
                        })
                        .exactOptional(),
                      corridor: z
                        .object({
                          link: z
                            .lazy(
                              () =>
                                Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                            )
                            .exactOptional(),
                        })
                        .exactOptional(),
                      locations: z
                        .object({
                          link: z
                            .lazy(
                              () =>
                                Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                            )
                            .exactOptional(),
                        })
                        .exactOptional(),
                      items: z
                        .object({
                          link: z
                            .lazy(
                              () =>
                                Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                            )
                            .exactOptional(),
                        })
                        .exactOptional(),
                      instances: z
                        .object({
                          link: z
                            .lazy(
                              () =>
                                Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                            )
                            .exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description: 'Detailed information relevant to individual query types',
                    }),
                  crs: z
                    .array(z.string())
                    .meta({
                      description:
                        'list of the coordinate reference systems the collection results can support',
                    }),
                  output_formats: z
                    .array(z.string())
                    .meta({
                      description: 'list of formats the results can be presented in',
                      examples: ['CoverageJSON'],
                    }),
                  parameter_names: z
                    .record(z.string(), z.any())
                    .meta({
                      description: 'list of the data parameters available in the collection',
                    }),
                }),
              ),
            },
            'text/html': { schema: resolver(z.string()) },
          },
        },
        default: { $ref: '#/paths/~1collections/get/responses/default' },
      },
    }),
    validator('param', z.object({ collectionId: z.string() })),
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
    validator('query', z.object({ coords: z.string() })),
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
      z.object({
        coords: z.string().meta({ description: 'Well Known Text Point definition' }),
        z: z.string().exactOptional(),
        datetime: z.string().exactOptional(),
        'parameter-name': z.array(z.string()).exactOptional(),
        crs: z.string().exactOptional(),
        f: z.string().exactOptional(),
        limit: z.number().exactOptional(),
      }),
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
      z.object({
        coords: z.string(),
        within: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        'within-units': z.string(),
      }),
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
      z.object({
        coords: z.string().meta({ description: 'Well Known Text Point definition' }),
        within: z.number(),
        'within-units': z.string(),
        z: z.string().exactOptional(),
        datetime: z.string().exactOptional(),
        'parameter-name': z.array(z.string()).exactOptional(),
        crs: z.string().exactOptional(),
        f: z.string().exactOptional(),
        limit: z.number().exactOptional(),
      }),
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
                z
                  .object({
                    type: z
                      .enum(['Coverage', 'CoverageCollection', 'Domain'])
                      .meta({ description: 'Coverage domain type' }),
                    domainType: z.string().exactOptional(),
                    coverages: z
                      .array(
                        z.object({
                          type: z.literal('Coverage').meta({ description: 'Coverage domain type' }),
                          domain: z
                            .object({
                              type: z.literal('Domain'),
                              domainType: z.string().exactOptional(),
                              axes: z.xor([
                                z
                                  .object({
                                    x: z
                                      .xor([
                                        z
                                          .intersection(
                                            z.lazy(
                                              () =>
                                                Paths1collections1CollectionId1areaGetResponses200ContentApplication1vndCovJsonSchemaPropertiesCoveragesItemsPropertiesDomainPropertiesAxesOneOf0PropertiesTAllOf0,
                                            ),
                                            z.strictObject({
                                              values: z.any().exactOptional(),
                                              bounds: z.any().exactOptional(),
                                            }),
                                          )
                                          .meta({
                                            description:
                                              'Axis defined by list of numeric axis values and optional bounds',
                                          }),
                                        z
                                          .strictObject({
                                            start: z.number(),
                                            stop: z.number(),
                                            num: z.int().min(1),
                                          })
                                          .meta({ description: 'A regularly-spaced numeric axis' }),
                                      ])
                                      .meta({ description: 'Simple axis with numeric values' }),
                                    y: z.lazy(
                                      () =>
                                        Paths1collections1CollectionId1areaGetResponses200ContentApplication1vndCovJsonSchemaPropertiesCoveragesItemsPropertiesDomainPropertiesAxesOneOf0PropertiesX,
                                    ),
                                    z: z
                                      .lazy(
                                        () =>
                                          Paths1collections1CollectionId1areaGetResponses200ContentApplication1vndCovJsonSchemaPropertiesCoveragesItemsPropertiesDomainPropertiesAxesOneOf0PropertiesX,
                                      )
                                      .exactOptional(),
                                    t: z
                                      .intersection(
                                        z
                                          .object({
                                            dataType: z
                                              .string()
                                              .refine((val) => !['primitive'].includes(val))
                                              .exactOptional(),
                                            values: z
                                              .array(z.any())
                                              .min(1)
                                              .refine((val) => new Set(val).size === val.length),
                                            coordinates: z.array(z.string()).min(2).exactOptional(),
                                            bounds: z
                                              .array(z.any())
                                              .min(2)
                                              .meta({
                                                description:
                                                  'Optional axis bounds. Shall be twice as long (and same data type) as "values"',
                                              })
                                              .exactOptional(),
                                          })
                                          .meta({
                                            description:
                                              'Base schema for values-based axis schemas',
                                          }),
                                        z.strictObject({
                                          values: z.any().exactOptional(),
                                          bounds: z.any().exactOptional(),
                                        }),
                                      )
                                      .meta({
                                        description:
                                          'Simple axis with string values (e.g. time strings)',
                                      })
                                      .exactOptional(),
                                  })
                                  .meta({
                                    description:
                                      'Grid domain: x and y are required, z and t optional',
                                  }),
                                z
                                  .object({
                                    axes: z
                                      .object({
                                        composite: z
                                          .intersection(
                                            z.lazy(
                                              () =>
                                                Paths1collections1CollectionId1areaGetResponses200ContentApplication1vndCovJsonSchemaPropertiesCoveragesItemsPropertiesDomainPropertiesAxesOneOf0PropertiesTAllOf0,
                                            ),
                                            z.strictObject({
                                              dataType: z.literal('tuple'),
                                              values: z.any(),
                                              coordinates: z.any(),
                                            }),
                                          )
                                          .meta({ description: 'Tuple-based axis' }),
                                        z: z
                                          .lazy(
                                            () =>
                                              Paths1collections1CollectionId1areaGetResponses200ContentApplication1vndCovJsonSchemaPropertiesCoveragesItemsPropertiesDomainPropertiesAxesOneOf0PropertiesX,
                                          )
                                          .exactOptional(),
                                      })
                                      .exactOptional(),
                                  })
                                  .meta({
                                    description:
                                      'Trajectory domain: mandatory composite axis and optional z axis',
                                  }),
                              ]),
                              referencing: z
                                .array(
                                  z.lazy(
                                    () =>
                                      Paths1collections1CollectionId1areaGetResponses200ContentApplication1vndCovJsonSchemaPropertiesReferencingItems,
                                  ),
                                )
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'A Domain, which defines a set of positions and their extent in one or more referencing systems',
                            }),
                          ranges: z.record(
                            z.string(),
                            z.lazy(
                              () =>
                                Paths1collections1CollectionId1areaGetResponses200ContentApplication1vndCovJsonSchemaPropertiesRangesAdditionalProperties,
                            ),
                          ),
                        }),
                      )
                      .exactOptional(),
                    parameters: z
                      .record(
                        z.string(),
                        z.lazy(
                          () =>
                            Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItems,
                        ),
                      )
                      .exactOptional(),
                    ranges: z
                      .record(
                        z.string(),
                        z
                          .xor([
                            z.object({ values: z.any().exactOptional() }),
                            z.object({ values: z.any().exactOptional() }),
                            z.object({ values: z.any().exactOptional() }),
                            z.object({ shape: z.any(), axisNames: z.any() }),
                          ])
                          .meta({
                            description:
                              'Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order',
                          }),
                      )
                      .exactOptional(),
                    referencing: z
                      .array(
                        z
                          .object({
                            coordinates: z.array(z.string()).min(1),
                            system: z.xor([
                              z
                                .object({
                                  calendar: z.string(),
                                  timeScale: z.string().exactOptional(),
                                })
                                .meta({ description: 'Temporal reference system' }),
                              z
                                .object({
                                  id: z.string().exactOptional(),
                                  label: z
                                    .lazy(
                                      () =>
                                        Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                                    )
                                    .exactOptional(),
                                  description: z
                                    .lazy(
                                      () =>
                                        Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                                    )
                                    .exactOptional(),
                                  targetConcept: z.object({
                                    id: z.string().exactOptional(),
                                    label: z.lazy(
                                      () =>
                                        Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                                    ),
                                    description: z
                                      .lazy(
                                        () =>
                                          Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                                      )
                                      .exactOptional(),
                                  }),
                                  identifiers: z
                                    .record(
                                      z.string(),
                                      z.object({
                                        id: z.string().exactOptional(),
                                        label: z.lazy(
                                          () =>
                                            Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                                        ),
                                        description: z
                                          .lazy(
                                            () =>
                                              Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                                          )
                                          .exactOptional(),
                                      }),
                                    )
                                    .exactOptional(),
                                })
                                .meta({ description: 'An identifier-based reference system' }),
                            ]),
                          })
                          .meta({
                            description:
                              'Reference System Connection object: connects coordinates to reference systems',
                          }),
                      )
                      .min(1)
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'A geospatial coverage interchange format based on JavaScript Object Notation (JSON)',
                  }),
              ),
            },
            'application/geo+json': {
              schema: resolver(
                z.object({
                  type: z.literal('FeatureCollection'),
                  features: z.array(
                    z.object({
                      type: z.literal('Feature'),
                      geometry: z.xor([
                        z.object({
                          type: z.literal('Point'),
                          coordinates: z.array(z.number()).min(2),
                        }),
                        z.object({
                          type: z.literal('MultiPoint'),
                          coordinates: z.array(z.array(z.number()).min(2)),
                        }),
                        z.object({
                          type: z.enum([
                            'LineString',
                            'LineStringM',
                            'LineStringZ',
                            'LineStringZM',
                          ]),
                          coordinates: z.array(z.array(z.array(z.number()).min(2).max(4)).min(2)),
                        }),
                        z.object({
                          type: z.literal('MultiLineString'),
                          coordinates: z.array(z.array(z.array(z.number()).min(2)).min(2)),
                        }),
                        z.object({
                          type: z.literal('Polygon'),
                          coordinates: z.array(z.array(z.array(z.number()).min(2)).min(4)),
                        }),
                        z.object({
                          type: z.literal('MultiPolygon'),
                          coordinates: z.array(z.array(z.array(z.array(z.number()).min(2)).min(4))),
                        }),
                        z.object({
                          type: z.literal('GeometryCollection'),
                          geometries: z.array(
                            z.xor([
                              z.lazy(
                                () =>
                                  Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesFeaturesItemsPropertiesGeometryOneOf0,
                              ),
                              z.lazy(
                                () =>
                                  Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesFeaturesItemsPropertiesGeometryOneOf1,
                              ),
                              z.lazy(
                                () =>
                                  Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesFeaturesItemsPropertiesGeometryOneOf2,
                              ),
                              z.lazy(
                                () =>
                                  Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesFeaturesItemsPropertiesGeometryOneOf3,
                              ),
                              z.lazy(
                                () =>
                                  Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesFeaturesItemsPropertiesGeometryOneOf4,
                              ),
                              z.lazy(
                                () =>
                                  Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesFeaturesItemsPropertiesGeometryOneOf5,
                              ),
                            ]),
                          ),
                        }),
                      ]),
                      properties: z
                        .object({
                          datetime: z
                            .string()
                            .default('')
                            .meta({
                              description:
                                'Either a date-time or a period string that adheres to RFC 3339. Indicates the time instant or period for which data are available from the EDR feature.',
                              examples: ['2018-02-12T00:00:00Z/2018-03-18T12:31:12Z'],
                            }),
                          'parameter-name': z
                            .array(
                              z
                                .string()
                                .default('')
                                .meta({
                                  description:
                                    'Each entry should contain one parameter ID that can be used to query against the feature.',
                                  examples: ['velocity'],
                                }),
                            )
                            .meta({
                              description:
                                'Unique IDs of available parameters, this is the value used for querying the data and corresponds to an ID in the parameter metadata of the collection.',
                            }),
                          label: z
                            .string()
                            .default('')
                            .meta({
                              description:
                                'A label such as a site name or other text to use on a link.',
                              examples: ['Site A'],
                            }),
                          edrqueryendpoint: z
                            .string()
                            .default('')
                            .meta({
                              description:
                                'A URI identifying the query end point. May identify a specific location.',
                              examples: [
                                'https://example.org/api/collections/collection/locations/location_123d}',
                              ],
                            }),
                        })
                        .meta({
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
                        }),
                      id: z.xor([z.string(), z.int()]).exactOptional(),
                      links: z
                        .array(
                          z.lazy(
                            () =>
                              Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                          ),
                        )
                        .exactOptional(),
                    }),
                  ),
                  parameters: z
                    .array(
                      z
                        .object({
                          id: z.string().exactOptional(),
                          type: z
                            .literal('Parameter')
                            .meta({
                              description: 'Type of the parameter object, SHALL be "Parameter"',
                            }),
                          description: z
                            .record(z.string(), z.string())
                            .meta({
                              description: 'Object representing an internationalised string.',
                            })
                            .exactOptional(),
                          observedProperty: z
                            .object({
                              id: z.string().exactOptional(),
                              label: z.lazy(
                                () =>
                                  Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                              ),
                              description: z
                                .lazy(
                                  () =>
                                    Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                                )
                                .exactOptional(),
                              categories: z
                                .array(
                                  z.object({
                                    id: z.string(),
                                    label: z.lazy(
                                      () =>
                                        Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                                    ),
                                    description: z
                                      .lazy(
                                        () =>
                                          Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                                      )
                                      .exactOptional(),
                                  }),
                                )
                                .min(1)
                                .exactOptional(),
                            })
                            .meta({ description: 'A definition of the quantity being measured.' }),
                          unit: z
                            .union([z.any(), z.any()])
                            .meta({ description: 'The units of measure' })
                            .exactOptional(),
                          categoryEncoding: z
                            .record(z.string(), z.xor([z.int(), z.array(z.int())]))
                            .meta({
                              description:
                                'Maps IDs of categories in the observedProperty to range values',
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description: 'Represents metadata about the values of the coverage',
                        }),
                    )
                    .meta({
                      description: 'list of the data parameters available in the collection',
                    })
                    .exactOptional(),
                  links: z
                    .array(
                      z.lazy(
                        () =>
                          Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                      ),
                    )
                    .exactOptional(),
                  timeStamp: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description:
                        'This property indicates the time and date when the response was generated.',
                      examples: ['2017-08-17T08:05:32Z'],
                    })
                    .exactOptional(),
                  numberMatched: z
                    .int()
                    .min(0)
                    .meta({
                      description:
                        'The number of features of the feature type that match the selection\nparameters like `bbox`.',
                      examples: [127],
                    })
                    .exactOptional(),
                  numberReturned: z
                    .int()
                    .min(0)
                    .meta({
                      description:
                        'The number of features in the feature collection.\n\nA server may omit this information in a response, if the information\nabout the number of features is not known or difficult to compute.\n\nIf the value is provided, the value SHALL be identical to the number\nof items in the "features" array.',
                      examples: [10],
                    })
                    .exactOptional(),
                }),
              ),
            },
            'application/x-netcdf': { schema: resolver(z.object({})) },
            'text/xml': { schema: resolver(z.string()) },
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
      z.object({
        coords: z.string(),
        z: z.string().exactOptional(),
        'parameter-name': z.string().exactOptional(),
        crs: z.string().exactOptional(),
        'resolution-x': z.string().exactOptional(),
        'resolution-y': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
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
      z.object({
        coords: z.string().meta({ description: 'Well Known Text Polygon definition' }),
        z: z.string().exactOptional(),
        datetime: z.string().exactOptional(),
        'parameter-name': z.array(z.string()).exactOptional(),
        crs: z.string().exactOptional(),
        'resolution-x': z.string().exactOptional(),
        'resolution-y': z.string().exactOptional(),
        f: z.string().exactOptional(),
        limit: z.number().exactOptional(),
      }),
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
      z.object({
        bbox: z.union([
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
              )
              .length(4),
          ),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
              )
              .length(6),
          ),
        ]),
        z: z.string().exactOptional(),
        'resolution-z': z.string().exactOptional(),
      }),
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
      z.object({
        bbox: z.string(),
        z: z.string().exactOptional(),
        datetime: z.string().exactOptional(),
        'parameter-name': z.array(z.string()).exactOptional(),
        crs: z.string().exactOptional(),
        f: z.string().exactOptional(),
      }),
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
      z.object({
        coords: z.string().meta({ description: 'Well Known Text LineString definition' }),
        z: z.string().exactOptional(),
        datetime: z.string().exactOptional(),
        'parameter-name': z.array(z.string()).exactOptional(),
        crs: z.string().exactOptional(),
        f: z.string().exactOptional(),
      }),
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
      z.object({
        coords: z.string(),
        'corridor-width': z.string(),
        'width-units': z.string(),
        'corridor-height': z.string(),
        'height-units': z.string(),
      }),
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
      z.object({
        coords: z.string().meta({ description: 'Well Known Text LineString definition' }),
        z: z.string().exactOptional(),
        datetime: z.string().exactOptional(),
        'parameter-name': z.array(z.string()).exactOptional(),
        'corridor-width': z.string(),
        'width-units': z.string(),
        'corridor-height': z.string(),
        'height-units': z.string(),
        'resolution-x': z.string().exactOptional(),
        'resolution-y': z.string().exactOptional(),
        crs: z.string().exactOptional(),
        f: z.string().exactOptional(),
      }),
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
            'application/json': { schema: resolver(z.string()) },
            'text/xml': { schema: resolver(z.string()) },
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
    validator('json', z.object({ bbox: z.string(), datetime: z.string().exactOptional() })),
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
    validator('param', z.object({ itemId: z.string() })),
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
                z.object({
                  links: z
                    .array(
                      z.lazy(
                        () =>
                          Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                      ),
                    )
                    .meta({
                      examples: [
                        {
                          href: 'https://example.org/edr/collections/the_collection_id/instances',
                          hreflang: 'en',
                          rel: 'self',
                          type: 'application/json',
                        },
                      ],
                    }),
                  instances: z.array(
                    Paths1collections1CollectionIdGetResponses200ContentApplication1jsonSchema,
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(z.string()) },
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
    validator('param', z.object({ instanceId: z.string() })),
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
      z.object({
        bbox: z.string().exactOptional(),
        datetime: z.string().exactOptional(),
        limit: z.number().exactOptional(),
      }),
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
    validator('param', z.object({ locationId: z.string() })),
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
      z.object({
        datetime: z.string().exactOptional(),
        'parameter-name': z.array(z.string()).exactOptional(),
        crs: z.string().exactOptional(),
        f: z.string().exactOptional(),
        limit: z.number().exactOptional(),
      }),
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
