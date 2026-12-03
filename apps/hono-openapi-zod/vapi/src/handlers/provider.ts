import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ProviderResourceSchema, ProviderResourcePaginatedResponseSchema } from '../components'

export const providerHandler = new Hono()
  .get(
    '/provider/:provider/:resourceName',
    describeRoute({
      operationId: 'ProviderResourceController_getProviderResourcesPaginated',
      summary: 'List Provider Resources',
      responses: {
        '200': {
          description: 'List of provider resources',
          content: {
            'application/json': { schema: resolver(ProviderResourcePaginatedResponseSchema) },
          },
        },
      },
      tags: ['Provider Resources'],
      security: [{ bearer: [] }],
    }),
    validator(
      'param',
      z.object({
        provider: z.enum(['cartesia', '11labs']),
        resourceName: z.literal('pronunciation-dictionary'),
      }),
    ),
    validator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        resourceId: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
        sortBy: z.enum(['createdAt', 'duration', 'cost']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(1000),
          )
          .exactOptional(),
        createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/provider/:provider/:resourceName',
    describeRoute({
      operationId: 'ProviderResourceController_createProviderResource',
      summary: 'Create Provider Resource',
      responses: {
        '201': {
          description: 'Successfully created provider resource',
          content: { 'application/json': { schema: resolver(ProviderResourceSchema) } },
        },
      },
      tags: ['Provider Resources'],
      security: [{ bearer: [] }],
    }),
    validator(
      'param',
      z.object({
        provider: z.enum(['cartesia', '11labs']),
        resourceName: z.literal('pronunciation-dictionary'),
      }),
    ),
    validator('header', z.object({ 'content-type': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/provider/:provider/:resourceName/:id',
    describeRoute({
      operationId: 'ProviderResourceController_getProviderResource',
      summary: 'Get Provider Resource',
      responses: {
        '200': {
          description: 'Successfully retrieved provider resource',
          content: { 'application/json': { schema: resolver(ProviderResourceSchema) } },
        },
        '404': { description: 'Provider resource not found' },
      },
      tags: ['Provider Resources'],
      security: [{ bearer: [] }],
    }),
    validator(
      'param',
      z.object({
        provider: z.enum(['cartesia', '11labs']),
        resourceName: z.literal('pronunciation-dictionary'),
        id: z.uuid(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/provider/:provider/:resourceName/:id',
    describeRoute({
      operationId: 'ProviderResourceController_deleteProviderResource',
      summary: 'Delete Provider Resource',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(ProviderResourceSchema) } },
        },
        '404': { description: 'Provider resource not found' },
      },
      tags: ['Provider Resources'],
      security: [{ bearer: [] }],
    }),
    validator(
      'param',
      z.object({
        provider: z.enum(['cartesia', '11labs']),
        resourceName: z.literal('pronunciation-dictionary'),
        id: z.uuid(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/provider/:provider/:resourceName/:id',
    describeRoute({
      operationId: 'ProviderResourceController_updateProviderResource',
      summary: 'Update Provider Resource',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(ProviderResourceSchema) } },
        },
        '404': { description: 'Provider resource not found' },
      },
      tags: ['Provider Resources'],
      security: [{ bearer: [] }],
    }),
    validator(
      'param',
      z.object({
        provider: z.enum(['cartesia', '11labs']),
        resourceName: z.literal('pronunciation-dictionary'),
        id: z.uuid(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
