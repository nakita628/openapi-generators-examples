import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NiResponseAsyncSchema,
  NiResponseJsonAdvancedRoamingUnknownSchema,
  NiResponseJsonAdvancedSyncSchema,
  NiResponseXmlAdvancedSchema,
} from '../components'

export const advancedHandler = new Hono()
  .get(
    '/advanced/async/:format',
    describeRoute({
      description:
        'Provides [advanced number insight](/number-insight/overview#basic-standard-and-advanced-apis) number information **asynchronously** using the URL specified in the `callback` parameter.  recommends asynchronous use of the Number Insight Advanced API, to avoid timeouts.\n\nNote that this endpoint also supports `POST` requests.\n',
      operationId: 'getNumberInsightAsync',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(NiResponseAsyncSchema) },
            'text/xml': { schema: resolver(NiResponseAsyncSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Advanced Number Insight (async)',
    }),
    validator('param', type({ format: "'json' | 'xml'" })),
    validator(
      'query',
      type({
        callback: 'string',
        number: type('string').and(/^[0-9-+\(\)\s]*$/),
        'country?': type('string').and(/[A-Z]{2}/),
        'cnam?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ip?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/advanced/:format',
    describeRoute({
      description:
        'Provides [advanced number insight](/number-insight/overview#basic-standard-and-advanced-apis) information about a number synchronously, in the same way that the basic and standard endpoints do.\n\nVonage recommends accessing the Advanced API **asynchronously** using the `/advanced/async` endpoint, to avoid timeouts.\n\nNote that this endpoint also supports `POST` requests.\n',
      operationId: 'getNumberInsightAdvanced',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(NiResponseJsonAdvancedSyncSchema).or(
                  NiResponseJsonAdvancedRoamingUnknownSchema,
                ),
              ),
            },
            'text/xml': { schema: resolver(NiResponseXmlAdvancedSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Advanced Number Insight (sync)',
    }),
    validator('param', type({ format: "'json' | 'xml'" })),
    validator(
      'query',
      type({
        'real_time_data?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        number: type('string').and(/^[0-9-+\(\)\s]*$/),
        'country?': type('string').and(/[A-Z]{2}/),
        'cnam?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ip?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
