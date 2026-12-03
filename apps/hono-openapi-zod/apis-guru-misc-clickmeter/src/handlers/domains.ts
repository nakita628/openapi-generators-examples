import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ApiCoreDtoDomainsDomainSchema,
  ApiCoreResponsesCountResponceSchema,
  ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
  ApiCoreResponsesEntityUriSystemInt64Schema,
} from '../components'

export const domainsHandler = new Hono()
  .get(
    '/domains',
    describeRoute({
      deprecated: false,
      operationId: 'Domains_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
              ),
            },
            'text/json': {
              schema: resolver(
                ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
              ),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Retrieve a list of domains',
      tags: ['Domains'],
    }),
    validator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        type: z.enum(['system', 'go', 'personal', 'dedicated']).default('system').exactOptional(),
        name: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains',
    describeRoute({
      deprecated: false,
      operationId: 'Domains_Put',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ApiCoreResponsesEntityUriSystemInt64Schema) },
            'application/xml': { schema: resolver(ApiCoreResponsesEntityUriSystemInt64Schema) },
            'text/json': { schema: resolver(ApiCoreResponsesEntityUriSystemInt64Schema) },
            'text/xml': { schema: resolver(ApiCoreResponsesEntityUriSystemInt64Schema) },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Create a domain',
      tags: ['Domains'],
    }),
    validator('json', ApiCoreDtoDomainsDomainSchema),
    validator(
      'form',
      z.object({
        custom404: z.string().exactOptional(),
        customHomepage: z.string().exactOptional(),
        id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        name: z.string().exactOptional(),
        type: z.enum(['System', 'Go', 'Dedicated', 'Personal']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/count',
    describeRoute({
      deprecated: false,
      operationId: 'Domains_Count',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ApiCoreResponsesCountResponceSchema) },
            'application/xml': { schema: resolver(ApiCoreResponsesCountResponceSchema) },
            'text/json': { schema: resolver(ApiCoreResponsesCountResponceSchema) },
            'text/xml': { schema: resolver(ApiCoreResponsesCountResponceSchema) },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Retrieve count of domains',
      tags: ['Domains'],
    }),
    validator(
      'query',
      z.object({
        type: z.enum(['system', 'go', 'personal', 'dedicated']).default('system').exactOptional(),
        name: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:id',
    describeRoute({
      deprecated: false,
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ApiCoreDtoDomainsDomainSchema) },
            'application/xml': { schema: resolver(ApiCoreDtoDomainsDomainSchema) },
            'text/json': { schema: resolver(ApiCoreDtoDomainsDomainSchema) },
            'text/xml': { schema: resolver(ApiCoreDtoDomainsDomainSchema) },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get a domain',
      tags: ['Domains'],
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/:id',
    describeRoute({
      deprecated: false,
      operationId: 'Domains_Update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ApiCoreResponsesEntityUriSystemInt64Schema) },
            'application/xml': { schema: resolver(ApiCoreResponsesEntityUriSystemInt64Schema) },
            'text/json': { schema: resolver(ApiCoreResponsesEntityUriSystemInt64Schema) },
            'text/xml': { schema: resolver(ApiCoreResponsesEntityUriSystemInt64Schema) },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Update a domain',
      tags: ['Domains'],
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    validator('json', ApiCoreDtoDomainsDomainSchema),
    validator(
      'form',
      z.object({
        custom404: z.string().exactOptional(),
        customHomepage: z.string().exactOptional(),
        id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        name: z.string().exactOptional(),
        type: z.enum(['System', 'Go', 'Dedicated', 'Personal']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/domains/:id',
    describeRoute({
      deprecated: false,
      operationId: 'Domains_Delete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ApiCoreResponsesEntityUriSystemInt64Schema) },
            'application/xml': { schema: resolver(ApiCoreResponsesEntityUriSystemInt64Schema) },
            'text/json': { schema: resolver(ApiCoreResponsesEntityUriSystemInt64Schema) },
            'text/xml': { schema: resolver(ApiCoreResponsesEntityUriSystemInt64Schema) },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Delete a domain',
      tags: ['Domains'],
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
