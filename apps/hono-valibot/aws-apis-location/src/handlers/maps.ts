import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TagValueSchema, MapStyleSchema } from '../components'

export const mapsHandler = new Hono()
  .post(
    '/maps/v0/maps',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        Configuration: v.pipe(
          v.partial(
            v.object({
              Style: v.intersect([
                MapStyleSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Specifies the map style selected from an available data provider.</p> <p>Valid <a href="https://docs.aws.amazon.com/location/latest/developerguide/esri.html">Esri map styles</a>:</p> <ul> <li> <p> <code>VectorEsriDarkGrayCanvas</code> – The Esri Dark Gray Canvas map style. A vector basemap with a dark gray, neutral background with minimal colors, labels, and features that\'s designed to draw attention to your thematic content. </p> </li> <li> <p> <code>RasterEsriImagery</code> – The Esri Imagery map style. A raster basemap that provides one meter or better satellite and aerial imagery in many parts of the world and lower resolution satellite imagery worldwide. </p> </li> <li> <p> <code>VectorEsriLightGrayCanvas</code> – The Esri Light Gray Canvas map style, which provides a detailed vector basemap with a light gray, neutral background style with minimal colors, labels, and features that\'s designed to draw attention to your thematic content. </p> </li> <li> <p> <code>VectorEsriTopographic</code> – The Esri Light map style, which provides a detailed vector basemap with a classic Esri map style.</p> </li> <li> <p> <code>VectorEsriStreets</code> – The Esri World Streets map style, which provides a detailed vector basemap for the world symbolized with a classic Esri street map style. The vector tile layer is similar in content and style to the World Street Map raster map.</p> </li> <li> <p> <code>VectorEsriNavigation</code> – The Esri World Navigation map style, which provides a detailed basemap for the world symbolized with a custom navigation map style that\'s designed for use during the day in mobile devices.</p> </li> </ul> <p>Valid <a href="https://docs.aws.amazon.com/location/latest/developerguide/HERE.html">HERE Technologies map styles</a>:</p> <ul> <li> <p> <code>VectorHereContrast</code> – The HERE Contrast (Berlin) map style is a high contrast detailed base map of the world that blends 3D and 2D rendering.</p> <note> <p>The <code>VectorHereContrast</code> style has been renamed from <code>VectorHereBerlin</code>. <code>VectorHereBerlin</code> has been deprecated, but will continue to work in applications that use it.</p> </note> </li> <li> <p> <code>VectorHereExplore</code> – A default HERE map style containing a neutral, global map and its features including roads, buildings, landmarks, and water features. It also now includes a fully designed map of Japan.</p> </li> <li> <p> <code>VectorHereExploreTruck</code> – A global map containing truck restrictions and attributes (e.g. width / height / HAZMAT) symbolized with highlighted segments and icons on top of HERE Explore to support use cases within transport and logistics.</p> </li> <li> <p> <code>RasterHereExploreSatellite</code> – A global map containing high resolution satellite imagery.</p> </li> <li> <p> <code>HybridHereExploreSatellite</code> – A global map displaying the road network, street names, and city labels over satellite imagery. This style will automatically retrieve both raster and vector tiles, and your charges will be based on total tiles retrieved.</p> <note> <p>Hybrid styles use both vector and raster tiles when rendering the map that you see. This means that more tiles are retrieved than when using either vector or raster tiles alone. Your charges will include all tiles retrieved.</p> </note> </li> </ul> <p>Valid <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html">GrabMaps map styles</a>:</p> <ul> <li> <p> <code>VectorGrabStandardLight</code> – The Grab Standard Light map style provides a basemap with detailed land use coloring, area names, roads, landmarks, and points of interest covering Southeast Asia.</p> </li> <li> <p> <code>VectorGrabStandardDark</code> – The Grab Standard Dark map style provides a dark variation of the standard basemap covering Southeast Asia.</p> </li> </ul> <note> <p>Grab provides maps only for countries in Southeast Asia, and is only available in the Asia Pacific (Singapore) Region (<code>ap-southeast-1</code>). For more information, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html#grab-coverage-area">GrabMaps countries and area covered</a>.</p> </note> <p>Valid <a href="https://docs.aws.amazon.com/location/latest/developerguide/open-data.html">Open Data map styles</a>:</p> <ul> <li> <p> <code>VectorOpenDataStandardLight</code> – The Open Data Standard Light map style provides a detailed basemap for the world suitable for website and mobile application use. The map includes highways major roads, minor roads, railways, water features, cities, parks, landmarks, building footprints, and administrative boundaries.</p> </li> <li> <p> <code>VectorOpenDataStandardDark</code> – Open Data Standard Dark is a dark-themed map style that provides a detailed basemap for the world suitable for website and mobile application use. The map includes highways major roads, minor roads, railways, water features, cities, parks, landmarks, building footprints, and administrative boundaries.</p> </li> <li> <p> <code>VectorOpenDataVisualizationLight</code> – The Open Data Visualization Light map style is a light-themed style with muted colors and fewer features that aids in understanding overlaid data.</p> </li> <li> <p> <code>VectorOpenDataVisualizationDark</code> – The Open Data Visualization Dark map style is a dark-themed style with muted colors and fewer features that aids in understanding overlaid data.</p> </li> </ul>',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Specifies the map tile style selected from an available provider.'),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
            v.description('An optional description for the map resource.'),
          ),
        ),
        MapName: v.pipe(
          v.pipe(v.string(), v.regex(/^[-._\w]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
          v.description(
            '<p>The name for the map resource.</p> <p>Requirements:</p> <ul> <li> <p>Must contain only alphanumeric characters (A–Z, a–z, 0–9), hyphens (-), periods (.), and underscores (_). </p> </li> <li> <p>Must be a unique map resource name. </p> </li> <li> <p>No spaces allowed. For example, <code>ExampleMap</code>.</p> </li> </ul>',
          ),
        ),
        PricingPlan: v.optional(
          v.pipe(
            v.picklist(['RequestBasedUsage', 'MobileAssetTracking', 'MobileAssetManagement']),
            v.description(
              'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              '<p>Applies one or more tags to the map resource. A tag is a key-value pair helps manage, identify, search, and filter your resources by labelling them.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource</p> </li> <li> <p>Each resource tag must be unique with a maximum of one value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @. </p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/maps/v0/maps/:MapName',
    sValidator(
      'param',
      v.object({
        MapName: v.pipe(
          v.string(),
          v.regex(/^[-._\w]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/maps/v0/maps/:MapName',
    sValidator(
      'param',
      v.object({
        MapName: v.pipe(
          v.string(),
          v.regex(/^[-._\w]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/maps/v0/maps/:MapName',
    sValidator(
      'param',
      v.object({
        MapName: v.pipe(
          v.string(),
          v.regex(/^[-._\w]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          Description: v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
            v.description('Updates the description for the map resource.'),
          ),
          PricingPlan: v.pipe(
            v.picklist(['RequestBasedUsage', 'MobileAssetTracking', 'MobileAssetManagement']),
            v.description(
              'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/maps/v0/maps/:MapName/glyphs/:FontStack/:FontUnicodeRange',
    sValidator(
      'param',
      v.object({
        FontStack: v.string(),
        FontUnicodeRange: v.pipe(v.string(), v.regex(/^[0-9]+-[0-9]+\.pbf$/)),
        MapName: v.pipe(
          v.string(),
          v.regex(/^[-._\w]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(v.object({ key: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)) })),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/maps/v0/maps/:MapName/sprites/:FileName',
    sValidator(
      'param',
      v.object({
        FileName: v.pipe(v.string(), v.regex(/^sprites(@2x)?\.(png|json)$/)),
        MapName: v.pipe(
          v.string(),
          v.regex(/^[-._\w]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(v.object({ key: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)) })),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/maps/v0/maps/:MapName/style-descriptor',
    sValidator(
      'param',
      v.object({
        MapName: v.pipe(
          v.string(),
          v.regex(/^[-._\w]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(v.object({ key: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)) })),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/maps/v0/maps/:MapName/tiles/:Z/:X/:Y',
    sValidator(
      'param',
      v.object({
        MapName: v.pipe(
          v.string(),
          v.regex(/^[-._\w]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        X: v.pipe(v.string(), v.regex(/\d+/)),
        Y: v.pipe(v.string(), v.regex(/\d+/)),
        Z: v.pipe(v.string(), v.regex(/\d+/)),
      }),
    ),
    sValidator(
      'query',
      v.partial(v.object({ key: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)) })),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/maps/v0/list-maps',
    sValidator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          MaxResults: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.description(
              '<p>An optional limit for the number of resources returned in a single call. </p> <p>Default value: <code>100</code> </p>',
            ),
          ),
          NextToken: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
            v.description(
              '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page.</p> <p>Default value: <code>null</code> </p>',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
