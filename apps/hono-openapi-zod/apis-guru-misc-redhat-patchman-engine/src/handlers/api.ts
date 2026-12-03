import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ControllersAdvisoriesResponseSchema,
  ControllersAdvisoriesSystemsResponseSchema,
  ControllersAdvisoryDetailResponseSchema,
  ControllersAdvisoryInlineItemSchema,
  ControllersAdvisorySystemsResponseSchema,
  ControllersPackageDetailResponseSchema,
  ControllersPackageItemSchema,
  ControllersPackageSystemItemSchema,
  ControllersPackageSystemsResponseSchema,
  ControllersPackageVersionsResponseSchema,
  ControllersPackagesResponseSchema,
  ControllersSystemAdvisoriesDBLookupSchema,
  ControllersSystemAdvisoriesResponseSchema,
  ControllersSystemDetailResponseSchema,
  ControllersSystemInlineItemSchema,
  ControllersSystemPackageInlineSchema,
  ControllersSystemPackageResponseSchema,
  ControllersSystemsAdvisoriesRequestSchema,
  ControllersSystemsAdvisoriesResponseSchema,
  ControllersSystemsResponseSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/patch/v1/advisories',
    describeRoute({
      description: 'Show me all applicable advisories for all my systems',
      operationId: 'listAdvisories',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ControllersAdvisoriesResponseSchema) },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Show me all applicable advisories for all my systems',
    }),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z
          .enum(['id', 'name', 'advisory_type', 'synopsis', 'public_date', 'applicable_systems'])
          .exactOptional(),
        search: z.string().exactOptional(),
        'filter[id]': z.string().exactOptional(),
        'filter[description]': z.string().exactOptional(),
        'filter[public_date]': z.string().exactOptional(),
        'filter[synopsis]': z.string().exactOptional(),
        'filter[advisory_type]': z.string().exactOptional(),
        'filter[severity]': z.string().exactOptional(),
        'filter[applicable_systems]': z.string().exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[system_profile][sap_system]': z.string().exactOptional(),
        'filter[system_profile][sap_sids][in]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/advisories/:advisory_id',
    describeRoute({
      description: 'Show me details an advisory by given advisory name',
      operationId: 'detailAdvisory',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ControllersAdvisoryDetailResponseSchema) },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Show me details an advisory by given advisory name',
    }),
    validator('param', z.object({ advisory_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/advisories/:advisory_id/systems',
    describeRoute({
      description: 'Show me systems on which the given advisory is applicable',
      operationId: 'listAdvisorySystems',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ControllersAdvisorySystemsResponseSchema) },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Show me systems on which the given advisory is applicable',
    }),
    validator('param', z.object({ advisory_id: z.string() })),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z
          .enum([
            'id',
            'display_name',
            'last_evaluation',
            'last_upload',
            'rhsa_count',
            'rhba_count',
            'rhea_count',
            'other_count',
            'stale',
          ])
          .exactOptional(),
        search: z.string().exactOptional(),
        'filter[id]': z.string().exactOptional(),
        'filter[insights_id]': z.string().exactOptional(),
        'filter[display_name]': z.string().exactOptional(),
        'filter[last_evaluation]': z.string().exactOptional(),
        'filter[last_upload]': z.string().exactOptional(),
        'filter[rhsa_count]': z.string().exactOptional(),
        'filter[rhba_count]': z.string().exactOptional(),
        'filter[rhea_count]': z.string().exactOptional(),
        'filter[other_count]': z.string().exactOptional(),
        'filter[stale]': z.string().exactOptional(),
        'filter[stale_timestamp]': z.string().exactOptional(),
        'filter[stale_warning_timestamp]': z.string().exactOptional(),
        'filter[culled_timestamp]': z.string().exactOptional(),
        'filter[created]': z.string().exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[system_profile][sap_system]': z.string().exactOptional(),
        'filter[system_profile][sap_sids][in]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/export/advisories',
    describeRoute({
      description: 'Export applicable advisories for all my systems',
      operationId: 'exportAdvisories',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(ControllersAdvisoryInlineItemSchema)) },
            'text/csv': { schema: resolver(z.array(ControllersAdvisoryInlineItemSchema)) },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Export applicable advisories for all my systems',
    }),
    validator(
      'query',
      z.object({
        search: z.string().exactOptional(),
        'filter[id]': z.string().exactOptional(),
        'filter[description]': z.string().exactOptional(),
        'filter[public_date]': z.string().exactOptional(),
        'filter[synopsis]': z.string().exactOptional(),
        'filter[advisory_type]': z.string().exactOptional(),
        'filter[severity]': z.string().exactOptional(),
        'filter[applicable_systems]': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/export/advisories/:advisory_id/systems',
    describeRoute({
      description: 'Export systems for my account',
      operationId: 'exportAdvisorySystems',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(ControllersSystemInlineItemSchema)) },
            'text/csv': { schema: resolver(z.array(ControllersSystemInlineItemSchema)) },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Export systems for my account',
    }),
    validator('param', z.object({ advisory_id: z.string() })),
    validator(
      'query',
      z.object({
        search: z.string().exactOptional(),
        'filter[id]': z.string().exactOptional(),
        'filter[display_name]': z.string().exactOptional(),
        'filter[last_evaluation]': z.string().exactOptional(),
        'filter[last_upload]': z.string().exactOptional(),
        'filter[rhsa_count]': z.string().exactOptional(),
        'filter[rhba_count]': z.string().exactOptional(),
        'filter[rhea_count]': z.string().exactOptional(),
        'filter[other_count]': z.string().exactOptional(),
        'filter[stale]': z.string().exactOptional(),
        'filter[packages_installed]': z.string().exactOptional(),
        'filter[packages_updatable]': z.string().exactOptional(),
        'filter[system_profile][sap_system]': z.string().exactOptional(),
        'filter[system_profile][sap_sids][in]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/export/packages',
    describeRoute({
      description: 'Show me all installed packages across my systems',
      operationId: 'exportPackages',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(ControllersPackageItemSchema)) },
            'text/csv': { schema: resolver(z.array(ControllersPackageItemSchema)) },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Show me all installed packages across my systems',
    }),
    validator(
      'query',
      z.object({
        sort: z.enum(['id', 'name', 'systems_installed', 'systems_updatable']).exactOptional(),
        search: z.string().exactOptional(),
        'filter[name]': z.string().exactOptional(),
        'filter[systems_installed]': z.string().exactOptional(),
        'filter[systems_updatable]': z.string().exactOptional(),
        'filter[summary]': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/export/packages/:package_name/systems',
    describeRoute({
      description: 'Show me all my systems which have a package installed',
      operationId: 'exportPackageSystems',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(ControllersPackageSystemItemSchema)) },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Show me all my systems which have a package installed',
    }),
    validator('param', z.object({ package_name: z.string() })),
    validator(
      'query',
      z.object({
        'filter[system_profile][sap_system]': z.string().exactOptional(),
        'filter[system_profile][sap_sids][in]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/export/systems',
    describeRoute({
      description: 'Export systems for my account',
      operationId: 'exportSystems',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(ControllersSystemInlineItemSchema)) },
            'text/csv': { schema: resolver(z.array(ControllersSystemInlineItemSchema)) },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Export systems for my account',
    }),
    validator(
      'query',
      z.object({
        search: z.string().exactOptional(),
        'filter[id]': z.string().exactOptional(),
        'filter[display_name]': z.string().exactOptional(),
        'filter[last_evaluation]': z.string().exactOptional(),
        'filter[last_upload]': z.string().exactOptional(),
        'filter[rhsa_count]': z.string().exactOptional(),
        'filter[rhba_count]': z.string().exactOptional(),
        'filter[rhea_count]': z.string().exactOptional(),
        'filter[other_count]': z.string().exactOptional(),
        'filter[stale]': z.string().exactOptional(),
        'filter[packages_installed]': z.string().exactOptional(),
        'filter[packages_updatable]': z.string().exactOptional(),
        'filter[system_profile][sap_system]': z.string().exactOptional(),
        'filter[system_profile][sap_sids][in]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/export/systems/:inventory_id/advisories',
    describeRoute({
      description: 'Export applicable advisories for all my systems',
      operationId: 'exportSystemAdvisories',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.array(ControllersSystemAdvisoriesDBLookupSchema)),
            },
            'text/csv': { schema: resolver(z.array(ControllersSystemAdvisoriesDBLookupSchema)) },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Export applicable advisories for all my systems',
    }),
    validator('param', z.object({ inventory_id: z.string() })),
    validator(
      'query',
      z.object({
        search: z.string().exactOptional(),
        'filter[id]': z.string().exactOptional(),
        'filter[description]': z.string().exactOptional(),
        'filter[public_date]': z.string().exactOptional(),
        'filter[synopsis]': z.string().exactOptional(),
        'filter[advisory_type]': z.string().exactOptional(),
        'filter[severity]': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/export/systems/:inventory_id/packages',
    describeRoute({
      description: 'Show me details about a system packages by given inventory id',
      operationId: 'exportSystemPackages',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(ControllersSystemPackageInlineSchema)) },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Show me details about a system packages by given inventory id',
    }),
    validator('param', z.object({ inventory_id: z.string() })),
    validator(
      'query',
      z.object({
        search: z.string().exactOptional(),
        'filter[name]': z.string().exactOptional(),
        'filter[description]': z.string().exactOptional(),
        'filter[evra]': z.string().exactOptional(),
        'filter[summary]': z.string().exactOptional(),
        'filter[updatable]': z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/packages/',
    describeRoute({
      description: 'Show me all installed packages across my systems',
      operationId: 'listPackages',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ControllersPackagesResponseSchema) } },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Show me all installed packages across my systems',
    }),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.enum(['id', 'name', 'systems_installed', 'systems_updatable']).exactOptional(),
        search: z.string().exactOptional(),
        'filter[name]': z.string().exactOptional(),
        'filter[systems_installed]': z.string().exactOptional(),
        'filter[systems_updatable]': z.string().exactOptional(),
        'filter[summary]': z.string().exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[system_profile][sap_system]': z.string().exactOptional(),
        'filter[system_profile][sap_sids][in]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/packages/:package_name',
    describeRoute({
      description: 'Show me metadata of selected package',
      operationId: 'LatestPackage',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ControllersPackageDetailResponseSchema) },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Show me metadata of selected package',
    }),
    validator('param', z.object({ package_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/packages/:package_name/systems',
    describeRoute({
      description: 'Show me all my systems which have a package installed',
      operationId: 'packageSystems',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ControllersPackageSystemsResponseSchema) },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Show me all my systems which have a package installed',
    }),
    validator('param', z.object({ package_name: z.string() })),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[system_profile][sap_system]': z.string().exactOptional(),
        'filter[system_profile][sap_sids][in]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/packages/:package_name/versions',
    describeRoute({
      description: 'Show me all package versions installed on some system',
      operationId: 'packageVersions',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ControllersPackageVersionsResponseSchema) },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Show me all package versions installed on some system',
    }),
    validator('param', z.object({ package_name: z.string() })),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/systems',
    describeRoute({
      description: 'Show me all my systems',
      operationId: 'listSystems',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ControllersSystemsResponseSchema) } },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Show me all my systems',
    }),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z
          .enum([
            'id',
            'display_name',
            'last_evaluation',
            'last_upload',
            'rhsa_count',
            'rhba_count',
            'rhea_count',
            'other_count',
            'stale',
            'packages_installed',
            'packages_updatable',
          ])
          .exactOptional(),
        search: z.string().exactOptional(),
        'filter[insights_id]': z.string().exactOptional(),
        'filter[id]': z.string().exactOptional(),
        'filter[display_name]': z.string().exactOptional(),
        'filter[last_evaluation]': z.string().exactOptional(),
        'filter[last_upload]': z.string().exactOptional(),
        'filter[rhsa_count]': z.string().exactOptional(),
        'filter[rhba_count]': z.string().exactOptional(),
        'filter[rhea_count]': z.string().exactOptional(),
        'filter[other_count]': z.string().exactOptional(),
        'filter[stale]': z.string().exactOptional(),
        'filter[packages_installed]': z.string().exactOptional(),
        'filter[packages_updatable]': z.string().exactOptional(),
        'filter[stale_timestamp]': z.string().exactOptional(),
        'filter[stale_warning_timestamp]': z.string().exactOptional(),
        'filter[culled_timestamp]': z.string().exactOptional(),
        'filter[created]': z.string().exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[system_profile][sap_system]': z.string().exactOptional(),
        'filter[system_profile][sap_sids][in]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/systems/:inventory_id',
    describeRoute({
      description: 'Show me details about a system by given inventory id',
      operationId: 'detailSystem',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ControllersSystemDetailResponseSchema) },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Show me details about a system by given inventory id',
    }),
    validator('param', z.object({ inventory_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/patch/v1/systems/:inventory_id',
    describeRoute({
      description: 'Delete system by inventory id',
      operationId: 'deletesystem',
      responses: { '200': { content: {}, description: 'Ok' } },
      security: [{ RhIdentity: [] }],
      summary: 'Delete system by inventory id',
    }),
    validator('param', z.object({ inventory_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/systems/:inventory_id/advisories',
    describeRoute({
      description: 'Show me advisories for a system by given inventory id',
      operationId: 'listSystemAdvisories',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ControllersSystemAdvisoriesResponseSchema) },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Show me advisories for a system by given inventory id',
    }),
    validator('param', z.object({ inventory_id: z.string() })),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.enum(['id', 'name', 'type', 'synopsis', 'public_date']).exactOptional(),
        search: z.string().exactOptional(),
        'filter[id]': z.string().exactOptional(),
        'filter[description]': z.string().exactOptional(),
        'filter[public_date]': z.string().exactOptional(),
        'filter[synopsis]': z.string().exactOptional(),
        'filter[advisory_type]': z.string().exactOptional(),
        'filter[severity]': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/systems/:inventory_id/packages',
    describeRoute({
      description: 'Show me details about a system packages by given inventory id',
      operationId: 'systemPackages',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ControllersSystemPackageResponseSchema) },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Show me details about a system packages by given inventory id',
    }),
    validator('param', z.object({ inventory_id: z.string() })),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        'filter[name]': z.string().exactOptional(),
        'filter[description]': z.string().exactOptional(),
        'filter[evra]': z.string().exactOptional(),
        'filter[summary]': z.string().exactOptional(),
        'filter[updatable]': z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/patch/v1/views/advisories/systems',
    describeRoute({
      description: 'View advisory-system pairs for selected systems and advisories',
      operationId: 'viewAdvisoriesSystems',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ControllersAdvisoriesSystemsResponseSchema) },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'View advisory-system pairs for selected systems and advisories',
    }),
    validator('json', ControllersSystemsAdvisoriesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/patch/v1/views/systems/advisories',
    describeRoute({
      description: 'View system-advisory pairs for selected systems and advisories',
      operationId: 'viewSystemsAdvisories',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ControllersSystemsAdvisoriesResponseSchema) },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'View system-advisory pairs for selected systems and advisories',
    }),
    validator('json', ControllersSystemsAdvisoriesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
