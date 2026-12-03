import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    version: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['1.0.0'] }),
                    ),
                    commitTag: Schema.optionalKey(Schema.String),
                    updateAvailable: Schema.optionalKey(Schema.Boolean),
                    commitsBehind: Schema.optionalKey(Schema.Number),
                    restartRequired: Schema.optionalKey(Schema.Boolean),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    appData: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                    ),
                    appDataPath: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['/app/config'] }),
                    ),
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
