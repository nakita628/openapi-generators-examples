import { t } from 'elysia'

export const _400ResponseSchema = t.Object({
  status_code: t.Integer({ maximum: 9007199254740991, example: 400 }),
  error: t.String({ example: 'Bad Request' }),
  message: t.String({ example: 'Backend did not understand your request.' }),
})

export const _403ResponseSchema = t.Object({
  status_code: t.Integer({ maximum: 9007199254740991, example: 403 }),
  error: t.String({ example: 'Forbidden' }),
  message: t.String({ example: 'Invalid project token.' }),
})

export const _404ResponseSchema = t.Object({
  status_code: t.Integer({ maximum: 9007199254740991, example: 404 }),
  error: t.String({ example: 'Not Found' }),
  message: t.String({ example: 'The requested component has not been found.' }),
})

export const _418ResponseSchema = t.Object({
  status_code: t.Integer({ maximum: 9007199254740991, example: 418 }),
  error: t.String({ example: 'Requested Banned' }),
  message: t.String({ example: 'IP has been auto-banned for flooding.' }),
})

export const _425ResponseSchema = t.Object({
  status_code: t.Integer({ maximum: 9007199254740991, example: 425 }),
  error: t.String({ example: 'Mempool Full' }),
  message: t.String({ example: 'Mempool is full, please try resubmitting again later.' }),
})

export const _429ResponseSchema = t.Object({
  status_code: t.Integer({ maximum: 9007199254740991, example: 429 }),
  error: t.String({ example: 'Project Over Limit' }),
  message: t.String({ example: 'Usage is over limit.' }),
})

export const _500ResponseSchema = t.Object({
  status_code: t.Integer({ maximum: 9007199254740991, example: 500 }),
  error: t.String({ example: 'Internal Server Error' }),
  message: t.String({ example: 'An unexpected response was received from the backend.' }),
})

export const _4252ResponseSchema = t.Object({
  status_code: t.Integer({ maximum: 9007199254740991, example: 425 }),
  error: t.String({ example: 'Pin Queue Full' }),
  message: t.String({
    example: 'Your pin queue is currently full, please try pinning again later.',
  }),
})
