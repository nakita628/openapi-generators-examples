import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const globalpageloadHandler = new Hono().get(
  '/globalpageload',
  describeRoute({
    description: 'Gets page load performance from a specified geography\n',
    operationId: 'globalpageload',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  Code: Schema.optionalKey(Schema.String),
                  Contents: Schema.optionalKey(Schema.String),
                  Credits: Schema.optionalKey(Schema.String),
                  Origin: Schema.optionalKey(Schema.String),
                  PageResponseStatus: Schema.optionalKey(Schema.String),
                  Seconds: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
          },
        },
        description: 'Page load performance measurement response',
      },
      '400': { description: 'bad request - insufficient parameters' },
      '402': { description: 'credits exhausted' },
      '403': { description: 'invalid license API key' },
      '404': { description: 'origin or url note found' },
      '405': { description: 'method not allowed' },
      '500': { description: 'internal server error' },
    },
    summary:
      'Gets page load (or an API call) performance from a specified global geography such as Paris, Tokyo, Virginia, Mumbai, Frankfurt, London, Seoul, California, Sao Paolo, and many more.',
    tags: ['Page Load Performance Time'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ license: Schema.String, origin: Schema.String, url: Schema.String }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
