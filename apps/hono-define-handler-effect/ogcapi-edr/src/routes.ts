import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const getHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ f: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      title: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Meteorological data server'] }),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'Access to Meteorological data via a Web API that conforms to the OGC API Environmental Data Retrieval specification.',
          ],
        }),
      ),
      links: Schema.Array(
        Schema.Struct({
          href: Schema.String.annotate({
            jsonSchemaExamples: ['https://example.com/collections/monitoringsites/locations/1234'],
          }),
          rel: Schema.String.annotate({ jsonSchemaExamples: ['alternate'] }),
          type: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['application/geo+json'] }),
          ),
          hreflang: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
          title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Monitoring site name'] }),
          ),
          length: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          templated: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'defines if the link href value is a template with values requiring replacement',
            }),
          ),
        }),
      ).annotate({
        jsonSchemaExamples: [
          {
            href: 'https://example.org/edr/collections',
            hreflang: 'en',
            rel: 'data',
            type: 'application/json',
            title: '',
          },
        ],
      }),
      keywords: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ jsonSchemaExamples: ['Temperature'] }),
      ),
      provider: Schema.optionalKey(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of organization providing the service' }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ description: 'Link to service providers website' }),
          ),
        }),
      ),
      contact: Schema.optionalKey(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.annotate({ description: 'Email address of service provider' }),
          ),
          phone: Schema.optionalKey(
            Schema.String.annotate({ description: 'Phone number of service provider' }),
          ),
          fax: Schema.optionalKey(
            Schema.String.annotate({ description: 'Fax number of service provider' }),
          ),
          hours: Schema.optionalKey(Schema.String),
          instructions: Schema.optionalKey(Schema.String),
          address: Schema.optionalKey(Schema.String),
          postalCode: Schema.optionalKey(Schema.String),
          city: Schema.optionalKey(Schema.String),
          stateorprovince: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
        }),
      ),
    }),
  ),
})

export const getConformanceHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({ conformsTo: Schema.Array(Schema.String) })),
})

export const getCollectionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      bbox: Schema.optionalKey(
        Schema.Union([
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                ),
              ).check(Schema.isBetweenLength(4, 4)),
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                ),
              ).check(Schema.isBetweenLength(6, 6)),
            ),
          ),
        ]),
      ),
      datetime: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      links: Schema.Array(
        Schema.suspend(
          () => Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
        ),
      ).annotate({
        jsonSchemaExamples: [
          {
            href: 'https://example.org/edr/collections',
            hreflang: 'en',
            rel: 'self',
            type: 'application/yaml',
          },
        ],
      }),
      collections: Schema.Array(
        Paths1collections1CollectionIdGetResponses200ContentApplication1jsonSchema,
      ),
    }),
  ),
})

