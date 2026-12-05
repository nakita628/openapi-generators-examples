import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getHandler = defineHandler({
  query: v.partial(v.object({ f: v.string() })),
  response: v.object({
    title: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Meteorological data server'] }))),
    description: v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'Access to Meteorological data via a Web API that conforms to the OGC API Environmental Data Retrieval specification.',
          ],
        }),
      ),
    ),
    links: v.pipe(
      v.array(
        v.object({
          href: v.pipe(
            v.string(),
            v.metadata({
              examples: ['https://example.com/collections/monitoringsites/locations/1234'],
            }),
          ),
          rel: v.pipe(v.string(), v.metadata({ examples: ['alternate'] })),
          type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['application/geo+json'] }))),
          hreflang: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
          title: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Monitoring site name'] }))),
          length: v.optional(v.pipe(v.number(), v.integer())),
          templated: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'defines if the link href value is a template with values requiring replacement',
              ),
            ),
          ),
        }),
      ),
      v.metadata({
        examples: [
          {
            href: 'https://example.org/edr/collections',
            hreflang: 'en',
            rel: 'data',
            type: 'application/json',
            title: '',
          },
        ],
      }),
    ),
    keywords: v.optional(v.pipe(v.array(v.string()), v.metadata({ examples: ['Temperature'] }))),
    provider: v.optional(
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.description('Name of organization providing the service')),
          url: v.pipe(v.string(), v.description('Link to service providers website')),
        }),
      ),
    ),
    contact: v.optional(
      v.partial(
        v.object({
          email: v.pipe(v.string(), v.description('Email address of service provider')),
          phone: v.pipe(v.string(), v.description('Phone number of service provider')),
          fax: v.pipe(v.string(), v.description('Fax number of service provider')),
          hours: v.string(),
          instructions: v.string(),
          address: v.string(),
          postalCode: v.string(),
          city: v.string(),
          stateorprovince: v.string(),
          country: v.string(),
        }),
      ),
    ),
  }),
})

export const getConformanceHandler = defineHandler({
  response: v.object({ conformsTo: v.array(v.string()) }),
})

export const getCollectionsHandler = defineHandler({
  query: v.partial(
    v.object({
      bbox: v.pipe(
        v.unknown(),
        v.metadata({
          oneOf: [
            { items: { type: 'number' }, type: 'array', minItems: 4, maxItems: 4 },
            { items: { type: 'number' }, type: 'array', minItems: 6, maxItems: 6 },
          ],
        }),
        v.union([
          v.pipe(
            v.unknown(),
            v.metadata({ items: { type: 'number' }, type: 'array', minItems: 4, maxItems: 4 }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
            ),
            v.length(4),
          ),
          v.pipe(
            v.unknown(),
            v.metadata({ items: { type: 'number' }, type: 'array', minItems: 6, maxItems: 6 }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
            ),
            v.length(6),
          ),
        ]),
      ),
      datetime: v.string(),
    }),
  ),
  response: v.object({
    links: v.pipe(
      v.array(v.lazy(() => Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems)),
      v.metadata({
        examples: [
          {
            href: 'https://example.org/edr/collections',
            hreflang: 'en',
            rel: 'self',
            type: 'application/yaml',
          },
        ],
      }),
    ),
    collections: v.array(
      Paths1collections1CollectionIdGetResponses200ContentApplication1jsonSchema,
    ),
  }),
})

