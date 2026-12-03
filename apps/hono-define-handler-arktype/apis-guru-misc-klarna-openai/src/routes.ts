import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ProductSchema = type({
  'attributes?': 'string[]',
  'name?': 'string',
  'price?': 'string',
  'url?': 'string',
})

export type Product = typeof ProductSchema.infer

export const ProductResponseSchema = type({ 'products?': type(ProductSchema).array() })

export type ProductResponse = typeof ProductResponseSchema.infer

export const getPublicOpenaiV0ProductsHandler = defineHandler({
  query: {
    '~standard': type({
      q: 'string',
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'budget?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ProductResponseSchema['~standard'] },
})
