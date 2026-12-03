import { Elysia } from 'elysia'
import { RestMethodFlickrTestEchoModel } from './model'

export const restMethodFlickrTestEcho = new Elysia().get(
  '/rest?method=flickr.test.echo',
  ({ query }) => { throw new Error('Not implemented') },
  {
    query: RestMethodFlickrTestEchoModel.echoQuery,
    response: { 200: RestMethodFlickrTestEchoModel.echoResponse200 },
    detail: {
      tags: ['Public'],
      description: 'Echos the input parameters back in the response',
      operationId: 'echo',
    },
  },
)