export const getCollectionsCollectionIdHandler = defineHandler({
  param: v.object({ collectionId: v.string() }),
  response: v.object({
    links: v.pipe(
      v.array(v.lazy(() => Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems)),
      v.metadata({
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
    ),
    id: v.pipe(
      v.string(),
      v.description('id of the collection'),
      v.metadata({ examples: ['Metar data'] }),
    ),
    title: v.optional(
      v.pipe(
        v.string(),
        v.description('title of the collection'),
        v.metadata({ examples: ['Metar observations'] }),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('description of the collection'),
        v.metadata({ examples: ['Last 24 hours Metar observations'] }),
      ),
    ),
    keywords: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('List of keywords which help to describe the collection'),
      ),
    ),
    extent: v.pipe(
      v.partial(
        v.object({
          spatial: v.pipe(
            v.object({
              bbox: v.pipe(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.union([
                        v.pipe(v.array(v.number()), v.length(4)),
                        v.pipe(v.array(v.number()), v.length(6)),
                      ]),
                      v.description(
                        'Each bounding box is provided as four or six numbers, depending on\nwhether the coordinate reference system includes a vertical axis\n(height or depth):\n\n* Lower left corner, coordinate axis 1\n* Lower left corner, coordinate axis 2\n* Minimum value, coordinate axis 3 (optional)\n* Upper right corner, coordinate axis 1\n* Upper right corner, coordinate axis 2\n* Maximum value, coordinate axis 3 (optional)\n\nThe coordinate reference system of the values is WGS 84 longitude/latitude\n(https://www.opengis.net/def/crs/OGC/1.3/CRS84) unless a different coordinate\nreference system is specified in `crs`.\n\nFor WGS 84 longitude/latitude the values are in most cases the sequence of\nminimum longitude, minimum latitude, maximum longitude and maximum latitude.\nHowever, in cases where the box spans the antimeridian the first value\n(west-most box edge) is larger than the third value (east-most box edge).\n\nIf the vertical axis is included, the third and the sixth number are\nthe bottom and the top of the 3-dimensional bounding box.\n\nIf a feature has multiple spatial geometry properties, it is the decision of the\nserver whether only a single spatial geometry property is used to determine\nthe extent or all relevant geometries.',
                      ),
                    ),
                  ),
                  v.minLength(1),
                ),
                v.description(
                  'One or more bounding boxes that describe the spatial extent of the dataset.\nIn the Core only a single bounding box is supported. Extensions may support\nadditional areas. If multiple areas are provided, the union of the bounding\nboxes describes the spatial extent.',
                ),
                v.metadata({ examples: [[[-180, -90, 180, 90]]] }),
              ),
              values: v.optional(
                v.pipe(
                  v.object({
                    x: v.pipe(
                      v.array(v.string()),
                      v.description(
                        'x coordinates as number of repetitions / minimum value / interval \n(e.g. "R720/0/0.5") or a list of the values \n(e.g. 0, 0.5, 1.0, 1.5 ... 715, 720)',
                      ),
                    ),
                    y: v.pipe(
                      v.array(v.string()),
                      v.description(
                        'y coordinates as number of repetitions / minimum value / interval \n(e.g. "R361/90/-0.5") or a list of the values \n(e.g. 90, 89.5, 89, 88.5 ... -89.5,-90)',
                      ),
                    ),
                  }),
                  v.description(
                    'Provides information about the spatial resolution available in the collection\nfor the x and y coordinates  \nas number of repetitions / minimum value / interval (e.g. "R720/0/0.5") \nor a list of the values (e.g. 0, 0.5, 1.0, 1.5 ... 715, 720)',
                  ),
                ),
              ),
              crs: v.pipe(
                v.optional(
                  v.string(),
                  'GEOGCS["WGS 84",DATUM["WGS_1984",SPHEROID["WGS 84",6378137,298.257223563,AUTHORITY["EPSG","7030"]],AUTHORITY["EPSG","6326"]],PRIMEM["Greenwich",0,AUTHORITY["EPSG","8901"]],UNIT["degree",0.01745329251994328,AUTHORITY["EPSG","9122"]],AUTHORITY["EPSG","4326"]]',
                ),
                v.description(
                  'Coordinate reference system of the coordinates in the spatial extent\n(property `bbox`). The default reference system is WGS 84 longitude/latitude.\nIn the Core this is the only supported coordinate reference system.\nExtensions may support additional coordinate reference systems ',
                ),
              ),
              name: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Name of the vertical coordinate reference system'),
                ),
              ),
            }),
            v.description('The spatial extent of the information in the collection.'),
          ),
          temporal: v.pipe(
            v.object({
              interval: v.pipe(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.pipe(v.array(v.nullable(v.string())), v.length(2)),
                      v.description(
                        'Begin and end times of the time interval. The timestamps are in the\ntemporal coordinate reference system specified in `trs`. By default\nthis is the Gregorian calendar.',
                      ),
                    ),
                  ),
                  v.minLength(1),
                ),
                v.description('RFC3339 compliant Date and Time'),
                v.metadata({ examples: [[['2020-11-12T12:15Z', '2020-11-12T12:15Z']]] }),
              ),
              values: v.optional(
                v.pipe(
                  v.pipe(
                    v.array(
                      v.pipe(
                        v.nullable(v.string()),
                        v.metadata({
                          examples: [
                            [
                              'R12/2022-01-14T09:00Z/PT1H',
                              'R4/2022-01-14T21:00Z/PT3H',
                              'R4/2022-01-15T09:00Z/PT6H',
                            ],
                          ],
                        }),
                      ),
                    ),
                    v.minLength(1),
                  ),
                  v.description(
                    'Provides information about the time intervals available in the collection \nas ISO8601 compliant dates, either as a time range specified \nas start time / end time  (e.g. 2017-11-14T09:00Z/2017-11-14T21:00Z)  or\nas number of repetitions / start time / interval (e.g. R4/2017-11-14T21:00Z/PT3H) \nor a list of time values (e.g.\n2017-11-14T09:00Z,2017-11-14T12:00Z,2017-11-14T15:00Z,2017-11-14T18:00Z,2017-11-14T21:00Z)',
                  ),
                ),
              ),
              trs: v.pipe(
                v.optional(v.string(), 'https://www.opengis.net/def/uom/ISO-8601/0/Gregorian'),
                v.description(
                  'Coordinate reference system of the coordinates in the temporal extent\n(property `interval`). The default reference system is the Gregorian calendar.\nIn the Core this is the only supported temporal coordinate reference system.\nExtensions may support additional temporal coordinate reference systems ',
                ),
                v.metadata({
                  examples: [
                    'TIMECRS["DateTime",TDATUM["Gregorian Calendar"],CS[TemporalDateTime,1],AXIS["Time (T)",future]]',
                  ],
                }),
              ),
              name: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Name of the temporal coordinate reference system'),
                ),
              ),
            }),
            v.description('The temporal extent of the information in the collection.'),
          ),
          vertical: v.pipe(
            v.object({
              interval: v.pipe(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.pipe(v.array(v.nullable(v.string())), v.minLength(1)),
                      v.description(
                        'minimum and maximum heights of the vertical interval. The values are in the\nvertical coordinate reference system specified in `vrs`. By default\nthis is the vertical coordinate reference system of the source information.',
                      ),
                      v.metadata({ examples: [[['2', '100']]] }),
                    ),
                  ),
                  v.minLength(1),
                ),
                v.description(
                  'If multiple intervals are provided, the union of the intervals describes the vertical extent.',
                ),
              ),
              values: v.optional(
                v.pipe(
                  v.pipe(
                    v.array(
                      v.pipe(v.nullable(v.string()), v.metadata({ examples: [['R20/1000/-50']] })),
                    ),
                    v.minLength(1),
                  ),
                  v.description(
                    'Vertical level intervals that data in the collection is available at \nthese can be defined as follows:\nmin level / max level (e.g. "2/100") or \nas number of repetitions / start level / interval (e.g."R5/100/50") \nor a list of vertical levels (e.g. "2",10,"80","100"}\nThe value `null` is supported and indicates an open vertical interval.',
                  ),
                ),
              ),
              vrs: v.pipe(
                v.optional(
                  v.string(),
                  'VERTCS["WGS_1984",DATUM["D_WGS_1984",SPHEROID["WGS_1984",6378137.0,298.257223563]],PARAMETER["Vertical_Shift",0.0],PARAMETER["Direction",1.0],UNIT["Meter",1.0]],AXIS["Up",UP]',
                ),
                v.description(
                  'Coordinate reference system of the coordinates in the vertical extent\n(property `interval`). ',
                ),
                v.metadata({
                  examples: [
                    'VERTCS["WGS_1984",DATUM["D_WGS_1984",SPHEROID["WGS_1984",6378137.0,298.257223563]],PARAMETER["Vertical_Shift",0.0],PARAMETER["Direction",1.0],UNIT["Meter",1.0]],AXIS["Up",UP]',
                  ],
                }),
              ),
              name: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Name of the vertical coordinate reference system'),
                ),
              ),
            }),
            v.description('The vertical extent of the information in the collection.'),
          ),
          custom: v.pipe(
            v.array(
              v.pipe(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('The name of the custom dimension.'),
                    v.metadata({ examples: ['members'] }),
                  ),
                  interval: v.pipe(
                    v.pipe(
                      v.array(
                        v.pipe(
                          v.pipe(v.array(v.nullable(v.string())), v.minLength(1)),
                          v.description('minimum and maximum vakues of the custom interval.'),
                          v.metadata({ examples: [[['0', '50']]] }),
                        ),
                      ),
                      v.minLength(1),
                    ),
                    v.description(
                      'If multiple intervals are provided, the union of the intervals describes the custom extent.',
                    ),
                  ),
                  values: v.optional(
                    v.pipe(
                      v.pipe(
                        v.array(
                          v.pipe(v.nullable(v.string()), v.metadata({ examples: [['R20/0/5']] })),
                        ),
                        v.minLength(1),
                      ),
                      v.description(
                        'values that  data in the collection is available at \nthese can be defined as follows:\nmin level / max level (e.g. "2/100") or \nas number of repetitions / start level / interval (e.g."R5/100/50") \nor a list of custom dimension values (e.g. "25",50,"75"}\nThe value `null` is supported and indicates an open custom interval.',
                      ),
                    ),
                  ),
                  reference: v.pipe(
                    v.string(),
                    v.description('URI to a definition or description of the custom dimension'),
                    v.metadata({ examples: ['https://en.wikipedia.org/wiki/Percentile'] }),
                  ),
                }),
                v.description('custom dimension defintion'),
              ),
            ),
            v.description('The custom extents available in the collection.'),
          ),
        }),
      ),
      v.description(
        'The extent of the information in the collection. In the Core only spatial and temporal\nextents are specified. Extensions may add additional members to represent other\nextents, for example, thermal or pressure ranges.',
      ),
    ),
    data_queries: v.pipe(
      v.partial(
        v.object({
          position: v.partial(
            v.object({
              link: v.lazy(
                () => Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
              ),
            }),
          ),
          radius: v.partial(
            v.object({
              link: v.lazy(
                () => Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
              ),
            }),
          ),
          area: v.partial(
            v.object({
              link: v.lazy(
                () => Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
              ),
            }),
          ),
          cube: v.partial(
            v.object({
              link: v.lazy(
                () => Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
              ),
            }),
          ),
          trajectory: v.partial(
            v.object({
              link: v.lazy(
                () => Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
              ),
            }),
          ),
          corridor: v.partial(
            v.object({
              link: v.lazy(
                () => Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
              ),
            }),
          ),
          locations: v.partial(
            v.object({
              link: v.lazy(
                () => Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
              ),
            }),
          ),
          items: v.partial(
            v.object({
              link: v.lazy(
                () => Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
              ),
            }),
          ),
          instances: v.partial(
            v.object({
              link: v.lazy(
                () => Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
              ),
            }),
          ),
        }),
      ),
      v.description('Detailed information relevant to individual query types'),
    ),
    crs: v.pipe(
      v.array(v.string()),
      v.description('list of the coordinate reference systems the collection results can support'),
    ),
    output_formats: v.pipe(
      v.array(v.string()),
      v.description('list of formats the results can be presented in'),
      v.metadata({ examples: ['CoverageJSON'] }),
    ),
    parameter_names: v.pipe(
      v.record(v.string(), v.any()),
      v.description('list of the data parameters available in the collection'),
    ),
  }),
})

