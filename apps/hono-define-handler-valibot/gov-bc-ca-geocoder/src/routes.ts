import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ApikeySecurityScheme = { in: 'header', name: 'apikey', type: 'apiKey' }

export const getAddressesOutputFormatHandler = defineHandler({
  param: v.object({
    outputFormat: v.optional(
      v.picklist(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']),
      'json',
    ),
  }),
  query: v.object({
    addressString: v.optional(v.string()),
    locationDescriptor: v.optional(
      v.picklist([
        'any',
        'accessPoint',
        'frontDoorPoint',
        'parcelPoint',
        'rooftopPoint',
        'routingPoint',
      ]),
      'any',
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    interpolation: v.optional(v.picklist(['adaptive', 'linear', 'none']), 'adaptive'),
    echo: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    brief: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    autoComplete: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    setBack: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    outputSRS: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
          }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
        ),
        '4326',
      ),
      v.metadata({ default: 4326 }),
    ),
    minScore: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    matchPrecision: v.optional(v.string()),
    matchPrecisionNot: v.optional(v.string()),
    siteName: v.optional(v.string()),
    unitDesignator: v.optional(
      v.picklist([
        'APT',
        'BLDG',
        'BSMT',
        'FLR',
        'LOBBY',
        'LWR',
        'PAD',
        'PH',
        'REAR',
        'RM',
        'SIDE',
        'SITE',
        'SUITE',
        'TH',
        'UNIT',
        'UPPR',
      ]),
    ),
    unitNumber: v.optional(v.string()),
    unitNumberSuffix: v.optional(v.string()),
    civicNumber: v.optional(v.string()),
    civicNumberSuffix: v.optional(v.string()),
    streetName: v.optional(v.string()),
    streetType: v.optional(v.string()),
    streetDirection: v.optional(
      v.picklist(['N', 'S', 'E', 'W', 'O', 'NE', 'NO', 'NW', 'SE', 'SO', 'SW']),
    ),
    streetQualifier: v.optional(v.string()),
    localityName: v.optional(v.string()),
    provinceCode: v.optional(v.string(), 'BC'),
    localities: v.optional(v.string()),
    notLocalities: v.optional(v.string()),
    bbox: v.optional(v.string()),
    centre: v.optional(v.string()),
    maxDistance: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    extrapolate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    parcelPoint: v.optional(v.string()),
  }),
})

export const getIntersectionsNearOutputFormatHandler = defineHandler({
  param: v.object({
    outputFormat: v.optional(
      v.picklist(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']),
      'json',
    ),
  }),
  query: v.object({
    point: v.string(),
    maxDistance: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    outputSRS: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
          }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
        ),
        '4326',
      ),
      v.metadata({ default: 4326 }),
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    minDegree: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '2',
      ),
      v.metadata({ default: 2 }),
    ),
    maxDegree: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
})

export const getIntersectionsNearestOutputFormatHandler = defineHandler({
  param: v.object({
    outputFormat: v.optional(
      v.picklist(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']),
      'json',
    ),
  }),
  query: v.object({
    point: v.string(),
    maxDistance: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    outputSRS: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
          }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
        ),
        '4326',
      ),
      v.metadata({ default: 4326 }),
    ),
    minDegree: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '2',
      ),
      v.metadata({ default: 2 }),
    ),
    maxDegree: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
})

export const getIntersectionsWithinOutputFormatHandler = defineHandler({
  param: v.object({
    outputFormat: v.optional(
      v.picklist(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']),
      'json',
    ),
  }),
  query: v.object({
    bbox: v.string(),
    outputSRS: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
          }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
        ),
        '4326',
      ),
      v.metadata({ default: 4326 }),
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '200',
      ),
      v.metadata({ default: 200 }),
    ),
    minDegree: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '2',
      ),
      v.metadata({ default: 2 }),
    ),
    maxDegree: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
})

export const getIntersectionsIntersectionIDOutputFormatHandler = defineHandler({
  param: v.object({
    intersectionID: v.string(),
    outputFormat: v.optional(
      v.picklist(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']),
      'json',
    ),
  }),
  query: v.object({
    outputSRS: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
          }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
        ),
        '4326',
      ),
      v.metadata({ default: 4326 }),
    ),
  }),
})

