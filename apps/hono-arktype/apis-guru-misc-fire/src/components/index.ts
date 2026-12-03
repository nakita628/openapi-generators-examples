import { type } from 'arktype'

export const LimitParamParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer <= 200')
export const OffsetParamParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const OrderByParamParamsSchema = type("'DATE'")
export const OrderParamParamsSchema = type("'ASC' | 'DESC'")

export const BearerAuthSecurityScheme = {
  bearerFormat: 'API Access Token',
  scheme: 'bearer',
  type: 'http',
}

export const UnauthorisedErrorResponse = { description: 'Access Token is Invalid or missing' }
