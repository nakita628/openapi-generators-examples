import { Elysia } from 'elysia'
import { RootModel } from './model'

export const root = new Elysia().post('/', ({ body }) => { throw new Error('Not implemented') }, {
  body: RootModel.postBody,
  response: { 200: RootModel.postResponse200 },
  detail: {
    tags: [],
    description:
      'This operation has a `requestBody` with a `readOnly` and a `writeOnly` property, as well as a response with the same. `writeOnly` properties should show up in the form and `readOnly` properties should show up in response examples.',
    operationId: 'post',
  },
})
