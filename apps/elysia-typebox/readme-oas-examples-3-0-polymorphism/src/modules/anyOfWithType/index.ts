import { Elysia, t } from 'elysia'
import { AnyOfWithTypeModel } from './model'

export const anyOfWithType = new Elysia().post('/any-of-with-type', ({ body }) => { throw new Error('Not implemented') }, {
  body: AnyOfWithTypeModel.postAnyOfWithTypeBody,
  response: { 204: t.Void() },
  detail: {
    tags: [],
    summary: 'anyOf With Type',
    description:
      "AnyOf's with a top level type parameter should not render that type outside of their options",
    operationId: 'postAnyOfWithType',
  },
})