export const getOccupantsAddressesOutputFormatHandler = defineHandler({
  param: v.object({
    outputFormat: v.optional(
      v.picklist(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']),
      'json',
    ),
  }),
  query: v.object({
    addressString: v.optional(v.string()),
    tags: v.optional(v.string()),
    locationDescriptor: v.optional(
      v.picklist([
        'any',
        'accessPoint',
        'frontDoorPoint',
        'parcelPoint',
        'rooftopPoint',
        'routingPoint',
      ]),
      'any',
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    interpolation: v.optional(v.picklist(['adaptive', 'linear', 'none']), 'adaptive'),
    echo: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    brief: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    autoComplete: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    setBack: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    outputSRS: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
          }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
        ),
        '4326',
      ),
      v.metadata({ default: 4326 }),
    ),
    minScore: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    matchPrecision: v.optional(v.string(), 'OCCUPANT'),
    matchPrecisionNot: v.optional(v.string()),
    siteName: v.optional(v.string()),
    unitDesignator: v.optional(
      v.picklist([
        'APT',
        'BLDG',
        'BSMT',
        'FLR',
        'LOBBY',
        'LWR',
        'PAD',
        'PH',
        'REAR',
        'RM',
        'SIDE',
        'SITE',
        'SUITE',
        'TH',
        'UNIT',
        'UPPR',
      ]),
    ),
    unitNumber: v.optional(v.string()),
    unitNumberSuffix: v.optional(v.string()),
    civicNumber: v.optional(v.string()),
    civicNumberSuffix: v.optional(v.string()),
    streetName: v.optional(v.string()),
    streetType: v.optional(v.string()),
    streetDirection: v.optional(
      v.picklist(['N', 'S', 'E', 'W', 'O', 'NE', 'NO', 'NW', 'SE', 'SO', 'SW']),
    ),
    streetQualifier: v.optional(v.string()),
    localityName: v.optional(v.string()),
    provinceCode: v.optional(v.string(), 'BC'),
    localities: v.optional(v.string()),
    notLocalities: v.optional(v.string()),
    bbox: v.optional(v.string()),
    centre: v.optional(v.string()),
    maxDistance: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    extrapolate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    parcelPoint: v.optional(v.string()),
  }),
})

export const getOccupantsNearOutputFormatHandler = defineHandler({
  param: v.object({
    outputFormat: v.optional(
      v.picklist(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']),
      'json',
    ),
  }),
  query: v.object({
    point: v.string(),
    tags: v.optional(v.string()),
    maxDistance: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    outputSRS: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
          }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
        ),
        '4326',
      ),
      v.metadata({ default: 4326 }),
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    locationDescriptor: v.optional(
      v.picklist([
        'any',
        'accessPoint',
        'frontDoorPoint',
        'parcelPoint',
        'rooftopPoint',
        'routingPoint',
      ]),
      'any',
    ),
    brief: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    setBack: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
})

export const getOccupantsNearestOutputFormatHandler = defineHandler({
  param: v.object({
    outputFormat: v.optional(
      v.picklist(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']),
      'json',
    ),
  }),
  query: v.object({
    point: v.string(),
    maxDistance: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    tags: v.optional(v.string()),
    outputSRS: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
          }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
        ),
        '4326',
      ),
      v.metadata({ default: 4326 }),
    ),
    locationDescriptor: v.optional(
      v.picklist([
        'any',
        'accessPoint',
        'frontDoorPoint',
        'parcelPoint',
        'rooftopPoint',
        'routingPoint',
      ]),
      'any',
    ),
    brief: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    setBack: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
})

export const getOccupantsWithinOutputFormatHandler = defineHandler({
  param: v.object({
    outputFormat: v.optional(
      v.picklist(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']),
      'json',
    ),
  }),
  query: v.object({
    bbox: v.string(),
    tags: v.optional(v.string()),
    outputSRS: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
          }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
        ),
        '4326',
      ),
      v.metadata({ default: 4326 }),
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '200',
      ),
      v.metadata({ default: 200 }),
    ),
    locationDescriptor: v.optional(
      v.picklist([
        'any',
        'accessPoint',
        'frontDoorPoint',
        'parcelPoint',
        'rooftopPoint',
        'routingPoint',
      ]),
      'any',
    ),
    brief: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    setBack: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
})

