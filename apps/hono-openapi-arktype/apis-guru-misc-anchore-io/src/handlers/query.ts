import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        name: 'string',
        'package_type?': 'string',
        'version?': 'string',
        'page?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'x-anchore-account?': 'string' })),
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
      type({
        vulnerability_id: 'string',
        'namespace?': 'string',
        'affected_package?': 'string',
        'severity?': "'Unknown' | 'Negligible' | 'Low' | 'Medium' | 'High' | 'Critical'",
        'vendor_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'x-anchore-account?': 'string' })),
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
      type({
        id: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'affected_package?': 'string',
        'affected_package_version?': 'string',
        'page?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'namespace?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
