import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  UsageAttributionTypeRoleEnumSchema,
  UsageAttributionTypesPaginatedSchema,
  UsageAttributionTypeCreateInputSchema,
  UsageAttributionTypeSchema,
  UsageAttributionTypeUpdateInputSchema,
  UnauthorizedResponse,
  ForbiddenResponse,
  BadRequestResponse,
  UnprocessableEntityResponse,
  NotFoundResponse,
} from '../components'

export const usageAttributionTypesHandler = new Hono()
  .get(
    '/usage_attribution_types',
    describeRoute({
      tags: ['usage_attribution_types'],
      summary: 'List all usage attribution types',
      description: 'This endpoint retrieves all the usage attribution types of the organization.',
      operationId: 'findAllUsageAttributionTypes',
      responses: {
        '200': {
          description: 'List of usage attribution types',
          content: {
            'application/json': { schema: resolver(UsageAttributionTypesPaginatedSchema) },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        role: UsageAttributionTypeRoleEnumSchema.exactOptional(),
        search_term: z
          .string()
          .meta({ examples: ['team'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/usage_attribution_types',
    describeRoute({
      tags: ['usage_attribution_types'],
      summary: 'Create a usage attribution type',
      description:
        'This endpoint creates a usage attribution type. A usage attribution type is a level of the account tree that usage can be attributed to, based on the keys of the event properties.',
      operationId: 'createUsageAttributionType',
      responses: {
        '200': {
          description: 'Usage attribution type created',
          content: { 'application/json': { schema: resolver(UsageAttributionTypeSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('json', UsageAttributionTypeCreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/usage_attribution_types/:code',
    describeRoute({
      tags: ['usage_attribution_types'],
      summary: 'Retrieve a usage attribution type',
      description: 'This endpoint retrieves an existing usage attribution type by its code.',
      operationId: 'findUsageAttributionType',
      responses: {
        '200': {
          description: 'Usage attribution type',
          content: { 'application/json': { schema: resolver(UsageAttributionTypeSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', z.object({ code: z.string().meta({ examples: ['team'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/usage_attribution_types/:code',
    describeRoute({
      tags: ['usage_attribution_types'],
      summary: 'Update a usage attribution type',
      description:
        'This endpoint updates an existing usage attribution type. Only the fields present in the payload are updated. Once usage is attributed to the type, only its `name`, `description` and `attribution_keys` can be changed.',
      operationId: 'updateUsageAttributionType',
      responses: {
        '200': {
          description: 'Usage attribution type updated',
          content: { 'application/json': { schema: resolver(UsageAttributionTypeSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', z.object({ code: z.string().meta({ examples: ['team'] }) })),
    validator('json', UsageAttributionTypeUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/usage_attribution_types/:code',
    describeRoute({
      tags: ['usage_attribution_types'],
      summary: 'Delete a usage attribution type',
      description:
        'This endpoint deletes an existing usage attribution type, along with the attribution values recorded for it. Its children are kept.',
      operationId: 'destroyUsageAttributionType',
      responses: {
        '200': {
          description: 'Usage attribution type deleted',
          content: { 'application/json': { schema: resolver(UsageAttributionTypeSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', z.object({ code: z.string().meta({ examples: ['team'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