export const getOccupantsOccupantIDOutputFormatHandler = defineHandler({
  param: v.object({
    occupantID: v.string(),
    outputFormat: v.optional(
      v.picklist(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']),
      'json',
    ),
  }),
  query: v.object({
    outputSRS: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
          }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
        ),
        '4326',
      ),
      v.metadata({ default: 4326 }),
    ),
    locationDescriptor: v.optional(
      v.picklist([
        'any',
        'accessPoint',
        'frontDoorPoint',
        'parcelPoint',
        'rooftopPoint',
        'routingPoint',
      ]),
      'any',
    ),
    brief: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    setBack: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
})

export const getParcelsPidsSiteIDOutputFormatHandler = defineHandler({
  param: v.object({
    siteID: v.string(),
    outputFormat: v.optional(
      v.picklist(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']),
      'json',
    ),
  }),
})

export const getSitesNearOutputFormatHandler = defineHandler({
  param: v.object({
    outputFormat: v.optional(
      v.picklist(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']),
      'json',
    ),
  }),
  query: v.object({
    point: v.string(),
    maxDistance: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    outputSRS: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
          }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
        ),
        '4326',
      ),
      v.metadata({ default: 4326 }),
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    locationDescriptor: v.optional(
      v.picklist([
        'any',
        'accessPoint',
        'frontDoorPoint',
        'parcelPoint',
        'rooftopPoint',
        'routingPoint',
      ]),
      'any',
    ),
    setBack: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    brief: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    excludeUnits: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    onlyCivic: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getSitesNearestOutputFormatHandler = defineHandler({
  param: v.object({
    outputFormat: v.optional(
      v.picklist(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']),
      'json',
    ),
  }),
  query: v.object({
    point: v.string(),
    maxDistance: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    outputSRS: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
          }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
        ),
        '4326',
      ),
      v.metadata({ default: 4326 }),
    ),
    locationDescriptor: v.optional(
      v.picklist([
        'any',
        'accessPoint',
        'frontDoorPoint',
        'parcelPoint',
        'rooftopPoint',
        'routingPoint',
      ]),
      'any',
    ),
    setBack: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    brief: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    excludeUnits: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    onlyCivic: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getSitesWithinOutputFormatHandler = defineHandler({
  param: v.object({
    outputFormat: v.optional(
      v.picklist(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']),
      'json',
    ),
  }),
  query: v.object({
    bbox: v.string(),
    outputSRS: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
          }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
        ),
        '4326',
      ),
      v.metadata({ default: 4326 }),
    ),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    locationDescriptor: v.optional(
      v.picklist([
        'any',
        'accessPoint',
        'frontDoorPoint',
        'parcelPoint',
        'rooftopPoint',
        'routingPoint',
      ]),
      'any',
    ),
    setBack: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    brief: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    excludeUnits: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    onlyCivic: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getSitesSiteIDOutputFormatHandler = defineHandler({
  param: v.object({
    siteID: v.string(),
    outputFormat: v.optional(
      v.picklist(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']),
      'json',
    ),
  }),
  query: v.object({
    outputSRS: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
          }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
        ),
        '4326',
      ),
      v.metadata({ default: 4326 }),
    ),
    locationDescriptor: v.optional(
      v.picklist([
        'any',
        'accessPoint',
        'frontDoorPoint',
        'parcelPoint',
        'rooftopPoint',
        'routingPoint',
      ]),
      'any',
    ),
    brief: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    setBack: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
})

export const getSitesSiteIDSubsitesOutputFormatHandler = defineHandler({
  param: v.object({
    siteID: v.string(),
    outputFormat: v.optional(
      v.picklist(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']),
      'json',
    ),
  }),
  query: v.object({
    outputSRS: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
          }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(4326),
            v.literal(4269),
            v.literal(3005),
            v.literal(26907),
            v.literal(26908),
            v.literal(26909),
            v.literal(26910),
            v.literal(26911),
          ]),
        ),
        '4326',
      ),
      v.metadata({ default: 4326 }),
    ),
    locationDescriptor: v.optional(
      v.picklist([
        'any',
        'accessPoint',
        'frontDoorPoint',
        'parcelPoint',
        'rooftopPoint',
        'routingPoint',
      ]),
      'any',
    ),
    brief: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    setBack: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
})
