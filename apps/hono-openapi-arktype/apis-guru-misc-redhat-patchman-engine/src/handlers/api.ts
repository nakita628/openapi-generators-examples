import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?':
          "'id' | 'name' | 'advisory_type' | 'synopsis' | 'public_date' | 'applicable_systems'",
        'search?': 'string',
        'filter[id]?': 'string',
        'filter[description]?': 'string',
        'filter[public_date]?': 'string',
        'filter[synopsis]?': 'string',
        'filter[advisory_type]?': 'string',
        'filter[severity]?': 'string',
        'filter[applicable_systems]?': 'string',
        'tags?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[system_profile][sap_system]?': 'string',
        'filter[system_profile][sap_sids][in]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
    validator('param', type({ advisory_id: 'string' })),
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
    validator('param', type({ advisory_id: 'string' })),
    validator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?':
          "'id' | 'display_name' | 'last_evaluation' | 'last_upload' | 'rhsa_count' | 'rhba_count' | 'rhea_count' | 'other_count' | 'stale'",
        'search?': 'string',
        'filter[id]?': 'string',
        'filter[insights_id]?': 'string',
        'filter[display_name]?': 'string',
        'filter[last_evaluation]?': 'string',
        'filter[last_upload]?': 'string',
        'filter[rhsa_count]?': 'string',
        'filter[rhba_count]?': 'string',
        'filter[rhea_count]?': 'string',
        'filter[other_count]?': 'string',
        'filter[stale]?': 'string',
        'filter[stale_timestamp]?': 'string',
        'filter[stale_warning_timestamp]?': 'string',
        'filter[culled_timestamp]?': 'string',
        'filter[created]?': 'string',
        'tags?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[system_profile][sap_system]?': 'string',
        'filter[system_profile][sap_sids][in]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
            'application/json': {
              schema: resolver(type(ControllersAdvisoryInlineItemSchema).array()),
            },
            'text/csv': { schema: resolver(type(ControllersAdvisoryInlineItemSchema).array()) },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Export applicable advisories for all my systems',
    }),
    validator(
      'query',
      type({
        'search?': 'string',
        'filter[id]?': 'string',
        'filter[description]?': 'string',
        'filter[public_date]?': 'string',
        'filter[synopsis]?': 'string',
        'filter[advisory_type]?': 'string',
        'filter[severity]?': 'string',
        'filter[applicable_systems]?': 'string',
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
            'application/json': {
              schema: resolver(type(ControllersSystemInlineItemSchema).array()),
            },
            'text/csv': { schema: resolver(type(ControllersSystemInlineItemSchema).array()) },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Export systems for my account',
    }),
    validator('param', type({ advisory_id: 'string' })),
    validator(
      'query',
      type({
        'search?': 'string',
        'filter[id]?': 'string',
        'filter[display_name]?': 'string',
        'filter[last_evaluation]?': 'string',
        'filter[last_upload]?': 'string',
        'filter[rhsa_count]?': 'string',
        'filter[rhba_count]?': 'string',
        'filter[rhea_count]?': 'string',
        'filter[other_count]?': 'string',
        'filter[stale]?': 'string',
        'filter[packages_installed]?': 'string',
        'filter[packages_updatable]?': 'string',
        'filter[system_profile][sap_system]?': 'string',
        'filter[system_profile][sap_sids][in]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'tags?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
            'application/json': { schema: resolver(type(ControllersPackageItemSchema).array()) },
            'text/csv': { schema: resolver(type(ControllersPackageItemSchema).array()) },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Show me all installed packages across my systems',
    }),
    validator(
      'query',
      type({
        'sort?': "'id' | 'name' | 'systems_installed' | 'systems_updatable'",
        'search?': 'string',
        'filter[name]?': 'string',
        'filter[systems_installed]?': 'string',
        'filter[systems_updatable]?': 'string',
        'filter[summary]?': 'string',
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
            'application/json': {
              schema: resolver(type(ControllersPackageSystemItemSchema).array()),
            },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Show me all my systems which have a package installed',
    }),
    validator('param', type({ package_name: 'string' })),
    validator(
      'query',
      type({
        'filter[system_profile][sap_system]?': 'string',
        'filter[system_profile][sap_sids][in]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'tags?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
            'application/json': {
              schema: resolver(type(ControllersSystemInlineItemSchema).array()),
            },
            'text/csv': { schema: resolver(type(ControllersSystemInlineItemSchema).array()) },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Export systems for my account',
    }),
    validator(
      'query',
      type({
        'search?': 'string',
        'filter[id]?': 'string',
        'filter[display_name]?': 'string',
        'filter[last_evaluation]?': 'string',
        'filter[last_upload]?': 'string',
        'filter[rhsa_count]?': 'string',
        'filter[rhba_count]?': 'string',
        'filter[rhea_count]?': 'string',
        'filter[other_count]?': 'string',
        'filter[stale]?': 'string',
        'filter[packages_installed]?': 'string',
        'filter[packages_updatable]?': 'string',
        'filter[system_profile][sap_system]?': 'string',
        'filter[system_profile][sap_sids][in]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'tags?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
              schema: resolver(type(ControllersSystemAdvisoriesDBLookupSchema).array()),
            },
            'text/csv': {
              schema: resolver(type(ControllersSystemAdvisoriesDBLookupSchema).array()),
            },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Export applicable advisories for all my systems',
    }),
    validator('param', type({ inventory_id: 'string' })),
    validator(
      'query',
      type({
        'search?': 'string',
        'filter[id]?': 'string',
        'filter[description]?': 'string',
        'filter[public_date]?': 'string',
        'filter[synopsis]?': 'string',
        'filter[advisory_type]?': 'string',
        'filter[severity]?': 'string',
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
            'application/json': {
              schema: resolver(type(ControllersSystemPackageInlineSchema).array()),
            },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Show me details about a system packages by given inventory id',
    }),
    validator('param', type({ inventory_id: 'string' })),
    validator(
      'query',
      type({
        'search?': 'string',
        'filter[name]?': 'string',
        'filter[description]?': 'string',
        'filter[evra]?': 'string',
        'filter[summary]?': 'string',
        'filter[updatable]?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': "'id' | 'name' | 'systems_installed' | 'systems_updatable'",
        'search?': 'string',
        'filter[name]?': 'string',
        'filter[systems_installed]?': 'string',
        'filter[systems_updatable]?': 'string',
        'filter[summary]?': 'string',
        'tags?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[system_profile][sap_system]?': 'string',
        'filter[system_profile][sap_sids][in]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
    validator('param', type({ package_name: 'string' })),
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
    validator('param', type({ package_name: 'string' })),
    validator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'tags?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[system_profile][sap_system]?': 'string',
        'filter[system_profile][sap_sids][in]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
    validator('param', type({ package_name: 'string' })),
    validator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?':
          "'id' | 'display_name' | 'last_evaluation' | 'last_upload' | 'rhsa_count' | 'rhba_count' | 'rhea_count' | 'other_count' | 'stale' | 'packages_installed' | 'packages_updatable'",
        'search?': 'string',
        'filter[insights_id]?': 'string',
        'filter[id]?': 'string',
        'filter[display_name]?': 'string',
        'filter[last_evaluation]?': 'string',
        'filter[last_upload]?': 'string',
        'filter[rhsa_count]?': 'string',
        'filter[rhba_count]?': 'string',
        'filter[rhea_count]?': 'string',
        'filter[other_count]?': 'string',
        'filter[stale]?': 'string',
        'filter[packages_installed]?': 'string',
        'filter[packages_updatable]?': 'string',
        'filter[stale_timestamp]?': 'string',
        'filter[stale_warning_timestamp]?': 'string',
        'filter[culled_timestamp]?': 'string',
        'filter[created]?': 'string',
        'tags?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[system_profile][sap_system]?': 'string',
        'filter[system_profile][sap_sids][in]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
    validator('param', type({ inventory_id: 'string' })),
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
    validator('param', type({ inventory_id: 'string' })),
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
    validator('param', type({ inventory_id: 'string' })),
    validator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': "'id' | 'name' | 'type' | 'synopsis' | 'public_date'",
        'search?': 'string',
        'filter[id]?': 'string',
        'filter[description]?': 'string',
        'filter[public_date]?': 'string',
        'filter[synopsis]?': 'string',
        'filter[advisory_type]?': 'string',
        'filter[severity]?': 'string',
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
    validator('param', type({ inventory_id: 'string' })),
    validator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'filter[name]?': 'string',
        'filter[description]?': 'string',
        'filter[evra]?': 'string',
        'filter[summary]?': 'string',
        'filter[updatable]?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
