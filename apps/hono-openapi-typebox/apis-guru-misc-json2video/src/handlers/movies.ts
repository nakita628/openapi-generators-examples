import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { MovieSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
    validator('json', toStandardSchemaV1(MovieSchema)),
    (c) => { throw new Error('Not implemented') },
  )