export const getCollectionsCollectionIdPositionHandler = defineHandler({
  query: v.object({ coords: v.string() }),
})

export const postCollectionsCollectionIdPositionHandler = defineHandler({
  json: v.object({
    coords: v.pipe(v.string(), v.description('Well Known Text Point definition')),
    z: v.optional(v.string()),
    datetime: v.optional(v.string()),
    'parameter-name': v.optional(v.array(v.string())),
    crs: v.optional(v.string()),
    f: v.optional(v.string()),
    limit: v.optional(v.number()),
  }),
})

export const getCollectionsCollectionIdRadiusHandler = defineHandler({
  query: v.object({
    coords: v.string(),
    within: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    'within-units': v.string(),
  }),
})

export const postCollectionsCollectionIdRadiusHandler = defineHandler({
  json: v.object({
    coords: v.pipe(v.string(), v.description('Well Known Text Point definition')),
    within: v.number(),
    'within-units': v.string(),
    z: v.optional(v.string()),
    datetime: v.optional(v.string()),
    'parameter-name': v.optional(v.array(v.string())),
    crs: v.optional(v.string()),
    f: v.optional(v.string()),
    limit: v.optional(v.number()),
  }),
})

export const getCollectionsCollectionIdAreaHandler = defineHandler({
  query: v.object({
    coords: v.string(),
    z: v.optional(v.string()),
    'parameter-name': v.optional(v.string()),
    crs: v.optional(v.string()),
    'resolution-x': v.optional(v.string()),
    'resolution-y': v.optional(v.string()),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
  }),
  response: v.union([
    v.pipe(
      v.object({
        type: v.pipe(
          v.picklist(['Coverage', 'CoverageCollection', 'Domain']),
          v.description('Coverage domain type'),
        ),
        domainType: v.optional(v.string()),
        coverages: v.optional(
          v.array(
            v.object({
              type: v.pipe(v.literal('Coverage'), v.description('Coverage domain type')),
              domain: v.pipe(
                v.object({
                  type: v.literal('Domain'),
                  domainType: v.optional(v.string()),
                  axes: v.union([
                    v.pipe(
                      v.object({
                        x: v.pipe(
                          v.union([
                            v.pipe(
                              v.intersect([
                                v.lazy(
                                  () =>
                                    Paths1collections1CollectionId1areaGetResponses200ContentApplication1vndCovJsonSchemaPropertiesCoveragesItemsPropertiesDomainPropertiesAxesOneOf0PropertiesTAllOf0,
                                ),
                                v.partial(v.strictObject({ values: v.any(), bounds: v.any() })),
                              ]),
                              v.description(
                                'Axis defined by list of numeric axis values and optional bounds',
                              ),
                            ),
                            v.pipe(
                              v.strictObject({
                                start: v.number(),
                                stop: v.number(),
                                num: v.pipe(v.number(), v.integer(), v.minValue(1)),
                              }),
                              v.description('A regularly-spaced numeric axis'),
                            ),
                          ]),
                          v.description('Simple axis with numeric values'),
                        ),
                        y: v.lazy(
                          () =>
                            Paths1collections1CollectionId1areaGetResponses200ContentApplication1vndCovJsonSchemaPropertiesCoveragesItemsPropertiesDomainPropertiesAxesOneOf0PropertiesX,
                        ),
                        z: v.optional(
                          v.lazy(
                            () =>
                              Paths1collections1CollectionId1areaGetResponses200ContentApplication1vndCovJsonSchemaPropertiesCoveragesItemsPropertiesDomainPropertiesAxesOneOf0PropertiesX,
                          ),
                        ),
                        t: v.optional(
                          v.pipe(
                            v.intersect([
                              v.pipe(
                                v.object({
                                  dataType: v.optional(
                                    v.pipe(
                                      v.string(),
                                      v.check(
                                        (input) => !['primitive'].some((item) => item === input),
                                      ),
                                    ),
                                  ),
                                  values: v.pipe(
                                    v.array(v.any()),
                                    v.minLength(1),
                                    v.check((input) => new Set(input).size === input.length),
                                  ),
                                  coordinates: v.optional(
                                    v.pipe(v.array(v.string()), v.minLength(2)),
                                  ),
                                  bounds: v.optional(
                                    v.pipe(
                                      v.pipe(v.array(v.any()), v.minLength(2)),
                                      v.description(
                                        'Optional axis bounds. Shall be twice as long (and same data type) as "values"',
                                      ),
                                    ),
                                  ),
                                }),
                                v.description('Base schema for values-based axis schemas'),
                              ),
                              v.partial(v.strictObject({ values: v.any(), bounds: v.any() })),
                            ]),
                            v.description('Simple axis with string values (e.g. time strings)'),
                          ),
                        ),
                      }),
                      v.description('Grid domain: x and y are required, z and t optional'),
                    ),
                    v.pipe(
                      v.partial(
                        v.object({
                          axes: v.object({
                            composite: v.pipe(
                              v.intersect([
                                v.lazy(
                                  () =>
                                    Paths1collections1CollectionId1areaGetResponses200ContentApplication1vndCovJsonSchemaPropertiesCoveragesItemsPropertiesDomainPropertiesAxesOneOf0PropertiesTAllOf0,
                                ),
                                v.strictObject({
                                  dataType: v.literal('tuple'),
                                  values: v.any(),
                                  coordinates: v.any(),
                                }),
                              ]),
                              v.description('Tuple-based axis'),
                            ),
                            z: v.optional(
                              v.lazy(
                                () =>
                                  Paths1collections1CollectionId1areaGetResponses200ContentApplication1vndCovJsonSchemaPropertiesCoveragesItemsPropertiesDomainPropertiesAxesOneOf0PropertiesX,
                              ),
                            ),
                          }),
                        }),
                      ),
                      v.description(
                        'Trajectory domain: mandatory composite axis and optional z axis',
                      ),
                    ),
                  ]),
                  referencing: v.optional(
                    v.array(
                      v.lazy(
                        () =>
                          Paths1collections1CollectionId1areaGetResponses200ContentApplication1vndCovJsonSchemaPropertiesReferencingItems,
                      ),
                    ),
                  ),
                }),
                v.description(
                  'A Domain, which defines a set of positions and their extent in one or more referencing systems',
                ),
              ),
              ranges: v.record(
                v.string(),
                v.lazy(
                  () =>
                    Paths1collections1CollectionId1areaGetResponses200ContentApplication1vndCovJsonSchemaPropertiesRangesAdditionalProperties,
                ),
              ),
            }),
          ),
        ),
        parameters: v.optional(
          v.record(
            v.string(),
            v.lazy(
              () =>
                Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItems,
            ),
          ),
        ),
        ranges: v.optional(
          v.record(
            v.string(),
            v.pipe(
              v.union([
                v.partial(v.object({ values: v.any() })),
                v.partial(v.object({ values: v.any() })),
                v.partial(v.object({ values: v.any() })),
                v.object({ shape: v.any(), axisNames: v.any() }),
              ]),
              v.description(
                'Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order',
              ),
            ),
          ),
        ),
        referencing: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.object({
                  coordinates: v.pipe(v.array(v.string()), v.minLength(1)),
                  system: v.union([
                    v.pipe(
                      v.object({ calendar: v.string(), timeScale: v.optional(v.string()) }),
                      v.description('Temporal reference system'),
                    ),
                    v.pipe(
                      v.object({
                        id: v.optional(v.string()),
                        label: v.optional(
                          v.lazy(
                            () =>
                              Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                          ),
                        ),
                        description: v.optional(
                          v.lazy(
                            () =>
                              Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                          ),
                        ),
                        targetConcept: v.object({
                          id: v.optional(v.string()),
                          label: v.lazy(
                            () =>
                              Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                          ),
                          description: v.optional(
                            v.lazy(
                              () =>
                                Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                            ),
                          ),
                        }),
                        identifiers: v.optional(
                          v.record(
                            v.string(),
                            v.object({
                              id: v.optional(v.string()),
                              label: v.lazy(
                                () =>
                                  Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                              ),
                              description: v.optional(
                                v.lazy(
                                  () =>
                                    Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                                ),
                              ),
                            }),
                          ),
                        ),
                      }),
                      v.description('An identifier-based reference system'),
                    ),
                  ]),
                }),
                v.description(
                  'Reference System Connection object: connects coordinates to reference systems',
                ),
              ),
            ),
            v.minLength(1),
          ),
        ),
      }),
      v.description(
        'A geospatial coverage interchange format based on JavaScript Object Notation (JSON)',
      ),
    ),
    v.object({
      type: v.literal('FeatureCollection'),
      features: v.array(
        v.object({
          type: v.literal('Feature'),
          geometry: v.union([
            v.object({
              type: v.literal('Point'),
              coordinates: v.pipe(v.array(v.number()), v.minLength(2)),
            }),
            v.object({
              type: v.literal('MultiPoint'),
              coordinates: v.array(v.pipe(v.array(v.number()), v.minLength(2))),
            }),
            v.object({
              type: v.picklist(['LineString', 'LineStringM', 'LineStringZ', 'LineStringZM']),
              coordinates: v.array(
                v.pipe(
                  v.array(v.pipe(v.array(v.number()), v.minLength(2), v.maxLength(4))),
                  v.minLength(2),
                ),
              ),
            }),
            v.object({
              type: v.literal('MultiLineString'),
              coordinates: v.array(
                v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(2)),
              ),
            }),
            v.object({
              type: v.literal('Polygon'),
              coordinates: v.array(
                v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(4)),
              ),
            }),
            v.object({
              type: v.literal('MultiPolygon'),
              coordinates: v.array(
                v.array(
                  v.pipe(v.array(v.pipe(v.array(v.number()), v.minLength(2))), v.minLength(4)),
                ),
              ),
            }),
            v.object({
              type: v.literal('GeometryCollection'),
              geometries: v.array(
                v.union([
                  v.lazy(
                    () =>
                      Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesFeaturesItemsPropertiesGeometryOneOf0,
                  ),
                  v.lazy(
                    () =>
                      Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesFeaturesItemsPropertiesGeometryOneOf1,
                  ),
                  v.lazy(
                    () =>
                      Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesFeaturesItemsPropertiesGeometryOneOf2,
                  ),
                  v.lazy(
                    () =>
                      Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesFeaturesItemsPropertiesGeometryOneOf3,
                  ),
                  v.lazy(
                    () =>
                      Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesFeaturesItemsPropertiesGeometryOneOf4,
                  ),
                  v.lazy(
                    () =>
                      Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesFeaturesItemsPropertiesGeometryOneOf5,
                  ),
                ]),
              ),
            }),
          ]),
          properties: v.pipe(
            v.object({
              datetime: v.pipe(
                v.optional(v.string(), ''),
                v.description(
                  'Either a date-time or a period string that adheres to RFC 3339. Indicates the time instant or period for which data are available from the EDR feature.',
                ),
                v.metadata({ examples: ['2018-02-12T00:00:00Z/2018-03-18T12:31:12Z'] }),
              ),
              'parameter-name': v.pipe(
                v.array(
                  v.pipe(
                    v.optional(v.string(), ''),
                    v.description(
                      'Each entry should contain one parameter ID that can be used to query against the feature.',
                    ),
                    v.metadata({ examples: ['velocity'] }),
                  ),
                ),
                v.description(
                  'Unique IDs of available parameters, this is the value used for querying the data and corresponds to an ID in the parameter metadata of the collection.',
                ),
              ),
              label: v.pipe(
                v.optional(v.string(), ''),
                v.description('A label such as a site name or other text to use on a link.'),
                v.metadata({ examples: ['Site A'] }),
              ),
              edrqueryendpoint: v.pipe(
                v.optional(v.string(), ''),
                v.description(
                  'A URI identifying the query end point. May identify a specific location.',
                ),
                v.metadata({
                  examples: [
                    'https://example.org/api/collections/collection/locations/location_123d}',
                  ],
                }),
              ),
            }),
            v.description(
              'Properties to describe existing EDR features -- may be real-world or virtual sampling features.',
            ),
            v.metadata({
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
          ),
          id: v.optional(v.union([v.string(), v.pipe(v.number(), v.integer())])),
          links: v.optional(
            v.array(
              v.lazy(() => Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems),
            ),
          ),
        }),
      ),
      parameters: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.object({
                id: v.optional(v.string()),
                type: v.pipe(
                  v.literal('Parameter'),
                  v.description('Type of the parameter object, SHALL be "Parameter"'),
                ),
                description: v.optional(
                  v.pipe(
                    v.record(v.string(), v.string()),
                    v.description('Object representing an internationalised string.'),
                  ),
                ),
                observedProperty: v.pipe(
                  v.object({
                    id: v.optional(v.string()),
                    label: v.lazy(
                      () =>
                        Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                    ),
                    description: v.optional(
                      v.lazy(
                        () =>
                          Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                      ),
                    ),
                    categories: v.optional(
                      v.pipe(
                        v.array(
                          v.object({
                            id: v.string(),
                            label: v.lazy(
                              () =>
                                Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                            ),
                            description: v.optional(
                              v.lazy(
                                () =>
                                  Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                              ),
                            ),
                          }),
                        ),
                        v.minLength(1),
                      ),
                    ),
                  }),
                  v.description('A definition of the quantity being measured.'),
                ),
                unit: v.optional(
                  v.pipe(v.union([v.any(), v.any()]), v.description('The units of measure')),
                ),
                categoryEncoding: v.optional(
                  v.pipe(
                    v.record(
                      v.string(),
                      v.union([
                        v.pipe(v.number(), v.integer()),
                        v.array(v.pipe(v.number(), v.integer())),
                      ]),
                    ),
                    v.description('Maps IDs of categories in the observedProperty to range values'),
                  ),
                ),
              }),
              v.description('Represents metadata about the values of the coverage'),
            ),
          ),
          v.description('list of the data parameters available in the collection'),
        ),
      ),
      links: v.optional(
        v.array(
          v.lazy(() => Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems),
        ),
      ),
      timeStamp: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'This property indicates the time and date when the response was generated.',
          ),
          v.metadata({ examples: ['2017-08-17T08:05:32Z'] }),
        ),
      ),
      numberMatched: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'The number of features of the feature type that match the selection\nparameters like `bbox`.',
          ),
          v.metadata({ examples: [127] }),
        ),
      ),
      numberReturned: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'The number of features in the feature collection.\n\nA server may omit this information in a response, if the information\nabout the number of features is not known or difficult to compute.\n\nIf the value is provided, the value SHALL be identical to the number\nof items in the "features" array.',
          ),
          v.metadata({ examples: [10] }),
        ),
      ),
    }),
  ]),
})

