import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            'application/json': { schema: resolver(v.union([NiResponseAsyncSchema])) },
            'text/xml': { schema: resolver(NiResponseAsyncSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Advanced Number Insight (async)',
    }),
    validator('param', v.object({ format: v.picklist(['json', 'xml']) })),
    validator(
      'query',
      v.object({
        callback: v.string(),
        number: v.pipe(v.string(), v.regex(/^[0-9-+\(\)\s]*$/)),
        country: v.optional(v.pipe(v.string(), v.regex(/[A-Z]{2}/))),
        cnam: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        ip: v.optional(v.string()),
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
                v.union([
                  NiResponseJsonAdvancedSyncSchema,
                  NiResponseJsonAdvancedRoamingUnknownSchema,
                ]),
              ),
            },
            'text/xml': { schema: resolver(NiResponseXmlAdvancedSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Advanced Number Insight (sync)',
    }),
    validator('param', v.object({ format: v.picklist(['json', 'xml']) })),
    validator(
      'query',
      v.object({
        real_time_data: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        number: v.pipe(v.string(), v.regex(/^[0-9-+\(\)\s]*$/)),
        country: v.optional(v.pipe(v.string(), v.regex(/[A-Z]{2}/))),
        cnam: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        ip: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
