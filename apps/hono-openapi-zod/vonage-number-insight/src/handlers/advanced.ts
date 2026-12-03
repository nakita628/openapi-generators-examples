import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
            'application/json': { schema: resolver(z.xor([NiResponseAsyncSchema])) },
            'text/xml': { schema: resolver(NiResponseAsyncSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Advanced Number Insight (async)',
    }),
    validator('param', z.object({ format: z.enum(['json', 'xml']) })),
    validator(
      'query',
      z.object({
        callback: z.string(),
        number: z.string().regex(/^[0-9-+\(\)\s]*$/),
        country: z
          .string()
          .regex(/[A-Z]{2}/)
          .exactOptional(),
        cnam: z.stringbool().default(false).exactOptional(),
        ip: z.string().exactOptional(),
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
                z.xor([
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
    validator('param', z.object({ format: z.enum(['json', 'xml']) })),
    validator(
      'query',
      z.object({
        real_time_data: z.stringbool().exactOptional(),
        number: z.string().regex(/^[0-9-+\(\)\s]*$/),
        country: z
          .string()
          .regex(/[A-Z]{2}/)
          .exactOptional(),
        cnam: z.stringbool().default(false).exactOptional(),
        ip: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
