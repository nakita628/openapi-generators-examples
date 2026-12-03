import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CreateALimitParametersSchema,
  ErrorSchema,
  LimitSchema,
  LimitListSchema,
  UpdateALimitParametersSchema,
} from '../components'

export const limitsHandler = new Hono()
  .get(
    '/limits',
    describeRoute({
      operationId: 'list_limits',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LimitListSchema) } },
          description: 'Limit List',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'List Limits',
    }),
    validator(
      'query',
      z.object({
        cursor: z
          .string()
          .meta({ description: 'Return the page of entries after this one.' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .meta({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          })
          .exactOptional(),
        model_id: z
          .string()
          .min(1)
          .max(200)
          .meta({ description: 'The model to retrieve limits for.' })
          .exactOptional(),
        status: z
          .string()
          .min(1)
          .max(200)
          .meta({ description: 'The status to retrieve limits for.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/limits',
    describeRoute({
      operationId: 'create_a_limit',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LimitSchema) } },
          description: 'Limit',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Create a Limit',
    }),
    validator('json', CreateALimitParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/limits/:limit_id',
    describeRoute({
      operationId: 'retrieve_a_limit',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LimitSchema) } },
          description: 'Limit',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Retrieve a Limit',
    }),
    validator(
      'param',
      z.object({
        limit_id: z.string().meta({ description: 'The identifier of the Limit to retrieve.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/limits/:limit_id',
    describeRoute({
      operationId: 'update_a_limit',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LimitSchema) } },
          description: 'Limit',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Update a Limit',
    }),
    validator(
      'param',
      z.object({ limit_id: z.string().meta({ description: 'The limit to update.' }) }),
    ),
    validator('json', UpdateALimitParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
