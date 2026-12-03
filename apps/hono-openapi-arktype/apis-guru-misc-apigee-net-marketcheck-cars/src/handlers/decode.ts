import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator(
      'param',
      type({
        vin: type('string').narrow(
          (data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'),
        ),
      }),
    ),
    validator('query', type({ 'api_key?': 'string' })),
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
    validator(
      'param',
      type({
        vin: type('string').narrow(
          (data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'),
        ),
      }),
    ),
    validator(
      'query',
      type({
        'api_key?': 'string',
        'include_generic?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'force_decode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    validator(
      'param',
      type({
        vin: type('string').narrow(
          (data, ctx) => [...data].length >= 17 || ctx.mustBe('at least 17 characters'),
        ),
      }),
    ),
    validator('query', type({ 'api_key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
