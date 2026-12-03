import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { SearchRoadSegmentsSchema, VehicleTrafficCountsforRoadSegmentSchema } from '../components'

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

export const trafficHandler = new Hono()
  .get(
    '/traffic/counts/:segment_id',
    describeRoute({
      deprecated: false,
      description: 'Time of day, day of week, and side of street vehicle traffic counts.',
      operationId: 'VehicleTrafficCountsforRoadSegment',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: {
                  value: {
                    data: [
                      {
                        data: [
                          [
                            81, 56, 35, 26, 28, 48, 86, 130, 182, 240, 292, 334, 360, 360, 357, 353,
                            339, 307, 266, 222, 188, 158, 125, 102,
                          ],
                          [
                            34, 35, 30, 33, 55, 153, 371, 494, 402, 327, 336, 369, 390, 386, 402,
                            423, 419, 379, 303, 243, 200, 163, 118, 69,
                          ],
                          [
                            34, 35, 30, 33, 55, 153, 371, 494, 402, 327, 336, 369, 390, 386, 402,
                            423, 419, 379, 303, 243, 200, 163, 118, 69,
                          ],
                          [
                            34, 35, 30, 33, 55, 153, 371, 494, 402, 327, 336, 369, 390, 386, 402,
                            423, 419, 379, 303, 243, 200, 163, 118, 69,
                          ],
                          [
                            34, 35, 30, 33, 55, 153, 371, 494, 402, 327, 336, 369, 390, 386, 402,
                            423, 419, 379, 303, 243, 200, 163, 118, 69,
                          ],
                          [
                            37, 37, 32, 35, 59, 160, 388, 518, 421, 343, 352, 387, 409, 406, 422,
                            443, 439, 396, 318, 255, 210, 171, 122, 73,
                          ],
                          [
                            91, 62, 40, 28, 31, 55, 98, 146, 204, 271, 330, 377, 404, 404, 404, 398,
                            381, 346, 298, 250, 212, 178, 141, 114,
                          ],
                        ],
                        metadata: {
                          bearing: 'W',
                          columns: [
                            '12:00am',
                            '01:00am',
                            '02:00am',
                            '03:00am',
                            '04:00am',
                            '05:00am',
                            '06:00am',
                            '07:00am',
                            '08:00am',
                            '09:00am',
                            '10:00am',
                            '11:00am',
                            '12:00pm',
                            '01:00pm',
                            '02:00pm',
                            '03:00pm',
                            '04:00pm',
                            '05:00pm',
                            '06:00pm',
                            '07:00pm',
                            '08:00pm',
                            '09:00pm',
                            '10:00pm',
                            '11:00pm',
                          ],
                          name: 'East 6th Street',
                          rows: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
                          segment_id: '1595369397',
                          state: 'Texas',
                        },
                        roadsegment: {
                          coordinates: [
                            [-97.734165, 30.265642000000014],
                            [-97.734314, 30.265693999999996],
                            [-97.734409, 30.265727999999996],
                            [-97.7345332, 30.265769000000006],
                            [-97.7346688, 30.265802199999996],
                            [-97.7349238, 30.2658816],
                            [-97.7350156, 30.265904199999994],
                          ],
                          type: 'LineString',
                        },
                        stats: { aadt: 5843 },
                      },
                      {
                        data: [
                          [
                            116, 80, 51, 36, 41, 69, 124, 185, 259, 343, 416, 476, 512, 512, 509,
                            502, 482, 437, 379, 317, 267, 226, 178, 145,
                          ],
                          [
                            71, 43, 34, 37, 69, 173, 364, 485, 464, 438, 469, 520, 548, 561, 610,
                            666, 677, 625, 503, 413, 346, 279, 203, 134,
                          ],
                          [
                            71, 43, 34, 37, 69, 173, 364, 485, 464, 438, 469, 520, 548, 561, 610,
                            666, 677, 625, 503, 413, 346, 279, 203, 134,
                          ],
                          [
                            71, 43, 34, 37, 69, 173, 364, 485, 464, 438, 469, 520, 548, 561, 610,
                            666, 677, 625, 503, 413, 346, 279, 203, 134,
                          ],
                          [
                            71, 43, 34, 37, 69, 173, 364, 485, 464, 438, 469, 520, 548, 561, 610,
                            666, 677, 625, 503, 413, 346, 279, 203, 134,
                          ],
                          [
                            74, 46, 34, 38, 73, 180, 382, 509, 487, 458, 491, 545, 576, 587, 640,
                            698, 710, 654, 528, 433, 362, 292, 213, 141,
                          ],
                          [
                            130, 88, 57, 40, 45, 78, 138, 207, 291, 386, 469, 536, 576, 576, 573,
                            566, 542, 493, 426, 356, 299, 253, 201, 163,
                          ],
                        ],
                        metadata: {
                          bearing: 'E',
                          columns: [
                            '12:00am',
                            '01:00am',
                            '02:00am',
                            '03:00am',
                            '04:00am',
                            '05:00am',
                            '06:00am',
                            '07:00am',
                            '08:00am',
                            '09:00am',
                            '10:00am',
                            '11:00am',
                            '12:00pm',
                            '01:00pm',
                            '02:00pm',
                            '03:00pm',
                            '04:00pm',
                            '05:00pm',
                            '06:00pm',
                            '07:00pm',
                            '08:00pm',
                            '09:00pm',
                            '10:00pm',
                            '11:00pm',
                          ],
                          name: 'East 6th Street',
                          rows: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
                          segment_id: '1595369411',
                          state: 'Texas',
                        },
                        roadsegment: {
                          coordinates: [
                            [-97.7350156, 30.265904199999994],
                            [-97.7349238, 30.2658816],
                            [-97.7346688, 30.265802199999996],
                            [-97.7345332, 30.265769000000006],
                            [-97.734409, 30.265727999999996],
                            [-97.734314, 30.265693999999996],
                            [-97.734165, 30.265642000000014],
                          ],
                          type: 'LineString',
                        },
                        stats: { aadt: 8318 },
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(VehicleTrafficCountsforRoadSegmentSchema)),
            },
          },
          description: '',
          headers: {
            Connection: { schema: { default: 'keep-alive', type: 'string' } },
            'Content-Encoding': { schema: { default: 'gzip', type: 'string' } },
            'Content-Length': { schema: { default: '826', type: 'string' } },
            Date: { schema: { default: 'Fri, 26 Jun 2020 01:49:02 GMT', type: 'string' } },
            Server: { schema: { default: 'RapidAPI-1.1.15', type: 'string' } },
            Vary: { schema: { default: 'Accept-Encoding', type: 'string' } },
            Via: { schema: { default: '1.1 google', type: 'string' } },
            'X-RapidAPI-Region': { schema: { default: 'AWS - us-east-1', type: 'string' } },
            'X-RapidAPI-Version': { schema: { default: '1.1.15', type: 'string' } },
            'access-control-allow-credentials': { schema: { default: 'true', type: 'string' } },
            'access-control-allow-origin': { schema: { default: '*', type: 'string' } },
            'access-control-expose-headers': { schema: { default: '', type: 'string' } },
            'cache-control': {
              schema: { default: 'max-age=0, private, must-revalidate', type: 'string' },
            },
          },
        },
      },
      security: [],
      summary: 'Vehicle Traffic Counts for Road Segment',
      tags: ['Traffic Count API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          segment_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-rapidapi-key': Type.String(), 'x-rapidapi-host': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/traffic/roads/nearest/:latitude/:longitude',
    describeRoute({
      deprecated: false,
      description: 'For given latitude and longitude, find `n` nearest road segments',
      operationId: 'FetchNearestRoadSegments',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: {
                  value: {
                    data: {
                      crs: { properties: { name: 'urn:ogc:def:crs:OGC:1.3:CRS84' }, type: 'name' },
                      features: [
                        {
                          geometry: {
                            coordinates: [
                              [-97.735557, 30.261986],
                              [-97.735196, 30.26292],
                              [-97.735011, 30.263339],
                              [-97.734814, 30.263796],
                              [-97.7347722, 30.2638848],
                              [-97.734748, 30.263936],
                              [-97.734723, 30.264008],
                              [-97.734617, 30.26428],
                              [-97.734489, 30.264667],
                              [-97.734447, 30.2648],
                              [-97.734362, 30.26507],
                              [-97.734288, 30.265273],
                              [-97.734177, 30.265612],
                              [-97.734165, 30.265642],
                            ],
                            type: 'LineString',
                          },
                          properties: {
                            bearing: 'N',
                            roadname: 'North Interstate Highway 35 Service Road',
                            segment_id: '1595171804',
                            state: 'Texas',
                          },
                          type: 'Feature',
                        },
                      ],
                      type: 'FeatureCollection',
                    },
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(SearchRoadSegmentsSchema)),
            },
          },
          description: '',
          headers: {
            Connection: { schema: { default: 'keep-alive', type: 'string' } },
            'Content-Encoding': { schema: { default: 'gzip', type: 'string' } },
            'Content-Length': { schema: { default: '351', type: 'string' } },
            Date: { schema: { default: 'Fri, 26 Jun 2020 01:46:53 GMT', type: 'string' } },
            Server: { schema: { default: 'RapidAPI-1.1.15', type: 'string' } },
            Vary: { schema: { default: 'Accept-Encoding', type: 'string' } },
            Via: { schema: { default: '1.1 google', type: 'string' } },
            'X-RapidAPI-Region': { schema: { default: 'AWS - us-east-1', type: 'string' } },
            'X-RapidAPI-Version': { schema: { default: '1.1.15', type: 'string' } },
            'access-control-allow-credentials': { schema: { default: 'true', type: 'string' } },
            'access-control-allow-origin': { schema: { default: '*', type: 'string' } },
            'access-control-expose-headers': { schema: { default: '', type: 'string' } },
            'cache-control': {
              schema: { default: 'max-age=0, private, must-revalidate', type: 'string' },
            },
          },
        },
      },
      security: [],
      summary: 'Fetch Nearest Road Segments',
      tags: ['Traffic Count API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          latitude: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          longitude: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          n: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-rapidapi-key': Type.String(), 'x-rapidapi-host': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
