import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          role: UsageAttributionTypeRoleEnumSchema,
          search_term: v.pipe(v.string(), v.metadata({ examples: ['team'] })),
        }),
      ),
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
    validator('param', v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['team'] })) })),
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
    validator('param', v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['team'] })) })),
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
    validator('param', v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['team'] })) })),
    (c) => { throw new Error('Not implemented') },
  )