export const getCollectionsCollectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collectionId: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      links: Schema.Array(
        Schema.suspend(
          () => Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
        ),
      ).annotate({
        jsonSchemaExamples: [
          {
            href: 'https://example.org/service/description.html',
            hreflang: 'en',
            rel: 'service-doc',
            type: 'text/html',
            title: '',
          },
        ],
      }),
      id: Schema.String.annotate({
        description: 'id of the collection',
        jsonSchemaExamples: ['Metar data'],
      }),
      title: Schema.optionalKey(
        Schema.String.annotate({
          description: 'title of the collection',
          jsonSchemaExamples: ['Metar observations'],
        }),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({
          description: 'description of the collection',
          jsonSchemaExamples: ['Last 24 hours Metar observations'],
        }),
      ),
      keywords: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'List of keywords which help to describe the collection',
        }),
      ),
      extent: Schema.Struct({
        spatial: Schema.Struct({
          bbox: Schema.Array(
            Schema.Union([
              Schema.Array(Schema.Number).check(Schema.isBetweenLength(4, 4)),
              Schema.Array(Schema.Number).check(Schema.isBetweenLength(6, 6)),
            ]).annotate({
              description:
                'Each bounding box is provided as four or six numbers, depending on\nwhether the coordinate reference system includes a vertical axis\n(height or depth):\n\n* Lower left corner, coordinate axis 1\n* Lower left corner, coordinate axis 2\n* Minimum value, coordinate axis 3 (optional)\n* Upper right corner, coordinate axis 1\n* Upper right corner, coordinate axis 2\n* Maximum value, coordinate axis 3 (optional)\n\nThe coordinate reference system of the values is WGS 84 longitude/latitude\n(https://www.opengis.net/def/crs/OGC/1.3/CRS84) unless a different coordinate\nreference system is specified in `crs`.\n\nFor WGS 84 longitude/latitude the values are in most cases the sequence of\nminimum longitude, minimum latitude, maximum longitude and maximum latitude.\nHowever, in cases where the box spans the antimeridian the first value\n(west-most box edge) is larger than the third value (east-most box edge).\n\nIf the vertical axis is included, the third and the sixth number are\nthe bottom and the top of the 3-dimensional bounding box.\n\nIf a feature has multiple spatial geometry properties, it is the decision of the\nserver whether only a single spatial geometry property is used to determine\nthe extent or all relevant geometries.',
            }),
          )
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                'One or more bounding boxes that describe the spatial extent of the dataset.\nIn the Core only a single bounding box is supported. Extensions may support\nadditional areas. If multiple areas are provided, the union of the bounding\nboxes describes the spatial extent.',
              jsonSchemaExamples: [[[-180, -90, 180, 90]]],
            }),
          values: Schema.optionalKey(
            Schema.Struct({
              x: Schema.Array(Schema.String).annotate({
                description:
                  'x coordinates as number of repetitions / minimum value / interval \n(e.g. "R720/0/0.5") or a list of the values \n(e.g. 0, 0.5, 1.0, 1.5 ... 715, 720)',
              }),
              y: Schema.Array(Schema.String).annotate({
                description:
                  'y coordinates as number of repetitions / minimum value / interval \n(e.g. "R361/90/-0.5") or a list of the values \n(e.g. 90, 89.5, 89, 88.5 ... -89.5,-90)',
              }),
            }).annotate({
              description:
                'Provides information about the spatial resolution available in the collection\nfor the x and y coordinates  \nas number of repetitions / minimum value / interval (e.g. "R720/0/0.5") \nor a list of the values (e.g. 0, 0.5, 1.0, 1.5 ... 715, 720)',
            }),
          ),
          crs: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed(
                'GEOGCS["WGS 84",DATUM["WGS_1984",SPHEROID["WGS 84",6378137,298.257223563,AUTHORITY["EPSG","7030"]],AUTHORITY["EPSG","6326"]],PRIMEM["Greenwich",0,AUTHORITY["EPSG","8901"]],UNIT["degree",0.01745329251994328,AUTHORITY["EPSG","9122"]],AUTHORITY["EPSG","4326"]]',
              ),
            ),
          ).annotate({
            description:
              'Coordinate reference system of the coordinates in the spatial extent\n(property `bbox`). The default reference system is WGS 84 longitude/latitude.\nIn the Core this is the only supported coordinate reference system.\nExtensions may support additional coordinate reference systems ',
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of the vertical coordinate reference system',
            }),
          ),
        }).annotate({ description: 'The spatial extent of the information in the collection.' }),
        temporal: Schema.Struct({
          interval: Schema.Array(
            Schema.Array(Schema.NullOr(Schema.String))
              .check(Schema.isBetweenLength(2, 2))
              .annotate({
                description:
                  'Begin and end times of the time interval. The timestamps are in the\ntemporal coordinate reference system specified in `trs`. By default\nthis is the Gregorian calendar.',
              }),
          )
            .check(Schema.isMinLength(1))
            .annotate({
              description: 'RFC3339 compliant Date and Time',
              jsonSchemaExamples: [[['2020-11-12T12:15Z', '2020-11-12T12:15Z']]],
            }),
          values: Schema.optionalKey(
            Schema.Array(
              Schema.NullOr(Schema.String).annotate({
                jsonSchemaExamples: [
                  [
                    'R12/2022-01-14T09:00Z/PT1H',
                    'R4/2022-01-14T21:00Z/PT3H',
                    'R4/2022-01-15T09:00Z/PT6H',
                  ],
                ],
              }),
            )
              .check(Schema.isMinLength(1))
              .annotate({
                description:
                  'Provides information about the time intervals available in the collection \nas ISO8601 compliant dates, either as a time range specified \nas start time / end time  (e.g. 2017-11-14T09:00Z/2017-11-14T21:00Z)  or\nas number of repetitions / start time / interval (e.g. R4/2017-11-14T21:00Z/PT3H) \nor a list of time values (e.g.\n2017-11-14T09:00Z,2017-11-14T12:00Z,2017-11-14T15:00Z,2017-11-14T18:00Z,2017-11-14T21:00Z)',
              }),
          ),
          trs: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('https://www.opengis.net/def/uom/ISO-8601/0/Gregorian'),
            ),
          ).annotate({
            description:
              'Coordinate reference system of the coordinates in the temporal extent\n(property `interval`). The default reference system is the Gregorian calendar.\nIn the Core this is the only supported temporal coordinate reference system.\nExtensions may support additional temporal coordinate reference systems ',
            jsonSchemaExamples: [
              'TIMECRS["DateTime",TDATUM["Gregorian Calendar"],CS[TemporalDateTime,1],AXIS["Time (T)",future]]',
            ],
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of the temporal coordinate reference system',
            }),
          ),
        }).annotate({ description: 'The temporal extent of the information in the collection.' }),
        vertical: Schema.Struct({
          interval: Schema.Array(
            Schema.Array(Schema.NullOr(Schema.String))
              .check(Schema.isMinLength(1))
              .annotate({
                description:
                  'minimum and maximum heights of the vertical interval. The values are in the\nvertical coordinate reference system specified in `vrs`. By default\nthis is the vertical coordinate reference system of the source information.',
                jsonSchemaExamples: [[['2', '100']]],
              }),
          )
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                'If multiple intervals are provided, the union of the intervals describes the vertical extent.',
            }),
          values: Schema.optionalKey(
            Schema.Array(
              Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: [['R20/1000/-50']] }),
            )
              .check(Schema.isMinLength(1))
              .annotate({
                description:
                  'Vertical level intervals that data in the collection is available at \nthese can be defined as follows:\nmin level / max level (e.g. "2/100") or \nas number of repetitions / start level / interval (e.g."R5/100/50") \nor a list of vertical levels (e.g. "2",10,"80","100"}\nThe value `null` is supported and indicates an open vertical interval.',
              }),
          ),
          vrs: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed(
                'VERTCS["WGS_1984",DATUM["D_WGS_1984",SPHEROID["WGS_1984",6378137.0,298.257223563]],PARAMETER["Vertical_Shift",0.0],PARAMETER["Direction",1.0],UNIT["Meter",1.0]],AXIS["Up",UP]',
              ),
            ),
          ).annotate({
            description:
              'Coordinate reference system of the coordinates in the vertical extent\n(property `interval`). ',
            jsonSchemaExamples: [
              'VERTCS["WGS_1984",DATUM["D_WGS_1984",SPHEROID["WGS_1984",6378137.0,298.257223563]],PARAMETER["Vertical_Shift",0.0],PARAMETER["Direction",1.0],UNIT["Meter",1.0]],AXIS["Up",UP]',
            ],
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of the vertical coordinate reference system',
            }),
          ),
        }).annotate({ description: 'The vertical extent of the information in the collection.' }),
        custom: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              id: Schema.String.annotate({
                description: 'The name of the custom dimension.',
                jsonSchemaExamples: ['members'],
              }),
              interval: Schema.Array(
                Schema.Array(Schema.NullOr(Schema.String))
                  .check(Schema.isMinLength(1))
                  .annotate({
                    description: 'minimum and maximum vakues of the custom interval.',
                    jsonSchemaExamples: [[['0', '50']]],
                  }),
              )
                .check(Schema.isMinLength(1))
                .annotate({
                  description:
                    'If multiple intervals are provided, the union of the intervals describes the custom extent.',
                }),
              values: Schema.optionalKey(
                Schema.Array(
                  Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: [['R20/0/5']] }),
                )
                  .check(Schema.isMinLength(1))
                  .annotate({
                    description:
                      'values that  data in the collection is available at \nthese can be defined as follows:\nmin level / max level (e.g. "2/100") or \nas number of repetitions / start level / interval (e.g."R5/100/50") \nor a list of custom dimension values (e.g. "25",50,"75"}\nThe value `null` is supported and indicates an open custom interval.',
                  }),
              ),
              reference: Schema.String.annotate({
                description: 'URI to a definition or description of the custom dimension',
                jsonSchemaExamples: ['https://en.wikipedia.org/wiki/Percentile'],
              }),
            }).annotate({ description: 'custom dimension defintion' }),
          ).annotate({ description: 'The custom extents available in the collection.' }),
        ),
      }).annotate({
        description:
          'The extent of the information in the collection. In the Core only spatial and temporal\nextents are specified. Extensions may add additional members to represent other\nextents, for example, thermal or pressure ranges.',
      }),
      data_queries: Schema.Struct({
        position: Schema.optionalKey(
          Schema.Struct({
            link: Schema.optionalKey(
              Schema.suspend(
                () => Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
              ),
            ),
          }),
        ),
        radius: Schema.optionalKey(
          Schema.Struct({
            link: Schema.optionalKey(
              Schema.suspend(
                () => Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
              ),
            ),
          }),
        ),
        area: Schema.optionalKey(
          Schema.Struct({
            link: Schema.optionalKey(
              Schema.suspend(
                () => Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
              ),
            ),
          }),
        ),
        cube: Schema.optionalKey(
          Schema.Struct({
            link: Schema.optionalKey(
              Schema.suspend(
                () => Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
              ),
            ),
          }),
        ),
        trajectory: Schema.optionalKey(
          Schema.Struct({
            link: Schema.optionalKey(
              Schema.suspend(
                () => Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
              ),
            ),
          }),
        ),
        corridor: Schema.optionalKey(
          Schema.Struct({
            link: Schema.optionalKey(
              Schema.suspend(
                () => Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
              ),
            ),
          }),
        ),
        locations: Schema.optionalKey(
          Schema.Struct({
            link: Schema.optionalKey(
              Schema.suspend(
                () => Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
              ),
            ),
          }),
        ),
        items: Schema.optionalKey(
          Schema.Struct({
            link: Schema.optionalKey(
              Schema.suspend(
                () => Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
              ),
            ),
          }),
        ),
        instances: Schema.optionalKey(
          Schema.Struct({
            link: Schema.optionalKey(
              Schema.suspend(
                () => Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
              ),
            ),
          }),
        ),
      }).annotate({ description: 'Detailed information relevant to individual query types' }),
      crs: Schema.Array(Schema.String).annotate({
        description: 'list of the coordinate reference systems the collection results can support',
      }),
      output_formats: Schema.Array(Schema.String).annotate({
        description: 'list of formats the results can be presented in',
        jsonSchemaExamples: ['CoverageJSON'],
      }),
      parameter_names: Schema.Record(Schema.String, Schema.Unknown).annotate({
        description: 'list of the data parameters available in the collection',
      }),
    }),
  ),
})

export const getCollectionsCollectionIdPositionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ coords: Schema.String })),
})

export const postCollectionsCollectionIdPositionHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      coords: Schema.String.annotate({ description: 'Well Known Text Point definition' }),
      z: Schema.optionalKey(Schema.String),
      datetime: Schema.optionalKey(Schema.String),
      'parameter-name': Schema.optionalKey(Schema.Array(Schema.String)),
      crs: Schema.optionalKey(Schema.String),
      f: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(Schema.Number),
    }),
  ),
})

export const getCollectionsCollectionIdRadiusHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      coords: Schema.String,
      within: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      'within-units': Schema.String,
    }),
  ),
})

export const postCollectionsCollectionIdRadiusHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      coords: Schema.String.annotate({ description: 'Well Known Text Point definition' }),
      within: Schema.Number,
      'within-units': Schema.String,
      z: Schema.optionalKey(Schema.String),
      datetime: Schema.optionalKey(Schema.String),
      'parameter-name': Schema.optionalKey(Schema.Array(Schema.String)),
      crs: Schema.optionalKey(Schema.String),
      f: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(Schema.Number),
    }),
  ),
})

export const getCollectionsCollectionIdAreaHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      coords: Schema.String,
      z: Schema.optionalKey(Schema.String),
      'parameter-name': Schema.optionalKey(Schema.String),
      crs: Schema.optionalKey(Schema.String),
      'resolution-x': Schema.optionalKey(Schema.String),
      'resolution-y': Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        type: Schema.Literals(['Coverage', 'CoverageCollection', 'Domain']).annotate({
          description: 'Coverage domain type',
        }),
        domainType: Schema.optionalKey(Schema.String),
        coverages: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              type: Schema.Literal('Coverage').annotate({ description: 'Coverage domain type' }),
              domain: Schema.Struct({
                type: Schema.Literal('Domain'),
                domainType: Schema.optionalKey(Schema.String),
                axes: Schema.Union([
                  Schema.Struct({
                    x: Schema.Union([
                      (() => {
                        const M0 = Schema.suspend(
                          () =>
                            Paths1collections1CollectionId1areaGetResponses200ContentApplication1vndCovJsonSchemaPropertiesCoveragesItemsPropertiesDomainPropertiesAxesOneOf0PropertiesTAllOf0,
                        )
                        const M1 = Schema.StructWithRest(
                          Schema.Struct({
                            values: Schema.optionalKey(Schema.Unknown),
                            bounds: Schema.optionalKey(Schema.Unknown),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) => ['values', 'bounds'].includes(key)),
                          ),
                        )
                        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                          Schema.is(M0)(input) && Schema.is(M1)(input)
                        return Schema.Unknown.pipe(
                          Schema.decodeTo(Schema.declare(isAll), {
                            decode: SchemaGetter.transformEffect((input) =>
                              Effect.all([
                                Schema.decodeUnknownEffect(M0)(input),
                                Schema.decodeUnknownEffect(M1)(input),
                              ]).pipe(
                                Effect.mapError((error) => error.issue),
                                Effect.flatMap((values) => {
                                  const merged = values.every(
                                    (value) =>
                                      typeof value === 'object' &&
                                      value !== null &&
                                      !Array.isArray(value),
                                  )
                                    ? Object.assign({}, ...values)
                                    : values[0]
                                  return isAll(merged)
                                    ? Effect.succeed(merged)
                                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                                }),
                              ),
                            ),
                            encode: SchemaGetter.passthrough({ strict: false }),
                          }),
                        )
                      })().annotate({
                        description:
                          'Axis defined by list of numeric axis values and optional bounds',
                      }),
                      Schema.StructWithRest(
                        Schema.Struct({
                          start: Schema.Number,
                          stop: Schema.Number,
                          num: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      )
                        .check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              ['start', 'stop', 'num'].includes(key),
                            ),
                          ),
                        )
                        .annotate({ description: 'A regularly-spaced numeric axis' }),
                    ]).annotate({ description: 'Simple axis with numeric values' }),
                    y: Schema.suspend(
                      () =>
                        Paths1collections1CollectionId1areaGetResponses200ContentApplication1vndCovJsonSchemaPropertiesCoveragesItemsPropertiesDomainPropertiesAxesOneOf0PropertiesX,
                    ),
                    z: Schema.optionalKey(
                      Schema.suspend(
                        () =>
                          Paths1collections1CollectionId1areaGetResponses200ContentApplication1vndCovJsonSchemaPropertiesCoveragesItemsPropertiesDomainPropertiesAxesOneOf0PropertiesX,
                      ),
                    ),
                    t: Schema.optionalKey(
                      Schema.Struct({
                        dataType: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter(
                              (input) => !['primitive'].some((item) => item === input),
                            ),
                          ),
                        ),
                        values: Schema.Array(Schema.Unknown).check(
                          Schema.isMinLength(1),
                          Schema.isUnique(),
                        ),
                        coordinates: Schema.optionalKey(
                          Schema.Array(Schema.String).check(Schema.isMinLength(2)),
                        ),
                        bounds: Schema.optionalKey(
                          Schema.Array(Schema.Unknown)
                            .check(Schema.isMinLength(2))
                            .annotate({
                              description:
                                'Optional axis bounds. Shall be twice as long (and same data type) as "values"',
                            }),
                        ),
                      })
                        .annotate({ description: 'Base schema for values-based axis schemas' })
                        .check(
                          Schema.makeFilter((input) =>
                            Schema.is(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  values: Schema.optionalKey(Schema.Unknown),
                                  bounds: Schema.optionalKey(Schema.Unknown),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              ).check(
                                Schema.makeFilter((input) =>
                                  Object.keys(input).every((key) =>
                                    ['values', 'bounds'].includes(key),
                                  ),
                                ),
                              ),
                            )(input),
                          ),
                        )
                        .annotate({
                          description: 'Simple axis with string values (e.g. time strings)',
                        }),
                    ),
                  }).annotate({
                    description: 'Grid domain: x and y are required, z and t optional',
                  }),
                  Schema.Struct({
                    axes: Schema.optionalKey(
                      Schema.Struct({
                        composite: (() => {
                          const M0 = Schema.suspend(
                            () =>
                              Paths1collections1CollectionId1areaGetResponses200ContentApplication1vndCovJsonSchemaPropertiesCoveragesItemsPropertiesDomainPropertiesAxesOneOf0PropertiesTAllOf0,
                          )
                          const M1 = Schema.StructWithRest(
                            Schema.Struct({
                              dataType: Schema.Literal('tuple'),
                              values: Schema.Unknown,
                              coordinates: Schema.Unknown,
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['dataType', 'values', 'coordinates'].includes(key),
                              ),
                            ),
                          )
                          const isAll = (
                            input: unknown,
                          ): input is typeof M0.Type & typeof M1.Type =>
                            Schema.is(M0)(input) && Schema.is(M1)(input)
                          return Schema.Unknown.pipe(
                            Schema.decodeTo(Schema.declare(isAll), {
                              decode: SchemaGetter.transformEffect((input) =>
                                Effect.all([
                                  Schema.decodeUnknownEffect(M0)(input),
                                  Schema.decodeUnknownEffect(M1)(input),
                                ]).pipe(
                                  Effect.mapError((error) => error.issue),
                                  Effect.flatMap((values) => {
                                    const merged = values.every(
                                      (value) =>
                                        typeof value === 'object' &&
                                        value !== null &&
                                        !Array.isArray(value),
                                    )
                                      ? Object.assign({}, ...values)
                                      : values[0]
                                    return isAll(merged)
                                      ? Effect.succeed(merged)
                                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                                  }),
                                ),
                              ),
                              encode: SchemaGetter.passthrough({ strict: false }),
                            }),
                          )
                        })().annotate({ description: 'Tuple-based axis' }),
                        z: Schema.optionalKey(
                          Schema.suspend(
                            () =>
                              Paths1collections1CollectionId1areaGetResponses200ContentApplication1vndCovJsonSchemaPropertiesCoveragesItemsPropertiesDomainPropertiesAxesOneOf0PropertiesX,
                          ),
                        ),
                      }),
                    ),
                  }).annotate({
                    description: 'Trajectory domain: mandatory composite axis and optional z axis',
                  }),
                ]),
                referencing: Schema.optionalKey(
                  Schema.Array(
                    Schema.suspend(
                      () =>
                        Paths1collections1CollectionId1areaGetResponses200ContentApplication1vndCovJsonSchemaPropertiesReferencingItems,
                    ),
                  ),
                ),
              }).annotate({
                description:
                  'A Domain, which defines a set of positions and their extent in one or more referencing systems',
              }),
              ranges: Schema.Record(
                Schema.String,
                Schema.suspend(
                  () =>
                    Paths1collections1CollectionId1areaGetResponses200ContentApplication1vndCovJsonSchemaPropertiesRangesAdditionalProperties,
                ),
              ),
            }),
          ),
        ),
        parameters: Schema.optionalKey(
          Schema.Record(
            Schema.String,
            Schema.suspend(
              () =>
                Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItems,
            ),
          ),
        ),
        ranges: Schema.optionalKey(
          Schema.Record(
            Schema.String,
            Schema.Union([
              Schema.Struct({ values: Schema.optionalKey(Schema.Unknown) }),
              Schema.Struct({ values: Schema.optionalKey(Schema.Unknown) }),
              Schema.Struct({ values: Schema.optionalKey(Schema.Unknown) }),
              Schema.Struct({ shape: Schema.Unknown, axisNames: Schema.Unknown }),
            ]).annotate({
              description:
                'Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order',
            }),
          ),
        ),
        referencing: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              coordinates: Schema.Array(Schema.String).check(Schema.isMinLength(1)),
              system: Schema.Union([
                Schema.Struct({
                  calendar: Schema.String,
                  timeScale: Schema.optionalKey(Schema.String),
                }).annotate({ description: 'Temporal reference system' }),
                Schema.Struct({
                  id: Schema.optionalKey(Schema.String),
                  label: Schema.optionalKey(
                    Schema.suspend(
                      () =>
                        Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                    ),
                  ),
                  description: Schema.optionalKey(
                    Schema.suspend(
                      () =>
                        Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                    ),
                  ),
                  targetConcept: Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    label: Schema.suspend(
                      () =>
                        Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                    ),
                    description: Schema.optionalKey(
                      Schema.suspend(
                        () =>
                          Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                      ),
                    ),
                  }),
                  identifiers: Schema.optionalKey(
                    Schema.Record(
                      Schema.String,
                      Schema.Struct({
                        id: Schema.optionalKey(Schema.String),
                        label: Schema.suspend(
                          () =>
                            Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                        ),
                        description: Schema.optionalKey(
                          Schema.suspend(
                            () =>
                              Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                          ),
                        ),
                      }),
                    ),
                  ),
                }).annotate({ description: 'An identifier-based reference system' }),
              ]),
            }).annotate({
              description:
                'Reference System Connection object: connects coordinates to reference systems',
            }),
          ).check(Schema.isMinLength(1)),
        ),
      }).annotate({
        description:
          'A geospatial coverage interchange format based on JavaScript Object Notation (JSON)',
      }),
      Schema.Struct({
        type: Schema.Literal('FeatureCollection'),
        features: Schema.Array(
          Schema.Struct({
            type: Schema.Literal('Feature'),
            geometry: Schema.Union([
              Schema.Struct({
                type: Schema.Literal('Point'),
                coordinates: Schema.Array(Schema.Number).check(Schema.isMinLength(2)),
              }),
              Schema.Struct({
                type: Schema.Literal('MultiPoint'),
                coordinates: Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2))),
              }),
              Schema.Struct({
                type: Schema.Literals(['LineString', 'LineStringM', 'LineStringZ', 'LineStringZM']),
                coordinates: Schema.Array(
                  Schema.Array(
                    Schema.Array(Schema.Number).check(Schema.isMinLength(2), Schema.isMaxLength(4)),
                  ).check(Schema.isMinLength(2)),
                ),
              }),
              Schema.Struct({
                type: Schema.Literal('MultiLineString'),
                coordinates: Schema.Array(
                  Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2))).check(
                    Schema.isMinLength(2),
                  ),
                ),
              }),
              Schema.Struct({
                type: Schema.Literal('Polygon'),
                coordinates: Schema.Array(
                  Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2))).check(
                    Schema.isMinLength(4),
                  ),
                ),
              }),
              Schema.Struct({
                type: Schema.Literal('MultiPolygon'),
                coordinates: Schema.Array(
                  Schema.Array(
                    Schema.Array(Schema.Array(Schema.Number).check(Schema.isMinLength(2))).check(
                      Schema.isMinLength(4),
                    ),
                  ),
                ),
              }),
              Schema.Struct({
                type: Schema.Literal('GeometryCollection'),
                geometries: Schema.Array(
                  Schema.Union([
                    Schema.suspend(
                      () =>
                        Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesFeaturesItemsPropertiesGeometryOneOf0,
                    ),
                    Schema.suspend(
                      () =>
                        Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesFeaturesItemsPropertiesGeometryOneOf1,
                    ),
                    Schema.suspend(
                      () =>
                        Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesFeaturesItemsPropertiesGeometryOneOf2,
                    ),
                    Schema.suspend(
                      () =>
                        Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesFeaturesItemsPropertiesGeometryOneOf3,
                    ),
                    Schema.suspend(
                      () =>
                        Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesFeaturesItemsPropertiesGeometryOneOf4,
                    ),
                    Schema.suspend(
                      () =>
                        Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesFeaturesItemsPropertiesGeometryOneOf5,
                    ),
                  ]),
                ),
              }),
            ]),
            properties: Schema.Struct({
              datetime: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate(
                {
                  description:
                    'Either a date-time or a period string that adheres to RFC 3339. Indicates the time instant or period for which data are available from the EDR feature.',
                  jsonSchemaExamples: ['2018-02-12T00:00:00Z/2018-03-18T12:31:12Z'],
                },
              ),
              'parameter-name': Schema.Array(
                Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
                  description:
                    'Each entry should contain one parameter ID that can be used to query against the feature.',
                  jsonSchemaExamples: ['velocity'],
                }),
              ).annotate({
                description:
                  'Unique IDs of available parameters, this is the value used for querying the data and corresponds to an ID in the parameter metadata of the collection.',
              }),
              label: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
                description: 'A label such as a site name or other text to use on a link.',
                jsonSchemaExamples: ['Site A'],
              }),
              edrqueryendpoint: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('')),
              ).annotate({
                description:
                  'A URI identifying the query end point. May identify a specific location.',
                jsonSchemaExamples: [
                  'https://example.org/api/collections/collection/locations/location_123d}',
                ],
              }),
            }).annotate({
              description:
                'Properties to describe existing EDR features -- may be real-world or virtual sampling features.',
              jsonSchemaExamples: [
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
            id: Schema.optionalKey(
              Schema.Union([Schema.String, Schema.Number.check(Schema.isInt())]),
            ),
            links: Schema.optionalKey(
              Schema.Array(
                Schema.suspend(
                  () => Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
                ),
              ),
            ),
          }),
        ),
        parameters: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              id: Schema.optionalKey(Schema.String),
              type: Schema.Literal('Parameter').annotate({
                description: 'Type of the parameter object, SHALL be "Parameter"',
              }),
              description: Schema.optionalKey(
                Schema.Record(Schema.String, Schema.String).annotate({
                  description: 'Object representing an internationalised string.',
                }),
              ),
              observedProperty: Schema.Struct({
                id: Schema.optionalKey(Schema.String),
                label: Schema.suspend(
                  () =>
                    Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                ),
                description: Schema.optionalKey(
                  Schema.suspend(
                    () =>
                      Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                  ),
                ),
                categories: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.String,
                      label: Schema.suspend(
                        () =>
                          Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                      ),
                      description: Schema.optionalKey(
                        Schema.suspend(
                          () =>
                            Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchemaPropertiesParametersItemsPropertiesDescription,
                        ),
                      ),
                    }),
                  ).check(Schema.isMinLength(1)),
                ),
              }).annotate({ description: 'A definition of the quantity being measured.' }),
              unit: Schema.optionalKey(
                Schema.Union([Schema.Unknown, Schema.Unknown]).annotate({
                  description: 'The units of measure',
                }),
              ),
              categoryEncoding: Schema.optionalKey(
                Schema.Record(
                  Schema.String,
                  Schema.Union([
                    Schema.Number.check(Schema.isInt()),
                    Schema.Array(Schema.Number.check(Schema.isInt())),
                  ]),
                ).annotate({
                  description: 'Maps IDs of categories in the observedProperty to range values',
                }),
              ),
            }).annotate({ description: 'Represents metadata about the values of the coverage' }),
          ).annotate({ description: 'list of the data parameters available in the collection' }),
        ),
        links: Schema.optionalKey(
          Schema.Array(
            Schema.suspend(
              () => Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
            ),
          ),
        ),
        timeStamp: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'This property indicates the time and date when the response was generated.',
            jsonSchemaExamples: ['2017-08-17T08:05:32Z'],
          }),
        ),
        numberMatched: Schema.optionalKey(
          Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
            description:
              'The number of features of the feature type that match the selection\nparameters like `bbox`.',
            jsonSchemaExamples: [127],
          }),
        ),
        numberReturned: Schema.optionalKey(
          Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
            description:
              'The number of features in the feature collection.\n\nA server may omit this information in a response, if the information\nabout the number of features is not known or difficult to compute.\n\nIf the value is provided, the value SHALL be identical to the number\nof items in the "features" array.',
            jsonSchemaExamples: [10],
          }),
        ),
      }),
    ]),
  ),
})

export const postCollectionsCollectionIdAreaHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      coords: Schema.String.annotate({ description: 'Well Known Text Polygon definition' }),
      z: Schema.optionalKey(Schema.String),
      datetime: Schema.optionalKey(Schema.String),
      'parameter-name': Schema.optionalKey(Schema.Array(Schema.String)),
      crs: Schema.optionalKey(Schema.String),
      'resolution-x': Schema.optionalKey(Schema.String),
      'resolution-y': Schema.optionalKey(Schema.String),
      f: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(Schema.Number),
    }),
  ),
})

export const getCollectionsCollectionIdCubeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      bbox: Schema.Union([
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              ).pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              ),
            ).check(Schema.isBetweenLength(4, 4)),
          ),
        ),
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              ).pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              ),
            ).check(Schema.isBetweenLength(6, 6)),
          ),
        ),
      ]),
      z: Schema.optionalKey(Schema.String),
      'resolution-z': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postCollectionsCollectionIdCubeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      bbox: Schema.String,
      z: Schema.optionalKey(Schema.String),
      datetime: Schema.optionalKey(Schema.String),
      'parameter-name': Schema.optionalKey(Schema.Array(Schema.String)),
      crs: Schema.optionalKey(Schema.String),
      f: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCollectionsCollectionIdTrajectoryHandler = defineHandler({})

export const postCollectionsCollectionIdTrajectoryHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      coords: Schema.String.annotate({ description: 'Well Known Text LineString definition' }),
      z: Schema.optionalKey(Schema.String),
      datetime: Schema.optionalKey(Schema.String),
      'parameter-name': Schema.optionalKey(Schema.Array(Schema.String)),
      crs: Schema.optionalKey(Schema.String),
      f: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCollectionsCollectionIdCorridorHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      coords: Schema.String,
      'corridor-width': Schema.String,
      'width-units': Schema.String,
      'corridor-height': Schema.String,
      'height-units': Schema.String,
    }),
  ),
})

export const postCollectionsCollectionIdCorridorHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      coords: Schema.String.annotate({ description: 'Well Known Text LineString definition' }),
      z: Schema.optionalKey(Schema.String),
      datetime: Schema.optionalKey(Schema.String),
      'parameter-name': Schema.optionalKey(Schema.Array(Schema.String)),
      'corridor-width': Schema.String,
      'width-units': Schema.String,
      'corridor-height': Schema.String,
      'height-units': Schema.String,
      'resolution-x': Schema.optionalKey(Schema.String),
      'resolution-y': Schema.optionalKey(Schema.String),
      crs: Schema.optionalKey(Schema.String),
      f: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCollectionsCollectionIdItemsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchema,
      Schema.String,
    ]),
  ),
})

export const postCollectionsCollectionIdItemsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ bbox: Schema.String, datetime: Schema.optionalKey(Schema.String) }),
  ),
})

export const getCollectionsCollectionIdItemsItemIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ itemId: Schema.String })),
})

export const postCollectionsCollectionIdItemsItemIdHandler = defineHandler({})

export const getCollectionsCollectionIdInstancesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      links: Schema.Array(
        Schema.suspend(
          () => Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
        ),
      ).annotate({
        jsonSchemaExamples: [
          {
            href: 'https://example.org/edr/collections/the_collection_id/instances',
            hreflang: 'en',
            rel: 'self',
            type: 'application/json',
          },
        ],
      }),
      instances: Schema.Array(
        Paths1collections1CollectionIdGetResponses200ContentApplication1jsonSchema,
      ),
    }),
  ),
})

export const getCollectionsCollectionIdInstancesInstanceIdPositionHandler = defineHandler({})

export const postCollectionsCollectionIdInstancesInstanceIdPositionHandler = defineHandler({})

export const getCollectionsCollectionIdInstancesInstanceIdRadiusHandler = defineHandler({})

export const postCollectionsCollectionIdInstancesInstanceIdRadiusHandler = defineHandler({})

export const getCollectionsCollectionIdInstancesInstanceIdAreaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ instanceId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      bbox: Schema.optionalKey(Schema.String),
      datetime: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(Schema.Number),
    }),
  ),
})

export const getCollectionsCollectionIdLocationsLocationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ locationId: Schema.String })),
})

export const postCollectionsCollectionIdLocationsLocationIdHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      datetime: Schema.optionalKey(Schema.String),
      'parameter-name': Schema.optionalKey(Schema.Array(Schema.String)),
      crs: Schema.optionalKey(Schema.String),
      f: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(Schema.Number),
    }),
  ),
})

export const getCollectionsCollectionIdInstancesInstanceIdLocationsHandler = defineHandler({})

export const postCollectionsCollectionIdInstancesInstanceIdLocationsHandler = defineHandler({})

export const getCollectionsCollectionIdInstancesInstanceIdLocationsLocationIdHandler =
  defineHandler({})

export const postCollectionsCollectionIdInstancesInstanceIdLocationsLocationIdHandler =
  defineHandler({})
