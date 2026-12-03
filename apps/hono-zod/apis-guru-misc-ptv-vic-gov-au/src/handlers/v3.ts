import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const v3Handler = new Hono()
  .get(
    '/v3/departures/route_type/:route_type/stop/:stop_id',
    sValidator(
      'param',
      z.object({
        route_type: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
        ),
        stop_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        platform_numbers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
        direction_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        gtfs: z.stringbool().exactOptional(),
        date_utc: z.iso.datetime({ offset: true }).exactOptional(),
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        include_cancelled: z.stringbool().exactOptional(),
        look_backwards: z.stringbool().exactOptional(),
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'All',
                'Stop',
                'Route',
                'Run',
                'Direction',
                'Disruption',
                'VehicleDescriptor',
                'VehiclePosition',
                'None',
              ]),
            ),
          )
          .exactOptional(),
        include_geopath: z.stringbool().exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/departures/route_type/:route_type/stop/:stop_id/route/:route_id',
    sValidator(
      'param',
      z.object({
        route_type: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
        ),
        stop_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        route_id: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        direction_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        gtfs: z.stringbool().exactOptional(),
        date_utc: z.iso.datetime({ offset: true }).exactOptional(),
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        include_cancelled: z.stringbool().exactOptional(),
        look_backwards: z.stringbool().exactOptional(),
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'All',
                'Stop',
                'Route',
                'Run',
                'Direction',
                'Disruption',
                'VehicleDescriptor',
                'VehiclePosition',
                'None',
              ]),
            ),
          )
          .exactOptional(),
        include_geopath: z.stringbool().exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/directions/route/:route_id',
    sValidator(
      'param',
      z.object({
        route_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/directions/:direction_id',
    sValidator(
      'param',
      z.object({
        direction_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/directions/:direction_id/route_type/:route_type',
    sValidator(
      'param',
      z.object({
        direction_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        route_type: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/disruptions',
    sValidator(
      'query',
      z.object({
        route_types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
              ),
            ),
          )
          .exactOptional(),
        disruption_modes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([
                  z.literal(1),
                  z.literal(2),
                  z.literal(3),
                  z.literal(4),
                  z.literal(5),
                  z.literal(7),
                  z.literal(8),
                  z.literal(9),
                  z.literal(10),
                  z.literal(11),
                  z.literal(12),
                  z.literal(13),
                  z.literal(14),
                  z.literal(100),
                ]),
              ),
            ),
          )
          .exactOptional(),
        disruption_status: z.enum(['current', 'planned']).exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/disruptions/modes',
    sValidator(
      'query',
      z.object({
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/disruptions/route/:route_id',
    sValidator(
      'param',
      z.object({
        route_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        disruption_status: z.enum(['current', 'planned']).exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/disruptions/route/:route_id/stop/:stop_id',
    sValidator(
      'param',
      z.object({
        route_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        stop_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        disruption_status: z.enum(['current', 'planned']).exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/disruptions/stop/:stop_id',
    sValidator(
      'param',
      z.object({
        stop_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        disruption_status: z.enum(['current', 'planned']).exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/disruptions/:disruption_id',
    sValidator('param', z.object({ disruption_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/fare_estimate/min_zone/:minZone/max_zone/:maxZone',
    sValidator(
      'param',
      z.object({
        minZone: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        maxZone: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        journey_touch_on_utc: z.iso.datetime({ offset: true }).exactOptional(),
        journey_touch_off_utc: z.iso.datetime({ offset: true }).exactOptional(),
        is_journey_in_free_tram_zone: z.stringbool().exactOptional(),
        travelled_route_types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
              ),
            ),
          )
          .exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/outlets',
    sValidator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/outlets/location/:latitude,:longitude',
    sValidator(
      'param',
      z.object({
        latitude: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        ),
        longitude: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        max_distance: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/pattern/run/:run_ref/route_type/:route_type',
    sValidator(
      'param',
      z.object({
        run_ref: z.string(),
        route_type: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        expand: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.enum([
              'All',
              'Stop',
              'Route',
              'Run',
              'Direction',
              'Disruption',
              'VehicleDescriptor',
              'VehiclePosition',
              'None',
            ]),
          ),
        ),
        stop_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        date_utc: z.iso.datetime({ offset: true }).exactOptional(),
        include_skipped_stops: z.stringbool().exactOptional(),
        include_geopath: z.stringbool().exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/route_types',
    sValidator(
      'query',
      z.object({
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/routes',
    sValidator(
      'query',
      z.object({
        route_types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
              ),
            ),
          )
          .exactOptional(),
        route_name: z.string().exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/routes/:route_id',
    sValidator(
      'param',
      z.object({
        route_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        include_geopath: z.stringbool().exactOptional(),
        geopath_utc: z.iso.datetime({ offset: true }).exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/runs/route/:route_id',
    sValidator(
      'param',
      z.object({
        route_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['All', 'VehicleDescriptor', 'VehiclePosition', 'None'])),
          )
          .exactOptional(),
        date_utc: z.iso.datetime({ offset: true }).exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/runs/route/:route_id/route_type/:route_type',
    sValidator(
      'param',
      z.object({
        route_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        route_type: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        expand: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['All', 'VehicleDescriptor', 'VehiclePosition', 'None'])),
        ),
        date_utc: z.iso.datetime({ offset: true }).exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/runs/:run_ref',
    sValidator('param', z.object({ run_ref: z.string() })),
    sValidator(
      'query',
      z.object({
        expand: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['All', 'VehicleDescriptor', 'VehiclePosition', 'None'])),
        ),
        date_utc: z.iso.datetime({ offset: true }).exactOptional(),
        include_geopath: z.stringbool().exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/runs/:run_ref/route_type/:route_type',
    sValidator(
      'param',
      z.object({
        run_ref: z.string(),
        route_type: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        expand: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['All', 'VehicleDescriptor', 'VehiclePosition', 'None'])),
        ),
        date_utc: z.iso.datetime({ offset: true }).exactOptional(),
        include_geopath: z.stringbool().exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/search/:search_term',
    sValidator('param', z.object({ search_term: z.string() })),
    sValidator(
      'query',
      z.object({
        route_types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
              ),
            ),
          )
          .exactOptional(),
        latitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        longitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max_distance: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        include_addresses: z.stringbool().exactOptional(),
        include_outlets: z.stringbool().exactOptional(),
        match_stop_by_suburb: z.stringbool().exactOptional(),
        match_route_by_suburb: z.stringbool().exactOptional(),
        match_stop_by_gtfs_stop_id: z.stringbool().exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/stops/location/:latitude,:longitude',
    sValidator(
      'param',
      z.object({
        latitude: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        ),
        longitude: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        route_types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
              ),
            ),
          )
          .exactOptional(),
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        max_distance: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        stop_disruptions: z.stringbool().exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/stops/route/:route_id/route_type/:route_type',
    sValidator(
      'param',
      z.object({
        route_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        route_type: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        direction_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        stop_disruptions: z.stringbool().exactOptional(),
        include_geopath: z.stringbool().exactOptional(),
        geopath_utc: z.iso.datetime({ offset: true }).exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/stops/:stop_id/route_type/:route_type',
    sValidator(
      'param',
      z.object({
        stop_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        route_type: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        stop_location: z.stringbool().exactOptional(),
        stop_amenities: z.stringbool().exactOptional(),
        stop_accessibility: z.stringbool().exactOptional(),
        stop_contact: z.stringbool().exactOptional(),
        stop_ticket: z.stringbool().exactOptional(),
        gtfs: z.stringbool().exactOptional(),
        stop_staffing: z.stringbool().exactOptional(),
        stop_disruptions: z.stringbool().exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