export const postCollectionsCollectionIdAreaHandler = defineHandler({
  json: v.object({
    coords: v.pipe(v.string(), v.description('Well Known Text Polygon definition')),
    z: v.optional(v.string()),
    datetime: v.optional(v.string()),
    'parameter-name': v.optional(v.array(v.string())),
    crs: v.optional(v.string()),
    'resolution-x': v.optional(v.string()),
    'resolution-y': v.optional(v.string()),
    f: v.optional(v.string()),
    limit: v.optional(v.number()),
  }),
})

export const getCollectionsCollectionIdCubeHandler = defineHandler({
  query: v.object({
    bbox: v.pipe(
      v.unknown(),
      v.metadata({
        oneOf: [
          { items: { type: 'number' }, type: 'array', minItems: 4, maxItems: 4 },
          { items: { type: 'number' }, type: 'array', minItems: 6, maxItems: 6 },
        ],
      }),
      v.union([
        v.pipe(
          v.unknown(),
          v.metadata({ items: { type: 'number' }, type: 'array', minItems: 4, maxItems: 4 }),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
          ),
          v.length(4),
        ),
        v.pipe(
          v.unknown(),
          v.metadata({ items: { type: 'number' }, type: 'array', minItems: 6, maxItems: 6 }),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
          ),
          v.length(6),
        ),
      ]),
    ),
    z: v.optional(v.string()),
    'resolution-z': v.optional(v.string()),
  }),
})

