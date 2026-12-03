import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ErrorSchema,
  DomainResponseSchema,
  DomainDeleteSchema,
  DomainsResponseSchema,
  DomainsSchema,
} from '../components'

export const domainsHandler = new Hono()
  .get(
    '/domains/:domain_id',
    describeRoute({
      operationId: 'domain_get',
      summary: 'Retrieve a domain',
      description: 'Retrieve details for a single domain.',
      tags: ['URL Shortener'],
      responses: {
        '200': {
          description: 'Returns domain related details.',
          content: { 'application/json': { schema: resolver(DomainResponseSchema) } },
        },
        default: {
          description: 'Error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ domain_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/domains/:domain_id',
    describeRoute({
      operationId: 'domain_delete',
      summary: 'Delete a Domain',
      description:
        'Delete a registered domain. This operation can only be performed if all associated links with the domain are deleted.',
      tags: ['URL Shortener'],
      responses: {
        '200': {
          description: 'Returns the deleted link object.',
          content: { 'application/json': { schema: resolver(DomainDeleteSchema) } },
        },
        default: {
          description: 'Error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ domain_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains',
    describeRoute({
      operationId: 'domain_list',
      summary: 'List all domains',
      description: 'Retrieve a list of all created domains.',
      tags: ['URL Shortener'],
      responses: {
        '200': {
          description: 'Returns a list of all domains.',
          content: { 'application/json': { schema: resolver(DomainsResponseSchema) } },
        },
        default: {
          description: 'Error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        'before/after': z
          .intersection(
            z.object({
              before: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                })
                .exactOptional(),
              after: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                })
                .exactOptional(),
            }),
            z.union([z.any(), z.any()]),
          )
          .exactOptional(),
        status: z.enum(['configured', 'not_configured']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains',
    describeRoute({
      operationId: 'domain_create',
      summary: 'Create Domain',
      description: 'Add a new custom domain that can be used to create custom links.',
      tags: ['URL Shortener'],
      responses: {
        '200': {
          description: 'Returns a domain object with details.',
          content: { 'application/json': { schema: resolver(DomainResponseSchema) } },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': {
              schema: resolver(ErrorSchema),
              example: {
                error: { code: 'invalid', message: 'domain is required', status_code: 422 },
              },
            },
          },
        },
      },
    }),
    validator('json', DomainsSchema),
    validator('form', DomainsSchema),
    (c) => { throw new Error('Not implemented') },
  )
