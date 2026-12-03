import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { BuildSchema, ErrorSchema, NeoVINSchema } from '../components'

export const decodeHandler = new Hono()
  .get(
    '/decode/car/epi/:vin/specs',
    describeRoute({
      description:
        "Get the basic information on specifications for a car identified by a valid VIN from EPI's decoder",
      operationId: 'decodeViaEPI',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BuildSchema) } },
          description: 'Basic sepcifications details about the car',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'EPI VIN Decoder',
      tags: ['VIN Decoder API'],
    }),
    validator('param', v.object({ vin: v.pipe(v.string(), v.minCodePoints(10)) })),
    validator('query', v.partial(v.object({ api_key: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/decode/car/neovin/:vin/specs',
    describeRoute({
      description:
        'Get the basic information on specifications for a car identified by a valid VIN from NeoVIN decoder',
      operationId: 'decodeViaNeoVIN',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NeoVINSchema) } },
          description: 'Basic sepcifications details about the car',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'NeoVIN Decoder',
      tags: ['VIN Decoder API'],
    }),
    validator('param', v.object({ vin: v.pipe(v.string(), v.minCodePoints(10)) })),
    validator(
      'query',
      v.object({
        api_key: v.optional(v.string()),
        include_generic: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        force_decode: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/decode/car/:vin/specs',
    describeRoute({
      description:
        'Get the basic information on specifications for a car identified by a valid VIN',
      operationId: 'decode',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BuildSchema) } },
          description: 'Basic sepcifications details about the car',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'VIN Decoder',
      tags: ['VIN Decoder API'],
    }),
    validator('param', v.object({ vin: v.pipe(v.string(), v.minCodePoints(17)) })),
    validator('query', v.partial(v.object({ api_key: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