export const postCollectionsCollectionIdCubeHandler = defineHandler({
  json: v.object({
    bbox: v.string(),
    z: v.optional(v.string()),
    datetime: v.optional(v.string()),
    'parameter-name': v.optional(v.array(v.string())),
    crs: v.optional(v.string()),
    f: v.optional(v.string()),
  }),
})

export const getCollectionsCollectionIdTrajectoryHandler = defineHandler({})

export const postCollectionsCollectionIdTrajectoryHandler = defineHandler({
  json: v.object({
    coords: v.pipe(v.string(), v.description('Well Known Text LineString definition')),
    z: v.optional(v.string()),
    datetime: v.optional(v.string()),
    'parameter-name': v.optional(v.array(v.string())),
    crs: v.optional(v.string()),
    f: v.optional(v.string()),
  }),
})

export const getCollectionsCollectionIdCorridorHandler = defineHandler({
  query: v.object({
    coords: v.string(),
    'corridor-width': v.string(),
    'width-units': v.string(),
    'corridor-height': v.string(),
    'height-units': v.string(),
  }),
})

export const postCollectionsCollectionIdCorridorHandler = defineHandler({
  json: v.object({
    coords: v.pipe(v.string(), v.description('Well Known Text LineString definition')),
    z: v.optional(v.string()),
    datetime: v.optional(v.string()),
    'parameter-name': v.optional(v.array(v.string())),
    'corridor-width': v.string(),
    'width-units': v.string(),
    'corridor-height': v.string(),
    'height-units': v.string(),
    'resolution-x': v.optional(v.string()),
    'resolution-y': v.optional(v.string()),
    crs: v.optional(v.string()),
    f: v.optional(v.string()),
  }),
})

