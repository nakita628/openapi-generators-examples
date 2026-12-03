import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ vin: z.string().min(10) })),
    validator('query', z.object({ api_key: z.string().exactOptional() })),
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
    validator('param', z.object({ vin: z.string().min(10) })),
    validator(
      'query',
      z.object({
        api_key: z.string().exactOptional(),
        include_generic: z.stringbool().default(false).exactOptional(),
        force_decode: z.stringbool().default(false).exactOptional(),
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
    validator('param', z.object({ vin: z.string().min(17) })),
    validator('query', z.object({ api_key: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
