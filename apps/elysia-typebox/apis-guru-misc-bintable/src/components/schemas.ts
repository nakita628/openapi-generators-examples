import { t } from 'elysia'

export const ResponseItemSchema = t.Object({
  data: t.Object({}),
  message: t.String({ example: 'SUCCESS' }),
  result: t.Integer({ maximum: 9007199254740991, example: 200 }),
})