export const getCollectionsCollectionIdItemsHandler = defineHandler({
  response: v.union([
    Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchema,
    v.string(),
  ]),
})

export const postCollectionsCollectionIdItemsHandler = defineHandler({
  json: v.object({ bbox: v.string(), datetime: v.optional(v.string()) }),
})

export const getCollectionsCollectionIdItemsItemIdHandler = defineHandler({
  param: v.object({ itemId: v.string() }),
})

export const postCollectionsCollectionIdItemsItemIdHandler = defineHandler({})

export const getCollectionsCollectionIdInstancesHandler = defineHandler({
  response: v.object({
    links: v.pipe(
      v.array(v.lazy(() => Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems)),
      v.metadata({
        examples: [
          {
            href: 'https://example.org/edr/collections/the_collection_id/instances',
            hreflang: 'en',
            rel: 'self',
            type: 'application/json',
          },
        ],
      }),
    ),
    instances: v.array(Paths1collections1CollectionIdGetResponses200ContentApplication1jsonSchema),
  }),
})

export const getCollectionsCollectionIdInstancesInstanceIdPositionHandler = defineHandler({})

export const postCollectionsCollectionIdInstancesInstanceIdPositionHandler = defineHandler({})

export const getCollectionsCollectionIdInstancesInstanceIdRadiusHandler = defineHandler({})

