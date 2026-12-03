import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort: v.picklist([
            'id',
            'name',
            'advisory_type',
            'synopsis',
            'public_date',
            'applicable_systems',
          ]),
          search: v.string(),
          'filter[id]': v.string(),
          'filter[description]': v.string(),
          'filter[public_date]': v.string(),
          'filter[synopsis]': v.string(),
          'filter[advisory_type]': v.string(),
          'filter[severity]': v.string(),
          'filter[applicable_systems]': v.string(),
          tags: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'filter[system_profile][sap_system]': v.string(),
          'filter[system_profile][sap_sids][in]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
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
    validator('param', v.object({ advisory_id: v.string() })),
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
    validator('param', v.object({ advisory_id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort: v.picklist([
            'id',
            'display_name',
            'last_evaluation',
            'last_upload',
            'rhsa_count',
            'rhba_count',
            'rhea_count',
            'other_count',
            'stale',
          ]),
          search: v.string(),
          'filter[id]': v.string(),
          'filter[insights_id]': v.string(),
          'filter[display_name]': v.string(),
          'filter[last_evaluation]': v.string(),
          'filter[last_upload]': v.string(),
          'filter[rhsa_count]': v.string(),
          'filter[rhba_count]': v.string(),
          'filter[rhea_count]': v.string(),
          'filter[other_count]': v.string(),
          'filter[stale]': v.string(),
          'filter[stale_timestamp]': v.string(),
          'filter[stale_warning_timestamp]': v.string(),
          'filter[culled_timestamp]': v.string(),
          'filter[created]': v.string(),
          tags: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'filter[system_profile][sap_system]': v.string(),
          'filter[system_profile][sap_sids][in]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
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
            'application/json': { schema: resolver(v.array(ControllersAdvisoryInlineItemSchema)) },
            'text/csv': { schema: resolver(v.array(ControllersAdvisoryInlineItemSchema)) },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Export applicable advisories for all my systems',
    }),
    validator(
      'query',
      v.partial(
        v.object({
          search: v.string(),
          'filter[id]': v.string(),
          'filter[description]': v.string(),
          'filter[public_date]': v.string(),
          'filter[synopsis]': v.string(),
          'filter[advisory_type]': v.string(),
          'filter[severity]': v.string(),
          'filter[applicable_systems]': v.string(),
        }),
      ),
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
            'application/json': { schema: resolver(v.array(ControllersSystemInlineItemSchema)) },
            'text/csv': { schema: resolver(v.array(ControllersSystemInlineItemSchema)) },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Export systems for my account',
    }),
    validator('param', v.object({ advisory_id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          search: v.string(),
          'filter[id]': v.string(),
          'filter[display_name]': v.string(),
          'filter[last_evaluation]': v.string(),
          'filter[last_upload]': v.string(),
          'filter[rhsa_count]': v.string(),
          'filter[rhba_count]': v.string(),
          'filter[rhea_count]': v.string(),
          'filter[other_count]': v.string(),
          'filter[stale]': v.string(),
          'filter[packages_installed]': v.string(),
          'filter[packages_updatable]': v.string(),
          'filter[system_profile][sap_system]': v.string(),
          'filter[system_profile][sap_sids][in]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          tags: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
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
            'application/json': { schema: resolver(v.array(ControllersPackageItemSchema)) },
            'text/csv': { schema: resolver(v.array(ControllersPackageItemSchema)) },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Show me all installed packages across my systems',
    }),
    validator(
      'query',
      v.partial(
        v.object({
          sort: v.picklist(['id', 'name', 'systems_installed', 'systems_updatable']),
          search: v.string(),
          'filter[name]': v.string(),
          'filter[systems_installed]': v.string(),
          'filter[systems_updatable]': v.string(),
          'filter[summary]': v.string(),
        }),
      ),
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
            'application/json': { schema: resolver(v.array(ControllersPackageSystemItemSchema)) },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Show me all my systems which have a package installed',
    }),
    validator('param', v.object({ package_name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          'filter[system_profile][sap_system]': v.string(),
          'filter[system_profile][sap_sids][in]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          tags: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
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
            'application/json': { schema: resolver(v.array(ControllersSystemInlineItemSchema)) },
            'text/csv': { schema: resolver(v.array(ControllersSystemInlineItemSchema)) },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Export systems for my account',
    }),
    validator(
      'query',
      v.partial(
        v.object({
          search: v.string(),
          'filter[id]': v.string(),
          'filter[display_name]': v.string(),
          'filter[last_evaluation]': v.string(),
          'filter[last_upload]': v.string(),
          'filter[rhsa_count]': v.string(),
          'filter[rhba_count]': v.string(),
          'filter[rhea_count]': v.string(),
          'filter[other_count]': v.string(),
          'filter[stale]': v.string(),
          'filter[packages_installed]': v.string(),
          'filter[packages_updatable]': v.string(),
          'filter[system_profile][sap_system]': v.string(),
          'filter[system_profile][sap_sids][in]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          tags: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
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
              schema: resolver(v.array(ControllersSystemAdvisoriesDBLookupSchema)),
            },
            'text/csv': { schema: resolver(v.array(ControllersSystemAdvisoriesDBLookupSchema)) },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Export applicable advisories for all my systems',
    }),
    validator('param', v.object({ inventory_id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          search: v.string(),
          'filter[id]': v.string(),
          'filter[description]': v.string(),
          'filter[public_date]': v.string(),
          'filter[synopsis]': v.string(),
          'filter[advisory_type]': v.string(),
          'filter[severity]': v.string(),
        }),
      ),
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
            'application/json': { schema: resolver(v.array(ControllersSystemPackageInlineSchema)) },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Show me details about a system packages by given inventory id',
    }),
    validator('param', v.object({ inventory_id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          search: v.string(),
          'filter[name]': v.string(),
          'filter[description]': v.string(),
          'filter[evra]': v.string(),
          'filter[summary]': v.string(),
          'filter[updatable]': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort: v.picklist(['id', 'name', 'systems_installed', 'systems_updatable']),
          search: v.string(),
          'filter[name]': v.string(),
          'filter[systems_installed]': v.string(),
          'filter[systems_updatable]': v.string(),
          'filter[summary]': v.string(),
          tags: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'filter[system_profile][sap_system]': v.string(),
          'filter[system_profile][sap_sids][in]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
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
    validator('param', v.object({ package_name: v.string() })),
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
    validator('param', v.object({ package_name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          tags: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'filter[system_profile][sap_system]': v.string(),
          'filter[system_profile][sap_sids][in]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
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
    validator('param', v.object({ package_name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort: v.picklist([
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
          ]),
          search: v.string(),
          'filter[insights_id]': v.string(),
          'filter[id]': v.string(),
          'filter[display_name]': v.string(),
          'filter[last_evaluation]': v.string(),
          'filter[last_upload]': v.string(),
          'filter[rhsa_count]': v.string(),
          'filter[rhba_count]': v.string(),
          'filter[rhea_count]': v.string(),
          'filter[other_count]': v.string(),
          'filter[stale]': v.string(),
          'filter[packages_installed]': v.string(),
          'filter[packages_updatable]': v.string(),
          'filter[stale_timestamp]': v.string(),
          'filter[stale_warning_timestamp]': v.string(),
          'filter[culled_timestamp]': v.string(),
          'filter[created]': v.string(),
          tags: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'filter[system_profile][sap_system]': v.string(),
          'filter[system_profile][sap_sids][in]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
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
    validator('param', v.object({ inventory_id: v.string() })),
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
    validator('param', v.object({ inventory_id: v.string() })),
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
    validator('param', v.object({ inventory_id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort: v.picklist(['id', 'name', 'type', 'synopsis', 'public_date']),
          search: v.string(),
          'filter[id]': v.string(),
          'filter[description]': v.string(),
          'filter[public_date]': v.string(),
          'filter[synopsis]': v.string(),
          'filter[advisory_type]': v.string(),
          'filter[severity]': v.string(),
        }),
      ),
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
    validator('param', v.object({ inventory_id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          search: v.string(),
          'filter[name]': v.string(),
          'filter[description]': v.string(),
          'filter[evra]': v.string(),
          'filter[summary]': v.string(),
          'filter[updatable]': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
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
