import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ControllersSystemsAdvisoriesRequestSchema } from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/patch/v1/advisories',
    sValidator(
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
    sValidator('param', v.object({ advisory_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/advisories/:advisory_id/systems',
    sValidator('param', v.object({ advisory_id: v.string() })),
    sValidator(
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
    sValidator(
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
    sValidator('param', v.object({ advisory_id: v.string() })),
    sValidator(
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
    sValidator(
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
    sValidator('param', v.object({ package_name: v.string() })),
    sValidator(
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
    sValidator(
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
    sValidator('param', v.object({ inventory_id: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ inventory_id: v.string() })),
    sValidator(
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
    sValidator(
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
    sValidator('param', v.object({ package_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/packages/:package_name/systems',
    sValidator('param', v.object({ package_name: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ package_name: v.string() })),
    sValidator(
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
    sValidator(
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
    sValidator('param', v.object({ inventory_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/patch/v1/systems/:inventory_id',
    sValidator('param', v.object({ inventory_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/systems/:inventory_id/advisories',
    sValidator('param', v.object({ inventory_id: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ inventory_id: v.string() })),
    sValidator(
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
    sValidator('json', ControllersSystemsAdvisoriesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/patch/v1/views/systems/advisories',
    sValidator('json', ControllersSystemsAdvisoriesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
