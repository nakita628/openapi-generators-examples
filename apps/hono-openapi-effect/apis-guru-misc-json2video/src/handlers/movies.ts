import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { MovieSchema } from '../components'

export const moviesHandler = new Hono()
  .get(
    '/movies',
    describeRoute({
      description:
        'Get the status any of your movies by passing your project ID in the <code>project</code> query parameter. You can get your project ID from the response of the POST request.',
      operationId: 'getMovies',
      responses: { '200': { description: 'Ok' } },
      summary: 'Get the status of your movies',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/movies',
    describeRoute({
      description: 'Submit a new movie rendering job.',
      operationId: 'newMovie',
      responses: { '200': { description: 'Added' } },
      summary: 'Create a new movie',
    }),
    validator('json', Schema.toStandardSchemaV1(MovieSchema)),
    (c) => { throw new Error('Not implemented') },
  )
