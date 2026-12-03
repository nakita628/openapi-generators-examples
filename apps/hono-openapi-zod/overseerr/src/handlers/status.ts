import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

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
                z.object({
                  version: z
                    .string()
                    .meta({ examples: ['1.0.0'] })
                    .exactOptional(),
                  commitTag: z.string().exactOptional(),
                  updateAvailable: z.boolean().exactOptional(),
                  commitsBehind: z.number().exactOptional(),
                  restartRequired: z.boolean().exactOptional(),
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
              schema: resolver(
                z.object({
                  appData: z
                    .boolean()
                    .meta({ examples: [true] })
                    .exactOptional(),
                  appDataPath: z
                    .string()
                    .meta({ examples: ['/app/config'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
