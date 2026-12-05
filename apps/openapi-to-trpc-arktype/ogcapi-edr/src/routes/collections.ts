import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const collectionsRouter = t.router({
  getCollections: t.procedure
    .input(
      type({
        'bbox?': type(type('number[]').and(type('unknown[] == 4'))).or(
          type('number[]').and(type('unknown[] == 6')),
        ),
        'datetime?': 'string',
      }),
    )
    .output(
      type({
        links: type(Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems).array(),
        collections: type(
          Paths1collections1CollectionIdGetResponses200ContentApplication1jsonSchema,
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionId: t.procedure
    .input(type({ collectionId: 'string' }))
    .output(
      type({
        links: type(Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems).array(),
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
            'name?': type('string').describe('Name of the vertical coordinate reference system'),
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
            'name?': type('string').describe('Name of the temporal coordinate reference system'),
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
            'name?': type('string').describe('Name of the vertical coordinate reference system'),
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
            'link?': Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
          }),
          'radius?': type({
            'link?': Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
          }),
          'area?': type({
            'link?': Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
          }),
          'cube?': type({
            'link?': Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
          }),
          'trajectory?': type({
            'link?': Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
          }),
          'corridor?': type({
            'link?': Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
          }),
          'locations?': type({
            'link?': Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
          }),
          'items?': type({
            'link?': Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
          }),
          'instances?': type({
            'link?': Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems,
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionIdPosition: t.procedure.input(type({ coords: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCollectionsCollectionIdPosition: t.procedure
    .input(
      type({
        coords: type('string').describe('Well Known Text Point definition'),
        'z?': 'string',
        'datetime?': 'string',
        'parameter-name?': 'string[]',
        'crs?': 'string',
        'f?': 'string',
        'limit?': 'number',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionIdRadius: t.procedure
    .input(type({ coords: 'string', within: 'number', 'within-units': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionIdRadius: t.procedure
    .input(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionIdArea: t.procedure
    .input(
      type({
        coords: 'string',
        'z?': 'string',
        'parameter-name?': 'string',
        'crs?': 'string',
        'resolution-x?': 'string',
        'resolution-y?': 'string',
        'limit?': 'number',
      }),
    )
    .output(
      type({
        type: type("'Coverage' | 'CoverageCollection' | 'Domain'").describe('Coverage domain type'),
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
                      .and(type({ 'values?': 'unknown', 'bounds?': 'unknown', '+': 'reject' }))
                      .describe('Axis defined by list of numeric axis values and optional bounds'),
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
                        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                      'coordinates?': type('string[]').and(type('unknown[] >= 2')),
                      'bounds?': type('unknown[]')
                        .and(type('unknown[] >= 2'))
                        .describe(
                          'Optional axis bounds. Shall be twice as long (and same data type) as "values"',
                        ),
                    }).describe('Base schema for values-based axis schemas'),
                  )
                    .and(type({ 'values?': 'unknown', 'bounds?': 'unknown', '+': 'reject' }))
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
                }).describe('Trajectory domain: mandatory composite axis and optional z axis'),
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
            type(type(type({ 'values?': 'unknown' })).or(type({ 'values?': 'unknown' }))).or(
              type({ 'values?': 'unknown' }),
            ),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionIdArea: t.procedure
    .input(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionIdCube: t.procedure
    .input(
      type({
        bbox: type(type('number[]').and(type('unknown[] == 4'))).or(
          type('number[]').and(type('unknown[] == 6')),
        ),
        'z?': 'string',
        'resolution-z?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionIdCube: t.procedure
    .input(
      type({
        bbox: 'string',
        'z?': 'string',
        'datetime?': 'string',
        'parameter-name?': 'string[]',
        'crs?': 'string',
        'f?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionIdTrajectory: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCollectionsCollectionIdTrajectory: t.procedure
    .input(
      type({
        coords: type('string').describe('Well Known Text LineString definition'),
        'z?': 'string',
        'datetime?': 'string',
        'parameter-name?': 'string[]',
        'crs?': 'string',
        'f?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionIdCorridor: t.procedure
    .input(
      type({
        coords: 'string',
        'corridor-width': 'string',
        'width-units': 'string',
        'corridor-height': 'string',
        'height-units': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionIdCorridor: t.procedure
    .input(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionIdItems: t.procedure
    .output(Paths1collections1CollectionId1areaGetResponses200ContentApplication1geoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionIdItems: t.procedure
    .input(type({ bbox: 'string', 'datetime?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionIdItemsItemId: t.procedure.input(type({ itemId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCollectionsCollectionIdItemsItemId: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCollectionsCollectionIdInstances: t.procedure
    .output(
      type({
        links: type(Paths1GetResponses200ContentApplication1jsonSchemaPropertiesLinksItems).array(),
        instances: type(
          Paths1collections1CollectionIdGetResponses200ContentApplication1jsonSchema,
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionIdInstancesInstanceIdPosition: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCollectionsCollectionIdInstancesInstanceIdPosition: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCollectionsCollectionIdInstancesInstanceIdRadius: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCollectionsCollectionIdInstancesInstanceIdRadius: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCollectionsCollectionIdInstancesInstanceIdArea: t.procedure
    .input(type({ instanceId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionIdInstancesInstanceIdArea: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCollectionsCollectionIdInstancesInstanceIdCube: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCollectionsCollectionIdInstancesInstanceIdCube: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCollectionsCollectionIdInstancesInstanceIdTrajectory: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCollectionsCollectionIdInstancesInstanceIdTrajectory: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCollectionsCollectionIdInstancesInstanceIdCorridor: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCollectionsCollectionIdInstancesInstanceIdCorridor: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCollectionsCollectionIdLocations: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCollectionsCollectionIdLocations: t.procedure
    .input(type({ 'bbox?': 'string', 'datetime?': 'string', 'limit?': 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionIdLocationsLocationId: t.procedure
    .input(type({ locationId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionIdLocationsLocationId: t.procedure
    .input(
      type({
        'datetime?': 'string',
        'parameter-name?': 'string[]',
        'crs?': 'string',
        'f?': 'string',
        'limit?': 'number',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionIdInstancesInstanceIdLocations: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCollectionsCollectionIdInstancesInstanceIdLocations: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCollectionsCollectionIdInstancesInstanceIdLocationsLocationId: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCollectionsCollectionIdInstancesInstanceIdLocationsLocationId: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
