import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ApikeySecurityScheme = { in: 'header', name: 'apikey', type: 'apiKey' }

export const getAddressesOutputFormatHandler = defineHandler({
  param: {
    '~standard': type({
      outputFormat: "'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'",
    })['~standard'],
  },
  query: {
    '~standard': type({
      'addressString?': 'string',
      'locationDescriptor?':
        "'any' | 'accessPoint' | 'frontDoorPoint' | 'parcelPoint' | 'rooftopPoint' | 'routingPoint'",
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'interpolation?': "'adaptive' | 'linear' | 'none'",
      'echo?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'brief?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'autoComplete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'setBack?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'outputSRS?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911'),
      'minScore?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'matchPrecision?': 'string',
      'matchPrecisionNot?': 'string',
      'siteName?': 'string',
      'unitDesignator?':
        "'APT' | 'BLDG' | 'BSMT' | 'FLR' | 'LOBBY' | 'LWR' | 'PAD' | 'PH' | 'REAR' | 'RM' | 'SIDE' | 'SITE' | 'SUITE' | 'TH' | 'UNIT' | 'UPPR'",
      'unitNumber?': 'string',
      'unitNumberSuffix?': 'string',
      'civicNumber?': 'string',
      'civicNumberSuffix?': 'string',
      'streetName?': 'string',
      'streetType?': 'string',
      'streetDirection?': "'N' | 'S' | 'E' | 'W' | 'O' | 'NE' | 'NO' | 'NW' | 'SE' | 'SO' | 'SW'",
      'streetQualifier?': 'string',
      'localityName?': 'string',
      'provinceCode?': 'string',
      'localities?': 'string',
      'notLocalities?': 'string',
      'bbox?': 'string',
      'centre?': 'string',
      'maxDistance?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'extrapolate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'parcelPoint?': 'string',
    })['~standard'],
  },
})

