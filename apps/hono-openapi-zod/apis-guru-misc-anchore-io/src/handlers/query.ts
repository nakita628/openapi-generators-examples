import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        name: z.string(),
        package_type: z.string().exactOptional(),
        version: z.string().exactOptional(),
        page: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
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
      z.object({
        vulnerability_id: z.string(),
        namespace: z.string().exactOptional(),
        affected_package: z.string().exactOptional(),
        severity: z
          .enum(['Unknown', 'Negligible', 'Low', 'Medium', 'High', 'Critical'])
          .exactOptional(),
        vendor_only: z.stringbool().default(true).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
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
      z.object({
        id: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        affected_package: z.string().exactOptional(),
        affected_package_version: z.string().exactOptional(),
        page: z.string().default('1').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        namespace: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
