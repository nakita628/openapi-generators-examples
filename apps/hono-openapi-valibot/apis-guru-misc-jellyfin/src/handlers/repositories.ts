import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { RepositoryInfoSchema } from '../components'

export const repositoriesHandler = new Hono()
  .get(
    '/Repositories',
    describeRoute({
      operationId: 'GetRepositories',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(RepositoryInfoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(v.array(RepositoryInfoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(v.array(RepositoryInfoSchema)),
            },
          },
          description: 'Package repositories returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets all package repositories.',
      tags: ['Package'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Repositories',
    describeRoute({
      operationId: 'SetRepositories',
      responses: {
        '204': { description: 'Package repositories saved.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Sets the enabled and existing package repositories.',
      tags: ['Package'],
    }),
    validator(
      'json',
      v.pipe(
        v.nullable(v.array(RepositoryInfoSchema)),
        v.description('The list of package repositories.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
