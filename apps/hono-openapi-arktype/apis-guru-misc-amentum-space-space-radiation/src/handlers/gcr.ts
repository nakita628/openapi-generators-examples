import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { FluxAtEnergySchema } from '../components'

export const gcrHandler = new Hono().get(
  '/gcr/flux_dlr',
  describeRoute({
    description: 'for the given energy, atomic number, and date.\n',
    operationId: 'app.api.endpoints.GCR.calculate_dlr_flux',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: { flux: { units: '/m^2/s/sr/(MeV/n)', value: 0.006709578488527858 } },
            schema: resolver(FluxAtEnergySchema),
          },
        },
        description: 'Successful flux calculation',
      },
    },
    summary: 'Calculate particle flux \n',
    tags: ['gcr'],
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
      z: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      energy: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
