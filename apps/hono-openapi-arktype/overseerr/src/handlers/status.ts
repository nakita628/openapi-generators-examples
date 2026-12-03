import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const statusHandler = new Hono()
  .get(
    '/status',
    describeRoute({
      summary: 'Get Overseerr status',
      description: 'Returns the current Overseerr status in a JSON object.',
      security: [],
      tags: ['public'],
      responses: {
        '200': {
          description: 'Returned status',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'version?': 'string',
                  'commitTag?': 'string',
                  'updateAvailable?': 'boolean',
                  'commitsBehind?': 'number',
                  'restartRequired?': 'boolean',
                }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status/appdata',
    describeRoute({
      summary: 'Get application data volume status',
      description:
        'For Docker installs, returns whether or not the volume mount was configured properly. Always returns true for non-Docker installs.',
      security: [],
      tags: ['public'],
      responses: {
        '200': {
          description: 'Application data volume status and path',
          content: {
            'application/json': {
              schema: resolver(type({ 'appData?': 'boolean', 'appDataPath?': 'string' })),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
