import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InstallIDSchema,
  LicenseSchema,
  LicenseRequestSchema,
  LicenseSummarySchema,
  LicenseUserCountsSchema,
  PaginatedLicenseListSchema,
  PatchedLicenseRequestSchema,
  UsedBySchema,
  GenericErrorResponseResponse,
  ValidationErrorResponseResponse,
} from '../components'

export const enterpriseHandler = new Hono()
  .get(
    '/enterprise/license/',
    describeRoute({
      operationId: 'enterprise_license_list',
      description: 'License Viewset',
      tags: ['enterprise'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedLicenseListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/enterprise/license/',
    describeRoute({
      operationId: 'enterprise_license_create',
      description: 'License Viewset',
      tags: ['enterprise'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(LicenseSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', LicenseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprise/license/:license_uuid/',
    describeRoute({
      operationId: 'enterprise_license_retrieve',
      description: 'License Viewset',
      tags: ['enterprise'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LicenseSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ license_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/enterprise/license/:license_uuid/',
    describeRoute({
      operationId: 'enterprise_license_update',
      description: 'License Viewset',
      tags: ['enterprise'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LicenseSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ license_uuid: z.uuid() })),
    validator('json', LicenseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/enterprise/license/:license_uuid/',
    describeRoute({
      operationId: 'enterprise_license_destroy',
      description: 'License Viewset',
      tags: ['enterprise'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ license_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/enterprise/license/:license_uuid/',
    describeRoute({
      operationId: 'enterprise_license_partial_update',
      description: 'License Viewset',
      tags: ['enterprise'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LicenseSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ license_uuid: z.uuid() })),
    validator('json', PatchedLicenseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprise/license/:license_uuid/used_by/',
    describeRoute({
      operationId: 'enterprise_license_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['enterprise'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ license_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprise/license/install_id/',
    describeRoute({
      operationId: 'enterprise_license_install_id_retrieve',
      description: 'Get install_id',
      tags: ['enterprise'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InstallIDSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprise/license/summary/',
    describeRoute({
      operationId: 'enterprise_license_summary_retrieve',
      description: 'Get the total license status',
      tags: ['enterprise'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LicenseSummarySchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('query', z.object({ cached: z.stringbool().default(true).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprise/license/user_counts/',
    describeRoute({
      operationId: 'enterprise_license_user_counts_retrieve',
      description:
        'Get active user totals and counts for relative or absolute date ranges.\n\nAt least one positive relative count step or a complete absolute range is required.\nRelative and absolute ranges may be combined. Range starts are inclusive and ends are\nexclusive. Counts include currently active, non-anonymous accounts.',
      tags: ['enterprise'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LicenseUserCountsSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        count_steps: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().min(1)).max(20),
          )
          .exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
