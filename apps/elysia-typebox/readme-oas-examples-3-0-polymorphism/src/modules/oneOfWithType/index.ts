import { Elysia, t } from 'elysia'
import { OneOfWithTypeModel } from './model'

export const oneOfWithType = new Elysia().post('/one-of-with-type', ({ body }) => { throw new Error('Not implemented') }, {
  body: OneOfWithTypeModel.postOneOfWithTypeBody,
  response: { 204: t.Void() },
  detail: {
    tags: [],
    summary: 'One Of With Type',
    description:
      "OneOf's with a top level type parameter should not render that type outside of their options",
    operationId: 'postOneOfWithType',
  },
})
