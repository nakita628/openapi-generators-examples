import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ApiErrorResponseSchema,
  PaginatedImageListSchema,
  PaginatedVulnerabilityListSchema,
  PaginatedVulnerableImageListSchema,
} from '../components'

export const queryHandler = new Hono()
  .get(
    '/query/images/by_package',
    describeRoute({
      description: 'Filterable query interface to search for images containing specified package',
      operationId: 'query_images_by_package',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedImageListSchema) } },
          description: 'Image listing',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Bad filter parameters',
        },
      },
      summary: 'List of images containing given package',
      tags: ['Query'],
    }),
    validator(
      'query',
      v.object({
        name: v.string(),
        package_type: v.optional(v.string()),
        version: v.optional(v.string()),
        page: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/query/images/by_vulnerability',
    describeRoute({
      description:
        'Returns a listing of images and their respective packages vulnerable to the given vulnerability ID',
      operationId: 'query_images_by_vulnerability',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedVulnerableImageListSchema) } },
          description: 'Image lookup success',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Invalid filter parameters',
        },
      },
      summary: 'List images vulnerable to the specific vulnerability ID.',
      tags: ['Query'],
    }),
    validator(
      'query',
      v.object({
        vulnerability_id: v.string(),
        namespace: v.optional(v.string()),
        affected_package: v.optional(v.string()),
        severity: v.optional(
          v.picklist(['Unknown', 'Negligible', 'Low', 'Medium', 'High', 'Critical']),
        ),
        vendor_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/query/vulnerabilities',
    describeRoute({
      description:
        'List (w/filters) vulnerability records known by the system, with affected packages information if present',
      operationId: 'query_vulnerabilities',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedVulnerabilityListSchema) } },
          description: 'Vulnerability listing paginated',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Invalid filter parameters',
        },
      },
      summary: 'Listing information about given vulnerability',
      tags: ['Query'],
    }),
    validator(
      'query',
      v.object({
        id: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        affected_package: v.optional(v.string()),
        affected_package_version: v.optional(v.string()),
        page: v.optional(v.string(), '1'),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        namespace: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
