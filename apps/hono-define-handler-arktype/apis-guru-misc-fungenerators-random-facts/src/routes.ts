import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const XFungeneratorsApiSecretSecurityScheme = {
  in: 'header',
  name: 'X-Fungenerators-Api-Secret',
  type: 'apiKey',
}

export const getFactHandler = defineHandler({
  query: { '~standard': type({ 'id?': 'string' })['~standard'] },
})

export const putFactHandler = defineHandler({
  query: {
    '~standard': type({
      fact: 'string',
      category: 'string',
      subcategory: 'string',
      tags: 'string',
    })['~standard'],
  },
})

export const deleteFactHandler = defineHandler({
  query: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getFactCategoriesHandler = defineHandler({
  query: {
    '~standard': type({
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getFactFodHandler = defineHandler({
  query: { '~standard': type({ 'category?': 'string' })['~standard'] },
})

export const getFactFodCategoriesHandler = defineHandler({})

export const getFactNumbersHandler = defineHandler({
  query: {
    '~standard': type({
      number: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getFactOnthisdayBornHandler = defineHandler({
  query: { '~standard': type({ 'month?': 'string', 'day?': 'string' })['~standard'] },
})

export const getFactOnthisdayDiedHandler = defineHandler({
  query: { '~standard': type({ 'month?': 'string', 'day?': 'string' })['~standard'] },
})

export const getFactOnthisdayEventHandler = defineHandler({
  query: { '~standard': type({ 'month?': 'string', 'day?': 'string' })['~standard'] },
})

export const getFactRandomHandler = defineHandler({
  query: { '~standard': type({ 'category?': 'string', 'subcategory?': 'string' })['~standard'] },
})

export const getFactSearchHandler = defineHandler({
  query: {
    '~standard': type({ 'query?': 'string', 'category?': 'string', 'subcategory?': 'string' })[
      '~standard'
    ],
  },
})
