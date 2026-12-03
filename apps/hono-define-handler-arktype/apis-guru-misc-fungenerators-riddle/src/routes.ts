import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const XFungeneratorsApiSecretSecurityScheme = {
  in: 'header',
  name: 'X-Fungenerators-Api-Secret',
  type: 'apiKey',
}

export const getRiddleHandler = defineHandler({
  query: { '~standard': type({ 'id?': 'string' })['~standard'] },
})

export const putRiddleHandler = defineHandler({
  query: {
    '~standard': type({ question: 'string', category: 'string', answer: 'string' })['~standard'],
  },
})

export const postRiddleHandler = defineHandler({
  query: {
    '~standard': type({ question: 'string', category: 'string', answer: 'string' })['~standard'],
  },
})

export const deleteRiddleHandler = defineHandler({
  query: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getRiddleRandomHandler = defineHandler({
  query: { '~standard': type({ 'category?': 'string' })['~standard'] },
})

export const getRiddleSearchHandler = defineHandler({
  query: { '~standard': type({ 'query?': 'string', 'category?': 'string' })['~standard'] },
})
