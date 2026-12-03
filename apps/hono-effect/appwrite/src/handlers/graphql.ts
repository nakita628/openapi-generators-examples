import { Hono } from 'hono'

export const graphqlHandler = new Hono()
  .post('/graphql', (c) => { throw new Error('Not implemented') })
  .post('/graphql/mutation', (c) => { throw new Error('Not implemented') })
