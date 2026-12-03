import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const wamIpeHandler = new Hono().get(
  '/wam-ipe',
  describeRoute({
    description:
      'at a given position and time on 42-48 hour forecast horizon (10 minute resolution). NOTE: latitudes outside the interval (-90,90) are clipped to the endpoints; longitudes outside (0,360) are wrapped.   \n',
    operationId: 'app.api_wfs.endpoints.WFS.get_values',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'N2_density?': type({ 'units?': 'string', 'value?': 'number' }).describe(
                  'Molecular nitrogen density in (/m3).\n',
                ),
                'O2_density?': type({ 'units?': 'string', 'value?': 'number' }).describe(
                  'Moleculary oxygen density in (/m3).\n',
                ),
                'O_density?': type({ 'units?': 'string', 'value?': 'number' }).describe(
                  'Oxygen atomic density in (/m3).\n',
                ),
                'eastward_wind_neutral?': type({ 'units?': 'string', 'value?': 'number' }).describe(
                  'Easterly component of neutral wind velocity in (m/s).\n',
                ),
                'northward_wind_neutral?': type({
                  'units?': 'string',
                  'value?': 'number',
                }).describe('Northerly component of neutral wind velocity in (m/s).\n'),
                'point?': type({
                  'altitude?': 'number',
                  'latitude?': 'number',
                  'longitude?': 'number',
                }).describe('The given point in the request.'),
                'temp_neutral?': type({ 'units?': 'string', 'value?': 'number' }).describe(
                  'Temperature of the atmosphere in (K).\n',
                ),
                'total_mass_density?': type({ 'units?': 'string', 'value?': 'number' }).describe(
                  'Total mass density (kg/m3).\n',
                ),
                'upward_wind_neutral?': type({ 'units?': 'string', 'value?': 'number' }).describe(
                  'Upward component of neutral wind velocity in (m/s).\n',
                ),
              }),
            ),
          },
        },
        description: 'Successful wam-ipe calculation',
      },
    },
    summary: 'Forecast winds, ion and molecular densities, and temperatures in the atmosphere\n',
    tags: ['wam-ipe'],
  }),
  validator(
    'query',
    type({
      latitude: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      longitude: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      altitude: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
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
      hour: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      minute: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
