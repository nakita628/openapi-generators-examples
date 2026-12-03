import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const wimHandler = new Hono().get(
  '/wim/status',
  describeRoute({
    description:
      'Access to status information of an existing metering change and allocation process.\n',
    operationId: 'wimstatus',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  wim_started: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Starting time of process',
                      jsonSchemaExamples: [1615914297977],
                    }),
                  ),
                  wim_status: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Latest Status',
                      jsonSchemaExamples: ['Erfolgreiche Prüfung'],
                    }),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'Success',
      },
    },
    summary: 'WiM Proess Informtion',
    tags: ['WiM (Wechselprozesse im Messwesen Strom - Status API)'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ vid: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
