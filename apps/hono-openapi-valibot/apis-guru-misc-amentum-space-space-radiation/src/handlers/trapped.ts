import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { FluxSchema } from '../components'

export const trappedHandler = new Hono()
  .get(
    '/trapped/flux_mean',
    describeRoute({
      description: 'at given coordinates and date-time.\n',
      operationId: 'app.api.endpoints.TrappedRadiation.calculate_flux_mean',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                energies: {
                  data: [
                    0.04, 0.07, 0.1, 0.25, 0.5, 0.75, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6,
                    6.5, 7, 8.5, 10,
                  ],
                  units: 'MeV',
                },
                flux: {
                  data: [
                    854635898.3161561, 564685905.5669771, 178490117.91626602, 47643571.94054352,
                    12254101.813260391, 4549350.837767644, 1803653.1511005901, 654692.4848865604,
                    207898.83220077943, 64091.642036893325, 21119.72803543081, 7526.08326415376,
                    2847.94993909225, 1117.8011168229402, 490.68560475708034, 269.114292404757,
                    177.84563745629936, 128.22793816827138, 78.49896611035479, 43.74101815451732,
                    30.335272788461896,
                  ],
                  units: '/cm^2/s/MeV',
                },
              },
              schema: resolver(FluxSchema),
            },
          },
          description: 'Successful flux calculation',
        },
      },
      summary: 'Calculate mean particle flux\n',
      tags: ['trapped'],
    }),
    validator(
      'query',
      v.object({
        model: v.pipe(
          v.picklist(['AE9', 'AP9', 'SPME', 'SPMH', 'SPMHE', 'SPMO']),
          v.metadata({ examples: ['AE9'] }),
        ),
        coord_sys: v.pipe(v.picklist(['GDZ', 'GEO', 'GEI']), v.metadata({ examples: ['GEI'] })),
        coord_units: v.pipe(v.picklist(['KM', 'RE']), v.metadata({ examples: ['KM'] })),
        coord1: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [3216.6] }),
        ),
        coord2: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [35426] }),
        ),
        coord3: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [603.4] }),
        ),
        year: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [2017] }),
        ),
        month: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
        day: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
        hour: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: ['0'] }),
        ),
        minute: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: ['0'] }),
        ),
        second: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: ['0'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/trapped/flux_percentile',
    describeRoute({
      description: 'at given coordinates and date-time.\n',
      operationId: 'app.api.endpoints.TrappedRadiation.calculate_flux_percentile',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                energies: {
                  data: [
                    0.04, 0.07, 0.1, 0.25, 0.5, 0.75, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6,
                    6.5, 7, 8.5, 10,
                  ],
                  units: 'MeV',
                },
                flux: {
                  data: [
                    448667784.4812672, 322139086.68134594, 116785893.33177781, 32665389.706181422,
                    7991547.299112285, 2586068.6893010717, 839339.9184292991, 251004.07802610364,
                    69547.20063526293, 19974.510921688125, 6379.793949894077, 2089.794228005704,
                    779.5936616445822, 313.1551441702104, 141.5097428322324, 71.78622535090953,
                    40.65088904584258, 25.06786549513947, 12.794710202598523, 5.620209093649994,
                    3.319852121012902,
                  ],
                  units: '/cm^2/s/MeV',
                },
              },
              schema: resolver(FluxSchema),
            },
          },
          description: 'Successful flux calculation',
        },
      },
      summary: 'Calculate percentile particle flux\n',
      tags: ['trapped'],
    }),
    validator(
      'query',
      v.object({
        model: v.pipe(
          v.picklist(['AE9', 'AP9', 'SPME', 'SPMH', 'SPMHE', 'SPMO']),
          v.metadata({ examples: ['AE9'] }),
        ),
        coord_sys: v.pipe(v.picklist(['GDZ', 'GEO', 'GEI']), v.metadata({ examples: ['GEI'] })),
        coord_units: v.pipe(v.picklist(['KM', 'RE']), v.metadata({ examples: ['KM'] })),
        coord1: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [3216.6] }),
        ),
        coord2: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [35426] }),
        ),
        coord3: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [603.4] }),
        ),
        year: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [2017] }),
        ),
        month: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
        day: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
        hour: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: ['0'] }),
        ),
        minute: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: ['0'] }),
        ),
        second: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: ['0'] }),
        ),
        percentile: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [50] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
