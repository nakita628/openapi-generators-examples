import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ControllersSystemsAdvisoriesRequestSchema } from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/patch/v1/advisories',
    sValidator(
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
    sValidator('param', type({ advisory_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/advisories/:advisory_id/systems',
    sValidator('param', type({ advisory_id: 'string' })),
    sValidator(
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
    sValidator(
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
    sValidator('param', type({ advisory_id: 'string' })),
    sValidator(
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
    sValidator(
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
    sValidator('param', type({ package_name: 'string' })),
    sValidator(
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
    sValidator(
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
    sValidator('param', type({ inventory_id: 'string' })),
    sValidator(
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
    sValidator('param', type({ inventory_id: 'string' })),
    sValidator(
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
    sValidator(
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
    sValidator('param', type({ package_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/packages/:package_name/systems',
    sValidator('param', type({ package_name: 'string' })),
    sValidator(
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
    sValidator('param', type({ package_name: 'string' })),
    sValidator(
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
    sValidator(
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
    sValidator('param', type({ inventory_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/patch/v1/systems/:inventory_id',
    sValidator('param', type({ inventory_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/systems/:inventory_id/advisories',
    sValidator('param', type({ inventory_id: 'string' })),
    sValidator(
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
    sValidator('param', type({ inventory_id: 'string' })),
    sValidator(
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
    sValidator('json', ControllersSystemsAdvisoriesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/patch/v1/views/systems/advisories',
    sValidator('json', ControllersSystemsAdvisoriesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
