import { resolver } from 'hono-openapi'
import { type } from 'arktype'

export const AuthHeaderParamsSchema = resolver(type('string'))
export const ExternalSkuNameParamParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown')
      .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
      .to('string[]'),
  ),
)
export const FromDateParamParamsSchema = resolver(type('string'))
export const HydrateParamParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown').pipe(
      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
      type("'integrator' | 'lineItems' | 'trackingNumbers.carrier'").array(),
    ),
  ),
)
export const LimitParamParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 1 & number.integer <= 200'),
)
export const MerchantParamParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown').pipe(
      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
      type(
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ).array(),
    ),
  ),
)
export const PageParamParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 1'),
)
export const ToDateParamParamsSchema = resolver(type('string'))
export const WarehouseParamParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown').pipe(
      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
      type(
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ).array(),
    ),
  ),
)

export const ApiKeySecurityScheme = {
  description: '',
  in: 'header',
  name: 'x-api-key',
  type: 'apiKey',
}
export const FdcAuthSecurityScheme = {
  flows: {
    implicit: {
      authorizationUrl: 'https://api.fulfillment.com/v2/oauth/authorize',
      scopes: { oms: 'read & write access' },
    },
    password: {
      refreshUrl: 'https://api.fulfillment.com/v2/oauth/access_token',
      scopes: { oms: 'read & write access' },
      tokenUrl: 'https://api.fulfillment.com/v2/oauth/access_token',
    },
  },
  type: 'oauth2',
}
