import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const nrlmsise00Handler = new Hono().get(
  '/nrlmsise00',
  describeRoute({
    description: 'at specified conditions.\n',
    operationId: 'app.api.endpoints.NRLMSISE00.sample_atmosphere',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: {
              Ar_density: { units: '/m3', value: 345221344 },
              H_density: { units: '/m3', value: 846266302464 },
              He_density: { units: '/m3', value: 14137357762560 },
              N2_density: { units: '/m3', value: 7370196910080 },
              N_density: { units: '/m3', value: 424038367232 },
              O2_density: { units: '/m3', value: 285386670080 },
              O_density: { units: '/m3', value: 160525593870336 },
              anomalous_O_density: { units: '/m3', value: 2940371.25 },
              ap: { value: 3 },
              at_alt_temp: { units: 'K', value: 590.3972778320312 },
              exospheric_temp: { units: 'K', value: 590.4319458007812 },
              f107: { units: 'sfu', value: 70 },
              f107a: { units: 'sfu', value: 69.35802469135803 },
              total_mass_density: { units: 'kg/m3', value: 4.7264410267533474e-12 },
            },
            schema: resolver(
              type({
                'Ar_density?': type({ 'units?': 'string', 'value?': 'number' }),
                'H_density?': type({ 'units?': 'string', 'value?': 'number' }),
                'He_density?': type({ 'units?': 'string', 'value?': 'number' }),
                'N2_density?': type({ 'units?': 'string', 'value?': 'number' }),
                'N_density?': type({ 'units?': 'string', 'value?': 'number' }),
                'O2_density?': type({ 'units?': 'string', 'value?': 'number' }),
                'O_density?': type({ 'units?': 'string', 'value?': 'number' }),
                'anomalous_O_density?': type({ 'units?': 'string', 'value?': 'number' }),
                'ap?': type({ 'value?': 'number' }),
                'at_alt_temp?': type({ 'units?': 'string', 'value?': 'number' }),
                'exospheric_temp?': type({ 'units?': 'string', 'value?': 'number' }),
                'f107?': type({ 'units?': 'string', 'value?': 'number' }),
                'f107a?': type({ 'units?': 'string', 'value?': 'number' }),
                'total_mass_density?': type({ 'units?': 'string', 'value?': 'number' }),
              }),
            ),
          },
        },
        description: 'Successful atmospheric density calculation',
      },
    },
    summary: 'Compute atmospheric composition, density, and temperatures\n',
    tags: ['nrlmsise00'],
  }),
  validator(
    'query',
    type({
      year: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      month: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      day: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      altitude: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      geodetic_latitude: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      geodetic_longitude: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      utc: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'f107a?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'f107?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'ap?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
