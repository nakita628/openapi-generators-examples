import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                type({
                  links: type(
                    Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                  ).array(),
                  collections: type(
                    Paths1collections1CollectionIdGetResponses200ContentApplication1jsonSchema,
                  ).array(),
                }),
              ),
            },
            'text/html': { schema: resolver(type('string')) },
          },
        },
        default: {
          description: 'An error occured.',
          content: {
            'application/json': {
              schema: resolver(type({ code: 'string', 'description?': 'string' })),
            },
            'text/html': { schema: resolver(type('string')) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'bbox?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  }),
                ).array(),
              ).and(type('unknown[] == 4')),
            ),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  }),
                ).array(),
              ).and(type('unknown[] == 6')),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'datetime?': 'string',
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
                type({
                  links: type(
                    Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                  ).array(),
                  id: type('string').describe('id of the collection'),
                  'title?': type('string').describe('title of the collection'),
                  'description?': type('string').describe('description of the collection'),
                  'keywords?': type('string[]').describe(
                    'List of keywords which help to describe the collection',
                  ),
                  extent: type({
                    'spatial?': type({
                      bbox: type(
                        type(
                          type(type('number[]').and(type('unknown[] == 4')))
                            .or(type('number[]').and(type('unknown[] == 6')))
                            .describe(
                              'Each bounding box is provided as four or six numbers, depending on\nwhether the coordinate reference system includes a vertical axis\n(height or depth):\n\n* Lower left corner, coordinate axis 1\n* Lower left corner, coordinate axis 2\n* Minimum value, coordinate axis 3 (optional)\n* Upper right corner, coordinate axis 1\n* Upper right corner, coordinate axis 2\n* Maximum value, coordinate axis 3 (optional)\n\nThe coordinate reference system of the values is WGS 84 longitude/latitude\n(https://www.opengis.net/def/crs/OGC/1.3/CRS84) unless a different coordinate\nreference system is specified in `crs`.\n\nFor WGS 84 longitude/latitude the values are in most cases the sequence of\nminimum longitude, minimum latitude, maximum longitude and maximum latitude.\nHowever, in cases where the box spans the antimeridian the first value\n(west-most box edge) is larger than the third value (east-most box edge).\n\nIf the vertical axis is included, the third and the sixth number are\nthe bottom and the top of the 3-dimensional bounding box.\n\nIf a feature has multiple spatial geometry properties, it is the decision of the\nserver whether only a single spatial geometry property is used to determine\nthe extent or all relevant geometries.',
                            ),
                        ).array(),
                      )
                        .and(type('unknown[] >= 1'))
                        .describe(
                          'One or more bounding boxes that describe the spatial extent of the dataset.\nIn the Core only a single bounding box is supported. Extensions may support\nadditional areas. If multiple areas are provided, the union of the bounding\nboxes describes the spatial extent.',
                        ),
                      'values?': type({
                        x: type('string[]').describe(
                          'x coordinates as number of repetitions / minimum value / interval \n(e.g. "R720/0/0.5") or a list of the values \n(e.g. 0, 0.5, 1.0, 1.5 ... 715, 720)',
                        ),
                        y: type('string[]').describe(
                          'y coordinates as number of repetitions / minimum value / interval \n(e.g. "R361/90/-0.5") or a list of the values \n(e.g. 90, 89.5, 89, 88.5 ... -89.5,-90)',
                        ),
                      }).describe(
                        'Provides information about the spatial resolution available in the collection\nfor the x and y coordinates  \nas number of repetitions / minimum value / interval (e.g. "R720/0/0.5") \nor a list of the values (e.g. 0, 0.5, 1.0, 1.5 ... 715, 720)',
                      ),
                      crs: type('string').describe(
                        'Coordinate reference system of the coordinates in the spatial extent\n(property `bbox`). The default reference system is WGS 84 longitude/latitude.\nIn the Core this is the only supported coordinate reference system.\nExtensions may support additional coordinate reference systems ',
                      ),
                      'name?': type('string').describe(
                        'Name of the vertical coordinate reference system',
                      ),
                    }).describe('The spatial extent of the information in the collection.'),
                    'temporal?': type({
                      interval: type(
                        type(
                          type(type('string | null').array())
                            .and(type('unknown[] == 2'))
                            .describe(
                              'Begin and end times of the time interval. The timestamps are in the\ntemporal coordinate reference system specified in `trs`. By default\nthis is the Gregorian calendar.',
                            ),
                        ).array(),
                      )
                        .and(type('unknown[] >= 1'))
                        .describe('RFC3339 compliant Date and Time'),
                      'values?': type(type('string | null').array())
                        .and(type('unknown[] >= 1'))
                        .describe(
                          'Provides information about the time intervals available in the collection \nas ISO8601 compliant dates, either as a time range specified \nas start time / end time  (e.g. 2017-11-14T09:00Z/2017-11-14T21:00Z)  or\nas number of repetitions / start time / interval (e.g. R4/2017-11-14T21:00Z/PT3H) \nor a list of time values (e.g.\n2017-11-14T09:00Z,2017-11-14T12:00Z,2017-11-14T15:00Z,2017-11-14T18:00Z,2017-11-14T21:00Z)',
                        ),
                      trs: type('string').describe(
                        'Coordinate reference system of the coordinates in the temporal extent\n(property `interval`). The default reference system is the Gregorian calendar.\nIn the Core this is the only supported temporal coordinate reference system.\nExtensions may support additional temporal coordinate reference systems ',
                      ),
                      'name?': type('string').describe(
                        'Name of the temporal coordinate reference system',
                      ),
                    }).describe('The temporal extent of the information in the collection.'),
                    'vertical?': type({
                      interval: type(
                        type(
                          type(type('string | null').array())
                            .and(type('unknown[] >= 1'))
                            .describe(
                              'minimum and maximum heights of the vertical interval. The values are in the\nvertical coordinate reference system specified in `vrs`. By default\nthis is the vertical coordinate reference system of the source information.',
                            ),
                        ).array(),
                      )
                        .and(type('unknown[] >= 1'))
                        .describe(
                          'If multiple intervals are provided, the union of the intervals describes the vertical extent.',
                        ),
                      'values?': type(type('string | null').array())
                        .and(type('unknown[] >= 1'))
                        .describe(
                          'Vertical level intervals that data in the collection is available at \nthese can be defined as follows:\nmin level / max level (e.g. "2/100") or \nas number of repetitions / start level / interval (e.g."R5/100/50") \nor a list of vertical levels (e.g. "2",10,"80","100"}\nThe value `null` is supported and indicates an open vertical interval.',
                        ),
                      vrs: type('string').describe(
                        'Coordinate reference system of the coordinates in the vertical extent\n(property `interval`). ',
                      ),
                      'name?': type('string').describe(
                        'Name of the vertical coordinate reference system',
                      ),
                    }).describe('The vertical extent of the information in the collection.'),
                    'custom?': type(
                      type({
                        id: type('string').describe('The name of the custom dimension.'),
                        interval: type(
                          type(
                            type(type('string | null').array())
                              .and(type('unknown[] >= 1'))
                              .describe('minimum and maximum vakues of the custom interval.'),
                          ).array(),
                        )
                          .and(type('unknown[] >= 1'))
                          .describe(
                            'If multiple intervals are provided, the union of the intervals describes the custom extent.',
                          ),
                        'values?': type(type('string | null').array())
                          .and(type('unknown[] >= 1'))
                          .describe(
                            'values that  data in the collection is available at \nthese can be defined as follows:\nmin level / max level (e.g. "2/100") or \nas number of repetitions / start level / interval (e.g."R5/100/50") \nor a list of custom dimension values (e.g. "25",50,"75"}\nThe value `null` is supported and indicates an open custom interval.',
                          ),
                        reference: type('string').describe(
                          'URI to a definition or description of the custom dimension',
                        ),
                      }).describe('custom dimension defintion'),
                    )
                      .array()
                      .describe('The custom extents available in the collection.'),
                  }).describe(
                    'The extent of the information in the collection. In the Core only spatial and temporal\nextents are specified. Extensions may add additional members to represent other\nextents, for example, thermal or pressure ranges.',
                  ),
                  data_queries: type({
                    'position?': type({
                      'link?':
                        Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                    }),
                    'radius?': type({
                      'link?':
                        Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                    }),
                    'area?': type({
                      'link?':
                        Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                    }),
                    'cube?': type({
                      'link?':
                        Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                    }),
                    'trajectory?': type({
                      'link?':
                        Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                    }),
                    'corridor?': type({
                      'link?':
                        Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                    }),
                    'locations?': type({
                      'link?':
                        Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                    }),
                    'items?': type({
                      'link?':
                        Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                    }),
                    'instances?': type({
                      'link?':
                        Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                    }),
                  }).describe('Detailed information relevant to individual query types'),
                  crs: type('string[]').describe(
                    'list of the coordinate reference systems the collection results can support',
                  ),
                  output_formats: type('string[]').describe(
                    'list of formats the results can be presented in',
                  ),
                  parameter_names: type({ '[string]': 'unknown' }).describe(
                    'list of the data parameters available in the collection',
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(type('string')) },
          },
        },
        default: { $ref: '#/paths/~1collections/get/responses/default' },
      },
    }),
    validator('param', type({ collectionId: 'string' })),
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
    validator('query', type({ coords: 'string' })),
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
      type({
        coords: type('string').describe('Well Known Text Point definition'),
        'z?': 'string',
        'datetime?': 'string',
        'parameter-name?': 'string[]',
        'crs?': 'string',
        'f?': 'string',
        'limit?': 'number',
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
      type({
        coords: 'string',
        within: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'within-units': 'string',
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
      type({
        coords: type('string').describe('Well Known Text Point definition'),
        within: 'number',
        'within-units': 'string',
        'z?': 'string',
        'datetime?': 'string',
        'parameter-name?': 'string[]',
        'crs?': 'string',
        'f?': 'string',
        'limit?': 'number',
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
                type({
                  type: type("'Coverage' | 'CoverageCollection' | 'Domain'").describe(
                    'Coverage domain type',
                  ),
                  'domainType?': 'string',
                  'coverages?': type(
                    type({
                      type: type("'Coverage'").describe('Coverage domain type'),
                      domain: type({
                        type: "'Domain'",
                        'domainType?': 'string',
                        axes: type(
                          type({
                            x: type(
                              type(
                                Paths1collections1CollectionId1areaGetResponses200ContentApplication1vndCovJsonSchemaPropertiesCoveragesItemsPropertiesDomainPropertiesAxesOneOf0PropertiesTAllOf0,
                              )
                                .and(
                                  type({
                                    'values?': 'unknown',
                                    'bounds?': 'unknown',
                                    '+': 'reject',
                                  }),
                                )
                                .describe(
                                  'Axis defined by list of numeric axis values and optional bounds',
                                ),
                            )
                              .or(
                                type({
                                  start: 'number',
                                  stop: 'number',
                                  num: 'number.integer >= 1',
                                  '+': 'reject',
                                }).describe('A regularly-spaced numeric axis'),
                              )
                              .describe('Simple axis with numeric values'),
                            y: Paths1collections1CollectionId1areaGetResponses200ContentApplication1vndCovJsonSchemaPropertiesCoveragesItemsPropertiesDomainPropertiesAxesOneOf0PropertiesX,
                            'z?': Paths1collections1CollectionId1areaGetResponses200ContentApplication1vndCovJsonSchemaPropertiesCoveragesItemsPropertiesDomainPropertiesAxesOneOf0PropertiesX,
                            't?': type(
                              type({
                                'dataType?': type('string').narrow(
                                  (data: unknown) => !['primitive'].includes(data as never),
                                ),
                                values: type('unknown[]')
                                  .and(type('unknown[] >= 1'))
                                  .narrow(
                                    (data: unknown[], ctx) => new Set(data).size === data.length,
                                  ),
                                'coordinates?': type('string[]').and(type('unknown[] >= 2')),
                                'bounds?': type('unknown[]')
                                  .and(type('unknown[] >= 2'))
                                  .describe(
                                    'Optional axis bounds. Shall be twice as long (and same data type) as "values"',
                                  ),
                              }).describe('Base schema for values-based axis schemas'),
                            )
                              .and(
                                type({ 'values?': 'unknown', 'bounds?': 'unknown', '+': 'reject' }),
                              )
                              .describe('Simple axis with string values (e.g. time strings)'),
                          }).describe('Grid domain: x and y are required, z and t optional'),
                        ).or(
                          type({
                            'axes?': type({
                              composite: type(
                                Paths1collections1CollectionId1areaGetResponses200ContentApplication1vndCovJsonSchemaPropertiesCoveragesItemsPropertiesDomainPropertiesAxesOneOf0PropertiesTAllOf0,
                              )
                                .and(
                                  type({
                                    dataType: "'tuple'",
                                    values: 'unknown',
                                    coordinates: 'unknown',
                                    '+': 'reject',
                                  }),
                                )
                                .describe('Tuple-based axis'),
                              'z?': Paths1collections1CollectionId1areaGetResponses200ContentApplication1vndCovJsonSchemaPropertiesCoveragesItemsPropertiesDomainPropertiesAxesOneOf0PropertiesX,
                            }),
                          }).describe(
                            'Trajectory domain: mandatory composite axis and optional z axis',
                          ),
                        ),
                        'referencing?': type(
                          Paths1collections1CollectionId1areaGetResponses200ContentApplication1vndCovJsonSchemaPropertiesReferencingItems,
                        ).array(),
                      }).describe(
                        'A Domain, which defines a set of positions and their extent in one or more referencing systems',
                      ),
                      ranges: type({
                        '[string]':
                          Paths1collections1CollectionId1areaGetResponses200ContentApplication1vndCovJsonSchemaPropertiesRangesAdditionalProperties,
                      }),
                    }),
                  ).array(),
                  'parameters?': type({
                    '[string]':
                      Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItems,
                  }),
                  'ranges?': type({
                    '[string]': type(
                      type(
                        type(type({ 'values?': 'unknown' })).or(type({ 'values?': 'unknown' })),
                      ).or(type({ 'values?': 'unknown' })),
                    )
                      .or(type({ shape: 'unknown', axisNames: 'unknown' }))
                      .describe(
                        'Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order',
                      ),
                  }),
                  'referencing?': type(
                    type(
                      type({
                        coordinates: type('string[]').and(type('unknown[] >= 1')),
                        system: type(
                          type({ calendar: 'string', 'timeScale?': 'string' }).describe(
                            'Temporal reference system',
                          ),
                        ).or(
                          type({
                            'id?': 'string',
                            'label?':
                              Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                            'description?':
                              Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                            targetConcept: type({
                              'id?': 'string',
                              label:
                                Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                              'description?':
                                Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                            }),
                            'identifiers?': type({
                              '[string]': type({
                                'id?': 'string',
                                label:
                                  Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                                'description?':
                                  Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                              }),
                            }),
                          }).describe('An identifier-based reference system'),
                        ),
                      }).describe(
                        'Reference System Connection object: connects coordinates to reference systems',
                      ),
                    ).array(),
                  ).and(type('unknown[] >= 1')),
                }).describe(
                  'A geospatial coverage interchange format based on JavaScript Object Notation (JSON)',
                ),
              ),
            },
            'application/geo+json': {
              schema: resolver(
                type({
                  type: "'FeatureCollection'",
                  features: type(
                    type({
                      type: "'Feature'",
                      geometry: type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type({
                                    type: "'Point'",
                                    coordinates: type('number[]').and(type('unknown[] >= 2')),
                                  }),
                                ).or(
                                  type({
                                    type: "'MultiPoint'",
                                    coordinates: type(
                                      type('number[]').and(type('unknown[] >= 2')),
                                    ).array(),
                                  }),
                                ),
                              ).or(
                                type({
                                  type: "'LineString' | 'LineStringM' | 'LineStringZ' | 'LineStringZM'",
                                  coordinates: type(
                                    type(
                                      type(
                                        type('number[]').and(type('2 <= unknown[] <= 4')),
                                      ).array(),
                                    ).and(type('unknown[] >= 2')),
                                  ).array(),
                                }),
                              ),
                            ).or(
                              type({
                                type: "'MultiLineString'",
                                coordinates: type(
                                  type(
                                    type(type('number[]').and(type('unknown[] >= 2'))).array(),
                                  ).and(type('unknown[] >= 2')),
                                ).array(),
                              }),
                            ),
                          ).or(
                            type({
                              type: "'Polygon'",
                              coordinates: type(
                                type(
                                  type(type('number[]').and(type('unknown[] >= 2'))).array(),
                                ).and(type('unknown[] >= 4')),
                              ).array(),
                            }),
                          ),
                        ).or(
                          type({
                            type: "'MultiPolygon'",
                            coordinates: type(
                              type(
                                type(
                                  type(type('number[]').and(type('unknown[] >= 2'))).array(),
                                ).and(type('unknown[] >= 4')),
                              ).array(),
                            ).array(),
                          }),
                        ),
                      ).or(
                        type({
                          type: "'GeometryCollection'",
                          geometries: type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesFeaturesItemsPropertiesGeometryOneOf0,
                                    ).or(
                                      Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesFeaturesItemsPropertiesGeometryOneOf1,
                                    ),
                                  ).or(
                                    Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesFeaturesItemsPropertiesGeometryOneOf2,
                                  ),
                                ).or(
                                  Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesFeaturesItemsPropertiesGeometryOneOf3,
                                ),
                              ).or(
                                Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesFeaturesItemsPropertiesGeometryOneOf4,
                              ),
                            ).or(
                              Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesFeaturesItemsPropertiesGeometryOneOf5,
                            ),
                          ).array(),
                        }),
                      ),
                      properties: type({
                        datetime: type('string').describe(
                          'Either a date-time or a period string that adheres to RFC 3339. Indicates the time instant or period for which data are available from the EDR feature.',
                        ),
                        'parameter-name': type(
                          type('string').describe(
                            'Each entry should contain one parameter ID that can be used to query against the feature.',
                          ),
                        )
                          .array()
                          .describe(
                            'Unique IDs of available parameters, this is the value used for querying the data and corresponds to an ID in the parameter metadata of the collection.',
                          ),
                        label: type('string').describe(
                          'A label such as a site name or other text to use on a link.',
                        ),
                        edrqueryendpoint: type('string').describe(
                          'A URI identifying the query end point. May identify a specific location.',
                        ),
                      }).describe(
                        'Properties to describe existing EDR features -- may be real-world or virtual sampling features.',
                      ),
                      'id?': 'string | number.integer',
                      'links?': type(
                        Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                      ).array(),
                    }),
                  ).array(),
                  'parameters?': type(
                    type({
                      'id?': 'string',
                      type: type("'Parameter'").describe(
                        'Type of the parameter object, SHALL be "Parameter"',
                      ),
                      'description?': type({ '[string]': 'string' }).describe(
                        'Object representing an internationalised string.',
                      ),
                      observedProperty: type({
                        'id?': 'string',
                        label:
                          Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                        'description?':
                          Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                        'categories?': type(
                          type(
                            type({
                              id: 'string',
                              label:
                                Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                              'description?':
                                Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                            }),
                          ).array(),
                        ).and(type('unknown[] >= 1')),
                      }).describe('A definition of the quantity being measured.'),
                      'unit?': type('unknown | unknown').describe('The units of measure'),
                      'categoryEncoding?': type({
                        '[string]': 'number.integer | number.integer[]',
                      }).describe('Maps IDs of categories in the observedProperty to range values'),
                    }).describe('Represents metadata about the values of the coverage'),
                  )
                    .array()
                    .describe('list of the data parameters available in the collection'),
                  'links?': type(
                    Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                  ).array(),
                  'timeStamp?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe(
                    'This property indicates the time and date when the response was generated.',
                  ),
                  'numberMatched?': type('number.integer >= 0').describe(
                    'The number of features of the feature type that match the selection\nparameters like `bbox`.',
                  ),
                  'numberReturned?': type('number.integer >= 0').describe(
                    'The number of features in the feature collection.\n\nA server may omit this information in a response, if the information\nabout the number of features is not known or difficult to compute.\n\nIf the value is provided, the value SHALL be identical to the number\nof items in the "features" array.',
                  ),
                }),
              ),
            },
            'application/x-netcdf': { schema: resolver(type({})) },
            'text/xml': { schema: resolver(type('string')) },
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
      type({
        coords: 'string',
        'z?': 'string',
        'parameter-name?': 'string',
        'crs?': 'string',
        'resolution-x?': 'string',
        'resolution-y?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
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
      type({
        coords: type('string').describe('Well Known Text Polygon definition'),
        'z?': 'string',
        'datetime?': 'string',
        'parameter-name?': 'string[]',
        'crs?': 'string',
        'resolution-x?': 'string',
        'resolution-y?': 'string',
        'f?': 'string',
        'limit?': 'number',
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
      type({
        bbox: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  }),
                ).array(),
              ).and(type('unknown[] == 4')),
            ),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  }),
                ).array(),
              ).and(type('unknown[] == 6')),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'z?': 'string',
        'resolution-z?': 'string',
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
      type({
        bbox: 'string',
        'z?': 'string',
        'datetime?': 'string',
        'parameter-name?': 'string[]',
        'crs?': 'string',
        'f?': 'string',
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
      type({
        coords: type('string').describe('Well Known Text LineString definition'),
        'z?': 'string',
        'datetime?': 'string',
        'parameter-name?': 'string[]',
        'crs?': 'string',
        'f?': 'string',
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
      type({
        coords: 'string',
        'corridor-width': 'string',
        'width-units': 'string',
        'corridor-height': 'string',
        'height-units': 'string',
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
      type({
        coords: type('string').describe('Well Known Text LineString definition'),
        'z?': 'string',
        'datetime?': 'string',
        'parameter-name?': 'string[]',
        'corridor-width': 'string',
        'width-units': 'string',
        'corridor-height': 'string',
        'height-units': 'string',
        'resolution-x?': 'string',
        'resolution-y?': 'string',
        'crs?': 'string',
        'f?': 'string',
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
            'application/json': { schema: resolver(type('string')) },
            'text/xml': { schema: resolver(type('string')) },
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
    validator('json', type({ bbox: 'string', 'datetime?': 'string' })),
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
    validator('param', type({ itemId: 'string' })),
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
                type({
                  links: type(
                    Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                  ).array(),
                  instances: type(
                    Paths1collections1CollectionIdGetResponses200ContentApplication1jsonSchema,
                  ).array(),
                }),
              ),
            },
            'text/html': { schema: resolver(type('string')) },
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
    validator('param', type({ instanceId: 'string' })),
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
    validator('json', type({ 'bbox?': 'string', 'datetime?': 'string', 'limit?': 'number' })),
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
    validator('param', type({ locationId: 'string' })),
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
      type({
        'datetime?': 'string',
        'parameter-name?': 'string[]',
        'crs?': 'string',
        'f?': 'string',
        'limit?': 'number',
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
