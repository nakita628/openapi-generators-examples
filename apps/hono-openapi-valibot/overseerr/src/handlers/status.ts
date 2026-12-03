import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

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
                v.partial(
                  v.object({
                    version: v.pipe(v.string(), v.metadata({ examples: ['1.0.0'] })),
                    commitTag: v.string(),
                    updateAvailable: v.boolean(),
                    commitsBehind: v.number(),
                    restartRequired: v.boolean(),
                  }),
                ),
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
              schema: resolver(
                v.partial(
                  v.object({
                    appData: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                    appDataPath: v.pipe(v.string(), v.metadata({ examples: ['/app/config'] })),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
