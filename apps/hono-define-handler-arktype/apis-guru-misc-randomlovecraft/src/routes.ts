import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const BookSchema = type({ 'id?': 'string', 'name?': 'string', 'year?': 'string' })

export type Book = typeof BookSchema.infer

export const SentenceSchema = type({ 'book?': BookSchema, 'id?': 'string', 'sentence?': 'string' })

export type Sentence = typeof SentenceSchema.infer

export const getBooksHandler = defineHandler({
  response: { '~standard': type({ 'data?': type(BookSchema).array() })['~standard'] },
})

export const getBooksIdSentencesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 100'),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(SentenceSchema).array() })['~standard'] },
})

export const getSentencesHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 100'),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(SentenceSchema).array() })['~standard'] },
})

export const getSentencesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': type({ 'data?': SentenceSchema })['~standard'] },
})