export const getIntersectionsNearOutputFormatHandler = defineHandler({
  param: {
    '~standard': type({
      outputFormat: "'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'",
    })['~standard'],
  },
  query: {
    '~standard': type({
      point: 'string',
      'maxDistance?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      outputSRS: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911'),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'minDegree?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'maxDegree?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getIntersectionsNearestOutputFormatHandler = defineHandler({
  param: {
    '~standard': type({
      outputFormat: "'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'",
    })['~standard'],
  },
  query: {
    '~standard': type({
      point: 'string',
      'maxDistance?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'outputSRS?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911'),
      'minDegree?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'maxDegree?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getIntersectionsWithinOutputFormatHandler = defineHandler({
  param: {
    '~standard': type({
      outputFormat: "'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'",
    })['~standard'],
  },
  query: {
    '~standard': type({
      bbox: 'string',
      'outputSRS?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911'),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'minDegree?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'maxDegree?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getIntersectionsIntersectionIDOutputFormatHandler = defineHandler({
  param: {
    '~standard': type({
      intersectionID: 'string',
      outputFormat: "'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'",
    })['~standard'],
  },
  query: {
    '~standard': type({
      'outputSRS?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911'),
    })['~standard'],
  },
})

export const getOccupantsAddressesOutputFormatHandler = defineHandler({
  param: {
    '~standard': type({
      outputFormat: "'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'",
    })['~standard'],
  },
  query: {
    '~standard': type({
      'addressString?': 'string',
      'tags?': 'string',
      'locationDescriptor?':
        "'any' | 'accessPoint' | 'frontDoorPoint' | 'parcelPoint' | 'rooftopPoint' | 'routingPoint'",
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'interpolation?': "'adaptive' | 'linear' | 'none'",
      'echo?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'brief?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'autoComplete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'setBack?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'outputSRS?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911'),
      'minScore?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'matchPrecision?': 'string',
      'matchPrecisionNot?': 'string',
      'siteName?': 'string',
      'unitDesignator?':
        "'APT' | 'BLDG' | 'BSMT' | 'FLR' | 'LOBBY' | 'LWR' | 'PAD' | 'PH' | 'REAR' | 'RM' | 'SIDE' | 'SITE' | 'SUITE' | 'TH' | 'UNIT' | 'UPPR'",
      'unitNumber?': 'string',
      'unitNumberSuffix?': 'string',
      'civicNumber?': 'string',
      'civicNumberSuffix?': 'string',
      'streetName?': 'string',
      'streetType?': 'string',
      'streetDirection?': "'N' | 'S' | 'E' | 'W' | 'O' | 'NE' | 'NO' | 'NW' | 'SE' | 'SO' | 'SW'",
      'streetQualifier?': 'string',
      'localityName?': 'string',
      'provinceCode?': 'string',
      'localities?': 'string',
      'notLocalities?': 'string',
      'bbox?': 'string',
      'centre?': 'string',
      'maxDistance?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'extrapolate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'parcelPoint?': 'string',
    })['~standard'],
  },
})

export const getOccupantsNearOutputFormatHandler = defineHandler({
  param: {
    '~standard': type({
      outputFormat: "'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'",
    })['~standard'],
  },
  query: {
    '~standard': type({
      point: 'string',
      'tags?': 'string',
      'maxDistance?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'outputSRS?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911'),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'locationDescriptor?':
        "'any' | 'accessPoint' | 'frontDoorPoint' | 'parcelPoint' | 'rooftopPoint' | 'routingPoint'",
      'brief?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'setBack?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getOccupantsNearestOutputFormatHandler = defineHandler({
  param: {
    '~standard': type({
      outputFormat: "'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'",
    })['~standard'],
  },
  query: {
    '~standard': type({
      point: 'string',
      'maxDistance?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'tags?': 'string',
      'outputSRS?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911'),
      'locationDescriptor?':
        "'any' | 'accessPoint' | 'frontDoorPoint' | 'parcelPoint' | 'rooftopPoint' | 'routingPoint'",
      'brief?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'setBack?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getOccupantsWithinOutputFormatHandler = defineHandler({
  param: {
    '~standard': type({
      outputFormat: "'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'",
    })['~standard'],
  },
  query: {
    '~standard': type({
      bbox: 'string',
      'tags?': 'string',
      'outputSRS?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911'),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'locationDescriptor?':
        "'any' | 'accessPoint' | 'frontDoorPoint' | 'parcelPoint' | 'rooftopPoint' | 'routingPoint'",
      'brief?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'setBack?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getOccupantsOccupantIDOutputFormatHandler = defineHandler({
  param: {
    '~standard': type({
      occupantID: 'string',
      outputFormat: "'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'",
    })['~standard'],
  },
  query: {
    '~standard': type({
      'outputSRS?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911'),
      'locationDescriptor?':
        "'any' | 'accessPoint' | 'frontDoorPoint' | 'parcelPoint' | 'rooftopPoint' | 'routingPoint'",
      'brief?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'setBack?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getParcelsPidsSiteIDOutputFormatHandler = defineHandler({
  param: {
    '~standard': type({
      siteID: 'string',
      outputFormat: "'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'",
    })['~standard'],
  },
})

export const getSitesNearOutputFormatHandler = defineHandler({
  param: {
    '~standard': type({
      outputFormat: "'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'",
    })['~standard'],
  },
  query: {
    '~standard': type({
      point: 'string',
      'maxDistance?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'outputSRS?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911'),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'locationDescriptor?':
        "'any' | 'accessPoint' | 'frontDoorPoint' | 'parcelPoint' | 'rooftopPoint' | 'routingPoint'",
      'setBack?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'brief?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'excludeUnits?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'onlyCivic?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getSitesNearestOutputFormatHandler = defineHandler({
  param: {
    '~standard': type({
      outputFormat: "'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'",
    })['~standard'],
  },
  query: {
    '~standard': type({
      point: 'string',
      'maxDistance?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'outputSRS?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911'),
      'locationDescriptor?':
        "'any' | 'accessPoint' | 'frontDoorPoint' | 'parcelPoint' | 'rooftopPoint' | 'routingPoint'",
      'setBack?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'brief?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'excludeUnits?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'onlyCivic?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getSitesWithinOutputFormatHandler = defineHandler({
  param: {
    '~standard': type({
      outputFormat: "'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'",
    })['~standard'],
  },
  query: {
    '~standard': type({
      bbox: 'string',
      'outputSRS?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911'),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'locationDescriptor?':
        "'any' | 'accessPoint' | 'frontDoorPoint' | 'parcelPoint' | 'rooftopPoint' | 'routingPoint'",
      'setBack?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'brief?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'excludeUnits?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'onlyCivic?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getSitesSiteIDOutputFormatHandler = defineHandler({
  param: {
    '~standard': type({
      siteID: 'string',
      outputFormat: "'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'",
    })['~standard'],
  },
  query: {
    '~standard': type({
      'outputSRS?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911'),
      'locationDescriptor?':
        "'any' | 'accessPoint' | 'frontDoorPoint' | 'parcelPoint' | 'rooftopPoint' | 'routingPoint'",
      'brief?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'setBack?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getSitesSiteIDSubsitesOutputFormatHandler = defineHandler({
  param: {
    '~standard': type({
      siteID: 'string',
      outputFormat: "'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'",
    })['~standard'],
  },
  query: {
    '~standard': type({
      'outputSRS?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911'),
      'locationDescriptor?':
        "'any' | 'accessPoint' | 'frontDoorPoint' | 'parcelPoint' | 'rooftopPoint' | 'routingPoint'",
      'brief?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'setBack?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})
