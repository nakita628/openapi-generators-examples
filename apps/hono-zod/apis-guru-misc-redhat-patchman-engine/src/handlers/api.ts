import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ControllersSystemsAdvisoriesRequestSchema } from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/patch/v1/advisories',
    sValidator(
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
    sValidator('param', z.object({ advisory_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/advisories/:advisory_id/systems',
    sValidator('param', z.object({ advisory_id: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ advisory_id: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ package_name: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ inventory_id: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ inventory_id: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ package_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/packages/:package_name/systems',
    sValidator('param', z.object({ package_name: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ package_name: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ inventory_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/patch/v1/systems/:inventory_id',
    sValidator('param', z.object({ inventory_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/systems/:inventory_id/advisories',
    sValidator('param', z.object({ inventory_id: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ inventory_id: z.string() })),
    sValidator(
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
    sValidator('json', ControllersSystemsAdvisoriesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/patch/v1/views/systems/advisories',
    sValidator('json', ControllersSystemsAdvisoriesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