export const postCollectionsCollectionIdInstancesInstanceIdRadiusHandler = defineHandler({})

export const getCollectionsCollectionIdInstancesInstanceIdAreaHandler = defineHandler({
  param: v.object({ instanceId: v.string() }),
})

export const postCollectionsCollectionIdInstancesInstanceIdAreaHandler = defineHandler({})

export const getCollectionsCollectionIdInstancesInstanceIdCubeHandler = defineHandler({})

export const postCollectionsCollectionIdInstancesInstanceIdCubeHandler = defineHandler({})

export const getCollectionsCollectionIdInstancesInstanceIdTrajectoryHandler = defineHandler({})

export const postCollectionsCollectionIdInstancesInstanceIdTrajectoryHandler = defineHandler({})

export const getCollectionsCollectionIdInstancesInstanceIdCorridorHandler = defineHandler({})

export const postCollectionsCollectionIdInstancesInstanceIdCorridorHandler = defineHandler({})

export const getCollectionsCollectionIdLocationsHandler = defineHandler({})

export const postCollectionsCollectionIdLocationsHandler = defineHandler({
  json: v.partial(v.object({ bbox: v.string(), datetime: v.string(), limit: v.number() })),
})

export const getCollectionsCollectionIdLocationsLocationIdHandler = defineHandler({
  param: v.object({ locationId: v.string() }),
})

export const postCollectionsCollectionIdLocationsLocationIdHandler = defineHandler({
  json: v.partial(
    v.object({
      datetime: v.string(),
      'parameter-name': v.array(v.string()),
      crs: v.string(),
      f: v.string(),
      limit: v.number(),
    }),
  ),
})

export const getCollectionsCollectionIdInstancesInstanceIdLocationsHandler = defineHandler({})

export const postCollectionsCollectionIdInstancesInstanceIdLocationsHandler = defineHandler({})

export const getCollectionsCollectionIdInstancesInstanceIdLocationsLocationIdHandler =
  defineHandler({})

export const postCollectionsCollectionIdInstancesInstanceIdLocationsLocationIdHandler =
  defineHandler({})
