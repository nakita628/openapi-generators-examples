import { t, type UnwrapSchema } from 'elysia'

export const CollectionsModel = {
  listCollectionsQuery: t.Object({
    bbox: t.Optional(
      t.Union([
        t.Array(t.Number(), { minItems: 4, maxItems: 4 }),
        t.Array(t.Number(), { minItems: 6, maxItems: 6 }),
      ]),
    ),
    datetime: t.Optional(t.String()),
  }),
  listCollectionsResponse200: t.Object({
    links: t.Array(t.Unknown(), {
      example: {
        href: 'https://example.org/edr/collections',
        hreflang: 'en',
        rel: 'self',
        type: 'application/yaml',
      },
    }),
    collections: t.Array(t.Unknown()),
  }),
  listCollectionsResponsedefault: t.Object({
    code: t.String(),
    description: t.Optional(t.String()),
  }),
  getQueriesParams: t.Object({ collectionId: t.String() }),
  getQueriesResponse200: t.Object({
    links: t.Array(t.Unknown(), {
      example: {
        href: 'https://example.org/service/description.html',
        hreflang: 'en',
        rel: 'service-doc',
        type: 'text/html',
        title: '',
      },
    }),
    id: t.String({ example: 'Metar data', description: 'id of the collection' }),
    title: t.Optional(
      t.String({ example: 'Metar observations', description: 'title of the collection' }),
    ),
    description: t.Optional(
      t.String({
        example: 'Last 24 hours Metar observations',
        description: 'description of the collection',
      }),
    ),
    keywords: t.Optional(
      t.Array(t.String(), {
        description: 'List of keywords which help to describe the collection',
      }),
    ),
    extent: t.Object(
      {
        spatial: t.Optional(
          t.Object(
            {
              bbox: t.Array(
                t.Union(
                  [
                    t.Array(t.Number(), { minItems: 4, maxItems: 4 }),
                    t.Array(t.Number(), { minItems: 6, maxItems: 6 }),
                  ],
                  {
                    description:
                      'Each bounding box is provided as four or six numbers, depending on\nwhether the coordinate reference system includes a vertical axis\n(height or depth):\n\n* Lower left corner, coordinate axis 1\n* Lower left corner, coordinate axis 2\n* Minimum value, coordinate axis 3 (optional)\n* Upper right corner, coordinate axis 1\n* Upper right corner, coordinate axis 2\n* Maximum value, coordinate axis 3 (optional)\n\nThe coordinate reference system of the values is WGS 84 longitude/latitude\n(https://www.opengis.net/def/crs/OGC/1.3/CRS84) unless a different coordinate\nreference system is specified in `crs`.\n\nFor WGS 84 longitude/latitude the values are in most cases the sequence of\nminimum longitude, minimum latitude, maximum longitude and maximum latitude.\nHowever, in cases where the box spans the antimeridian the first value\n(west-most box edge) is larger than the third value (east-most box edge).\n\nIf the vertical axis is included, the third and the sixth number are\nthe bottom and the top of the 3-dimensional bounding box.\n\nIf a feature has multiple spatial geometry properties, it is the decision of the\nserver whether only a single spatial geometry property is used to determine\nthe extent or all relevant geometries.',
                  },
                ),
                {
                  minItems: 1,
                  example: [[-180, -90, 180, 90]],
                  description:
                    'One or more bounding boxes that describe the spatial extent of the dataset.\nIn the Core only a single bounding box is supported. Extensions may support\nadditional areas. If multiple areas are provided, the union of the bounding\nboxes describes the spatial extent.',
                },
              ),
              values: t.Optional(
                t.Object(
                  {
                    x: t.Array(t.String(), {
                      description:
                        'x coordinates as number of repetitions / minimum value / interval \n(e.g. "R720/0/0.5") or a list of the values \n(e.g. 0, 0.5, 1.0, 1.5 ... 715, 720)',
                    }),
                    y: t.Array(t.String(), {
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
              crs: t.String({
                description:
                  'Coordinate reference system of the coordinates in the spatial extent\n(property `bbox`). The default reference system is WGS 84 longitude/latitude.\nIn the Core this is the only supported coordinate reference system.\nExtensions may support additional coordinate reference systems ',
                default:
                  'GEOGCS["WGS 84",DATUM["WGS_1984",SPHEROID["WGS 84",6378137,298.257223563,AUTHORITY["EPSG","7030"]],AUTHORITY["EPSG","6326"]],PRIMEM["Greenwich",0,AUTHORITY["EPSG","8901"]],UNIT["degree",0.01745329251994328,AUTHORITY["EPSG","9122"]],AUTHORITY["EPSG","4326"]]',
              }),
              name: t.Optional(
                t.String({ description: 'Name of the vertical coordinate reference system' }),
              ),
            },
            { description: 'The spatial extent of the information in the collection.' },
          ),
        ),
        temporal: t.Optional(
          t.Object(
            {
              interval: t.Array(
                t.Array(t.Union([t.String(), t.Null()]), {
                  minItems: 2,
                  maxItems: 2,
                  description:
                    'Begin and end times of the time interval. The timestamps are in the\ntemporal coordinate reference system specified in `trs`. By default\nthis is the Gregorian calendar.',
                }),
                {
                  minItems: 1,
                  example: [['2020-11-12T12:15Z', '2020-11-12T12:15Z']],
                  description: 'RFC3339 compliant Date and Time',
                },
              ),
              values: t.Optional(
                t.Array(
                  t.Union([
                    t.String({
                      example: [
                        'R12/2022-01-14T09:00Z/PT1H',
                        'R4/2022-01-14T21:00Z/PT3H',
                        'R4/2022-01-15T09:00Z/PT6H',
                      ],
                    }),
                    t.Null(),
                  ]),
                  {
                    minItems: 1,
                    description:
                      'Provides information about the time intervals available in the collection \nas ISO8601 compliant dates, either as a time range specified \nas start time / end time  (e.g. 2017-11-14T09:00Z/2017-11-14T21:00Z)  or\nas number of repetitions / start time / interval (e.g. R4/2017-11-14T21:00Z/PT3H) \nor a list of time values (e.g.\n2017-11-14T09:00Z,2017-11-14T12:00Z,2017-11-14T15:00Z,2017-11-14T18:00Z,2017-11-14T21:00Z)',
                  },
                ),
              ),
              trs: t.String({
                example:
                  'TIMECRS["DateTime",TDATUM["Gregorian Calendar"],CS[TemporalDateTime,1],AXIS["Time (T)",future]]',
                description:
                  'Coordinate reference system of the coordinates in the temporal extent\n(property `interval`). The default reference system is the Gregorian calendar.\nIn the Core this is the only supported temporal coordinate reference system.\nExtensions may support additional temporal coordinate reference systems ',
                default: 'https://www.opengis.net/def/uom/ISO-8601/0/Gregorian',
              }),
              name: t.Optional(
                t.String({ description: 'Name of the temporal coordinate reference system' }),
              ),
            },
            { description: 'The temporal extent of the information in the collection.' },
          ),
        ),
        vertical: t.Optional(
          t.Object(
            {
              interval: t.Array(
                t.Array(t.Union([t.String(), t.Null()]), {
                  minItems: 1,
                  example: [['2', '100']],
                  description:
                    'minimum and maximum heights of the vertical interval. The values are in the\nvertical coordinate reference system specified in `vrs`. By default\nthis is the vertical coordinate reference system of the source information.',
                }),
                {
                  minItems: 1,
                  description:
                    'If multiple intervals are provided, the union of the intervals describes the vertical extent.',
                },
              ),
              values: t.Optional(
                t.Array(t.Union([t.String({ example: ['R20/1000/-50'] }), t.Null()]), {
                  minItems: 1,
                  description:
                    'Vertical level intervals that data in the collection is available at \nthese can be defined as follows:\nmin level / max level (e.g. "2/100") or \nas number of repetitions / start level / interval (e.g."R5/100/50") \nor a list of vertical levels (e.g. "2",10,"80","100"}\nThe value `null` is supported and indicates an open vertical interval.',
                }),
              ),
              vrs: t.String({
                example:
                  'VERTCS["WGS_1984",DATUM["D_WGS_1984",SPHEROID["WGS_1984",6378137.0,298.257223563]],PARAMETER["Vertical_Shift",0.0],PARAMETER["Direction",1.0],UNIT["Meter",1.0]],AXIS["Up",UP]',
                description:
                  'Coordinate reference system of the coordinates in the vertical extent\n(property `interval`). ',
                default:
                  'VERTCS["WGS_1984",DATUM["D_WGS_1984",SPHEROID["WGS_1984",6378137.0,298.257223563]],PARAMETER["Vertical_Shift",0.0],PARAMETER["Direction",1.0],UNIT["Meter",1.0]],AXIS["Up",UP]',
              }),
              name: t.Optional(
                t.String({ description: 'Name of the vertical coordinate reference system' }),
              ),
            },
            { description: 'The vertical extent of the information in the collection.' },
          ),
        ),
        custom: t.Optional(
          t.Array(
            t.Object(
              {
                id: t.String({
                  example: 'members',
                  description: 'The name of the custom dimension.',
                }),
                interval: t.Array(
                  t.Array(t.Union([t.String(), t.Null()]), {
                    minItems: 1,
                    example: [['0', '50']],
                    description: 'minimum and maximum vakues of the custom interval.',
                  }),
                  {
                    minItems: 1,
                    description:
                      'If multiple intervals are provided, the union of the intervals describes the custom extent.',
                  },
                ),
                values: t.Optional(
                  t.Array(t.Union([t.String({ example: ['R20/0/5'] }), t.Null()]), {
                    minItems: 1,
                    description:
                      'values that  data in the collection is available at \nthese can be defined as follows:\nmin level / max level (e.g. "2/100") or \nas number of repetitions / start level / interval (e.g."R5/100/50") \nor a list of custom dimension values (e.g. "25",50,"75"}\nThe value `null` is supported and indicates an open custom interval.',
                  }),
                ),
                reference: t.String({
                  example: 'https://en.wikipedia.org/wiki/Percentile',
                  description: 'URI to a definition or description of the custom dimension',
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
    data_queries: t.Object(
      {
        position: t.Optional(t.Object({ link: t.Optional(t.Unknown()) })),
        radius: t.Optional(t.Object({ link: t.Optional(t.Unknown()) })),
        area: t.Optional(t.Object({ link: t.Optional(t.Unknown()) })),
        cube: t.Optional(t.Object({ link: t.Optional(t.Unknown()) })),
        trajectory: t.Optional(t.Object({ link: t.Optional(t.Unknown()) })),
        corridor: t.Optional(t.Object({ link: t.Optional(t.Unknown()) })),
        locations: t.Optional(t.Object({ link: t.Optional(t.Unknown()) })),
        items: t.Optional(t.Object({ link: t.Optional(t.Unknown()) })),
        instances: t.Optional(t.Object({ link: t.Optional(t.Unknown()) })),
      },
      { description: 'Detailed information relevant to individual query types' },
    ),
    crs: t.Array(t.String(), {
      description: 'list of the coordinate reference systems the collection results can support',
    }),
    output_formats: t.Array(t.String(), {
      example: 'CoverageJSON',
      description: 'list of formats the results can be presented in',
    }),
    parameter_names: t.Record(
      t.String(),
      t.Array(
        t.Object(
          {
            type: t.Literal('Parameter', { description: 'type' }),
            description: t.Optional(t.String()),
            label: t.Optional(t.String()),
            dataType: t.Optional(
              t.UnionEnum(['integer', 'float', 'string'], {
                description: 'Data type of returned parameter',
                default: undefined,
              }),
            ),
            unit: t.Optional(
              t.Union([t.Unknown(), t.Unknown(), t.Unknown()], {
                example: {
                  label: 'Kelvin',
                  symbol: { value: 'K', type: 'https://www.opengis.net/def/uom/UCUM/' },
                },
                title: 'unit name',
                description: 'definition of data units',
              }),
            ),
            observedProperty: t.Object(
              {
                id: t.Optional(
                  t.String({
                    description:
                      'URI linking to an external registry which contains the definitive definition of\nthe observed property',
                  }),
                ),
                label: t.Union([t.String(), t.Object({})]),
                description: t.Optional(t.String()),
                categories: t.Optional(
                  t.Array(
                    t.Object({
                      id: t.String({
                        description:
                          'URI linking to an external registry which contains the definitive definition of\nthe observed property',
                      }),
                      label: t.Union([t.String(), t.Object({})]),
                      description: t.Optional(t.Union([t.String(), t.Object({ en: t.String() })])),
                    }),
                  ),
                ),
              },
              {
                example: {
                  id: 'https://vocab.nerc.ac.uk/standard_name/sea_ice_area_fraction/',
                  label: 'Sea Ice Concentration',
                },
                title: 'name of property',
                description: 'Description of the property',
              },
            ),
            categoryEncoding: t.Optional(
              t.Record(
                t.String(),
                t.Union([
                  t.Integer({ maximum: 9007199254740991 }),
                  t.Array(t.Integer({ maximum: 9007199254740991 })),
                ]),
              ),
            ),
            extent: t.Optional(t.Unknown()),
            id: t.Optional(
              t.String({
                description:
                  'Unique ID of the parameter, this is the value used for querying the data',
              }),
            ),
            measurementType: t.Optional(
              t.Object(
                {
                  method: t.String({ example: 'mean' }),
                  duration: t.Optional(
                    t.String({
                      example: 'PT10M',
                      title: 'Measurement time duration',
                      description:
                        'The time duration that the value was calculated for as an RFC3339 duration value.  If the method value is instantaneous this value is not required.',
                    }),
                  ),
                },
                {
                  title: 'Parameter measurement approach',
                  description: 'Approach to calculating the data values',
                },
              ),
            ),
          },
          {
            example: {
              type: 'Parameter',
              id: 'sea_ice',
              description: 'Sea Ice concentration (ice=1;no ice=0)',
              unit: {
                label: 'Ratio',
                symbol: { value: '1', type: 'https://www.opengis.net/def/uom/UCUM/' },
              },
              observedProperty: {
                id: 'https://vocab.nerc.ac.uk/standard_name/sea_ice_area_fraction/',
                label: 'Sea Ice Concentration',
              },
            },
            title: 'Parameter name',
            description: 'Definition of data parameter',
          },
        ),
      ),
      { description: 'list of the data parameters available in the collection' },
    ),
  }),
  GetDataForPointQuery: t.Object({ coords: t.String() }),
  PostDataForPointBody: t.Object({
    coords: t.String({ description: 'Well Known Text Point definition' }),
    z: t.Optional(t.String()),
    datetime: t.Optional(t.String()),
    'parameter-name': t.Optional(t.Array(t.String())),
    crs: t.Optional(t.String()),
    f: t.Optional(t.String()),
    limit: t.Optional(t.Number()),
  }),
  GetDataForRadiusQuery: t.Object({
    coords: t.String(),
    within: t.Number(),
    'within-units': t.String(),
  }),
  PostDataForRadiusBody: t.Object({
    coords: t.String({ description: 'Well Known Text Point definition' }),
    within: t.Number(),
    'within-units': t.String(),
    z: t.Optional(t.String()),
    datetime: t.Optional(t.String()),
    'parameter-name': t.Optional(t.Array(t.String())),
    crs: t.Optional(t.String()),
    f: t.Optional(t.String()),
    limit: t.Optional(t.Number()),
  }),
  GetDataForAreaQuery: t.Object({
    coords: t.String(),
    z: t.Optional(t.String()),
    'parameter-name': t.Optional(t.String()),
    crs: t.Optional(t.String()),
    'resolution-x': t.Optional(t.String()),
    'resolution-y': t.Optional(t.String()),
    limit: t.Optional(t.Number()),
  }),
  GetDataForAreaResponse400: t.Unknown(),
  GetDataForAreaResponse404: t.Unknown(),
  GetDataForAreaResponse413: t.Unknown(),
  PostDataForAreaBody: t.Object({
    coords: t.String({ description: 'Well Known Text Polygon definition' }),
    z: t.Optional(t.String()),
    datetime: t.Optional(t.String()),
    'parameter-name': t.Optional(t.Array(t.String())),
    crs: t.Optional(t.String()),
    'resolution-x': t.Optional(t.String()),
    'resolution-y': t.Optional(t.String()),
    f: t.Optional(t.String()),
    limit: t.Optional(t.Number()),
  }),
  GetDataForCubeQuery: t.Object({
    bbox: t.Union([
      t.Array(t.Number(), { minItems: 4, maxItems: 4 }),
      t.Array(t.Number(), { minItems: 6, maxItems: 6 }),
    ]),
    z: t.Optional(t.String()),
    'resolution-z': t.Optional(t.String()),
  }),
  PostDataForCubeBody: t.Object({
    bbox: t.String(),
    z: t.Optional(t.String()),
    datetime: t.Optional(t.String()),
    'parameter-name': t.Optional(t.Array(t.String())),
    crs: t.Optional(t.String()),
    f: t.Optional(t.String()),
  }),
  PostDataForTrajectoryBody: t.Object({
    coords: t.String({ description: 'Well Known Text LineString definition' }),
    z: t.Optional(t.String()),
    datetime: t.Optional(t.String()),
    'parameter-name': t.Optional(t.Array(t.String())),
    crs: t.Optional(t.String()),
    f: t.Optional(t.String()),
  }),
  GetDataForCorridorQuery: t.Object({
    coords: t.String(),
    'corridor-width': t.String(),
    'width-units': t.String(),
    'corridor-height': t.String(),
    'height-units': t.String(),
  }),
  PostDataForCorridorBody: t.Object({
    coords: t.String({ description: 'Well Known Text LineString definition' }),
    z: t.Optional(t.String()),
    datetime: t.Optional(t.String()),
    'parameter-name': t.Optional(t.Array(t.String())),
    'corridor-width': t.String(),
    'width-units': t.String(),
    'corridor-height': t.String(),
    'height-units': t.String(),
    'resolution-x': t.Optional(t.String()),
    'resolution-y': t.Optional(t.String()),
    crs: t.Optional(t.String()),
    f: t.Optional(t.String()),
  }),
  ListDataItemsResponse200: t.String(),
  PostListDataItemsBody: t.Object({ bbox: t.String(), datetime: t.Optional(t.String()) }),
  GetDataForItemParams: t.Object({ itemId: t.String() }),
  getCollectionInstancesResponse200: t.Object({
    links: t.Array(t.Unknown(), {
      example: {
        href: 'https://example.org/edr/collections/the_collection_id/instances',
        hreflang: 'en',
        rel: 'self',
        type: 'application/json',
      },
    }),
    instances: t.Array(t.Unknown()),
  }),
  GetInstanceDataForAreaParams: t.Object({ instanceId: t.String() }),
  PostListCollectionDataLocationsBody: t.Object({
    bbox: t.Optional(t.String()),
    datetime: t.Optional(t.String()),
    limit: t.Optional(t.Number()),
  }),
  GetCollectionDataForLocationParams: t.Object({ locationId: t.String() }),
  PostCollectionDataForLocationBody: t.Object({
    datetime: t.Optional(t.String()),
    'parameter-name': t.Optional(t.Array(t.String())),
    crs: t.Optional(t.String()),
    f: t.Optional(t.String()),
    limit: t.Optional(t.Number()),
  }),
} as const

export type CollectionsModel = {
  [k in keyof typeof CollectionsModel]: UnwrapSchema<(typeof CollectionsModel)[k]>
}
