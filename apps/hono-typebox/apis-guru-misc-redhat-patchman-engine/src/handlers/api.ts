import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ControllersSystemsAdvisoriesRequestSchema } from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/patch/v1/advisories',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Union([
            Type.Literal('id'),
            Type.Literal('name'),
            Type.Literal('advisory_type'),
            Type.Literal('synopsis'),
            Type.Literal('public_date'),
            Type.Literal('applicable_systems'),
          ]),
        ),
        search: Type.Optional(Type.String()),
        'filter[id]': Type.Optional(Type.String()),
        'filter[description]': Type.Optional(Type.String()),
        'filter[public_date]': Type.Optional(Type.String()),
        'filter[synopsis]': Type.Optional(Type.String()),
        'filter[advisory_type]': Type.Optional(Type.String()),
        'filter[severity]': Type.Optional(Type.String()),
        'filter[applicable_systems]': Type.Optional(Type.String()),
        tags: Type.Optional(Type.Array(Type.String())),
        'filter[system_profile][sap_system]': Type.Optional(Type.String()),
        'filter[system_profile][sap_sids][in]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/advisories/:advisory_id',
    tbValidator('param', Type.Object({ advisory_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/advisories/:advisory_id/systems',
    tbValidator('param', Type.Object({ advisory_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Union([
            Type.Literal('id'),
            Type.Literal('display_name'),
            Type.Literal('last_evaluation'),
            Type.Literal('last_upload'),
            Type.Literal('rhsa_count'),
            Type.Literal('rhba_count'),
            Type.Literal('rhea_count'),
            Type.Literal('other_count'),
            Type.Literal('stale'),
          ]),
        ),
        search: Type.Optional(Type.String()),
        'filter[id]': Type.Optional(Type.String()),
        'filter[insights_id]': Type.Optional(Type.String()),
        'filter[display_name]': Type.Optional(Type.String()),
        'filter[last_evaluation]': Type.Optional(Type.String()),
        'filter[last_upload]': Type.Optional(Type.String()),
        'filter[rhsa_count]': Type.Optional(Type.String()),
        'filter[rhba_count]': Type.Optional(Type.String()),
        'filter[rhea_count]': Type.Optional(Type.String()),
        'filter[other_count]': Type.Optional(Type.String()),
        'filter[stale]': Type.Optional(Type.String()),
        'filter[stale_timestamp]': Type.Optional(Type.String()),
        'filter[stale_warning_timestamp]': Type.Optional(Type.String()),
        'filter[culled_timestamp]': Type.Optional(Type.String()),
        'filter[created]': Type.Optional(Type.String()),
        tags: Type.Optional(Type.Array(Type.String())),
        'filter[system_profile][sap_system]': Type.Optional(Type.String()),
        'filter[system_profile][sap_sids][in]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/export/advisories',
    tbValidator(
      'query',
      Type.Object({
        search: Type.Optional(Type.String()),
        'filter[id]': Type.Optional(Type.String()),
        'filter[description]': Type.Optional(Type.String()),
        'filter[public_date]': Type.Optional(Type.String()),
        'filter[synopsis]': Type.Optional(Type.String()),
        'filter[advisory_type]': Type.Optional(Type.String()),
        'filter[severity]': Type.Optional(Type.String()),
        'filter[applicable_systems]': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/export/advisories/:advisory_id/systems',
    tbValidator('param', Type.Object({ advisory_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        search: Type.Optional(Type.String()),
        'filter[id]': Type.Optional(Type.String()),
        'filter[display_name]': Type.Optional(Type.String()),
        'filter[last_evaluation]': Type.Optional(Type.String()),
        'filter[last_upload]': Type.Optional(Type.String()),
        'filter[rhsa_count]': Type.Optional(Type.String()),
        'filter[rhba_count]': Type.Optional(Type.String()),
        'filter[rhea_count]': Type.Optional(Type.String()),
        'filter[other_count]': Type.Optional(Type.String()),
        'filter[stale]': Type.Optional(Type.String()),
        'filter[packages_installed]': Type.Optional(Type.String()),
        'filter[packages_updatable]': Type.Optional(Type.String()),
        'filter[system_profile][sap_system]': Type.Optional(Type.String()),
        'filter[system_profile][sap_sids][in]': Type.Optional(Type.Array(Type.String())),
        tags: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/export/packages',
    tbValidator(
      'query',
      Type.Object({
        sort: Type.Optional(
          Type.Union([
            Type.Literal('id'),
            Type.Literal('name'),
            Type.Literal('systems_installed'),
            Type.Literal('systems_updatable'),
          ]),
        ),
        search: Type.Optional(Type.String()),
        'filter[name]': Type.Optional(Type.String()),
        'filter[systems_installed]': Type.Optional(Type.String()),
        'filter[systems_updatable]': Type.Optional(Type.String()),
        'filter[summary]': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/export/packages/:package_name/systems',
    tbValidator('param', Type.Object({ package_name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'filter[system_profile][sap_system]': Type.Optional(Type.String()),
        'filter[system_profile][sap_sids][in]': Type.Optional(Type.Array(Type.String())),
        tags: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/export/systems',
    tbValidator(
      'query',
      Type.Object({
        search: Type.Optional(Type.String()),
        'filter[id]': Type.Optional(Type.String()),
        'filter[display_name]': Type.Optional(Type.String()),
        'filter[last_evaluation]': Type.Optional(Type.String()),
        'filter[last_upload]': Type.Optional(Type.String()),
        'filter[rhsa_count]': Type.Optional(Type.String()),
        'filter[rhba_count]': Type.Optional(Type.String()),
        'filter[rhea_count]': Type.Optional(Type.String()),
        'filter[other_count]': Type.Optional(Type.String()),
        'filter[stale]': Type.Optional(Type.String()),
        'filter[packages_installed]': Type.Optional(Type.String()),
        'filter[packages_updatable]': Type.Optional(Type.String()),
        'filter[system_profile][sap_system]': Type.Optional(Type.String()),
        'filter[system_profile][sap_sids][in]': Type.Optional(Type.Array(Type.String())),
        tags: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/export/systems/:inventory_id/advisories',
    tbValidator('param', Type.Object({ inventory_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        search: Type.Optional(Type.String()),
        'filter[id]': Type.Optional(Type.String()),
        'filter[description]': Type.Optional(Type.String()),
        'filter[public_date]': Type.Optional(Type.String()),
        'filter[synopsis]': Type.Optional(Type.String()),
        'filter[advisory_type]': Type.Optional(Type.String()),
        'filter[severity]': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/export/systems/:inventory_id/packages',
    tbValidator('param', Type.Object({ inventory_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        search: Type.Optional(Type.String()),
        'filter[name]': Type.Optional(Type.String()),
        'filter[description]': Type.Optional(Type.String()),
        'filter[evra]': Type.Optional(Type.String()),
        'filter[summary]': Type.Optional(Type.String()),
        'filter[updatable]': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/packages/',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Union([
            Type.Literal('id'),
            Type.Literal('name'),
            Type.Literal('systems_installed'),
            Type.Literal('systems_updatable'),
          ]),
        ),
        search: Type.Optional(Type.String()),
        'filter[name]': Type.Optional(Type.String()),
        'filter[systems_installed]': Type.Optional(Type.String()),
        'filter[systems_updatable]': Type.Optional(Type.String()),
        'filter[summary]': Type.Optional(Type.String()),
        tags: Type.Optional(Type.Array(Type.String())),
        'filter[system_profile][sap_system]': Type.Optional(Type.String()),
        'filter[system_profile][sap_sids][in]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/packages/:package_name',
    tbValidator('param', Type.Object({ package_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/packages/:package_name/systems',
    tbValidator('param', Type.Object({ package_name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        tags: Type.Optional(Type.Array(Type.String())),
        'filter[system_profile][sap_system]': Type.Optional(Type.String()),
        'filter[system_profile][sap_sids][in]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/packages/:package_name/versions',
    tbValidator('param', Type.Object({ package_name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/systems',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Union([
            Type.Literal('id'),
            Type.Literal('display_name'),
            Type.Literal('last_evaluation'),
            Type.Literal('last_upload'),
            Type.Literal('rhsa_count'),
            Type.Literal('rhba_count'),
            Type.Literal('rhea_count'),
            Type.Literal('other_count'),
            Type.Literal('stale'),
            Type.Literal('packages_installed'),
            Type.Literal('packages_updatable'),
          ]),
        ),
        search: Type.Optional(Type.String()),
        'filter[insights_id]': Type.Optional(Type.String()),
        'filter[id]': Type.Optional(Type.String()),
        'filter[display_name]': Type.Optional(Type.String()),
        'filter[last_evaluation]': Type.Optional(Type.String()),
        'filter[last_upload]': Type.Optional(Type.String()),
        'filter[rhsa_count]': Type.Optional(Type.String()),
        'filter[rhba_count]': Type.Optional(Type.String()),
        'filter[rhea_count]': Type.Optional(Type.String()),
        'filter[other_count]': Type.Optional(Type.String()),
        'filter[stale]': Type.Optional(Type.String()),
        'filter[packages_installed]': Type.Optional(Type.String()),
        'filter[packages_updatable]': Type.Optional(Type.String()),
        'filter[stale_timestamp]': Type.Optional(Type.String()),
        'filter[stale_warning_timestamp]': Type.Optional(Type.String()),
        'filter[culled_timestamp]': Type.Optional(Type.String()),
        'filter[created]': Type.Optional(Type.String()),
        tags: Type.Optional(Type.Array(Type.String())),
        'filter[system_profile][sap_system]': Type.Optional(Type.String()),
        'filter[system_profile][sap_sids][in]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/systems/:inventory_id',
    tbValidator('param', Type.Object({ inventory_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/patch/v1/systems/:inventory_id',
    tbValidator('param', Type.Object({ inventory_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/systems/:inventory_id/advisories',
    tbValidator('param', Type.Object({ inventory_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Union([
            Type.Literal('id'),
            Type.Literal('name'),
            Type.Literal('type'),
            Type.Literal('synopsis'),
            Type.Literal('public_date'),
          ]),
        ),
        search: Type.Optional(Type.String()),
        'filter[id]': Type.Optional(Type.String()),
        'filter[description]': Type.Optional(Type.String()),
        'filter[public_date]': Type.Optional(Type.String()),
        'filter[synopsis]': Type.Optional(Type.String()),
        'filter[advisory_type]': Type.Optional(Type.String()),
        'filter[severity]': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/systems/:inventory_id/packages',
    tbValidator('param', Type.Object({ inventory_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        search: Type.Optional(Type.String()),
        'filter[name]': Type.Optional(Type.String()),
        'filter[description]': Type.Optional(Type.String()),
        'filter[evra]': Type.Optional(Type.String()),
        'filter[summary]': Type.Optional(Type.String()),
        'filter[updatable]': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/patch/v1/views/advisories/systems',
    tbValidator('json', ControllersSystemsAdvisoriesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/patch/v1/views/systems/advisories',
    tbValidator('json', ControllersSystemsAdvisoriesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
