import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { RepositoryInfoSchema } from '../components'

export const repositoriesHandler = new Hono()
  .get(
    '/Repositories',
    describeRoute({
      operationId: 'GetRepositories',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(RepositoryInfoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(RepositoryInfoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(RepositoryInfoSchema)),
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
      z
        .array(RepositoryInfoSchema)
        .nullable()
        .meta({ description: 'The list of package repositories.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
