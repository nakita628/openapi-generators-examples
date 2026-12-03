import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const canvasHandler = new Hono()
  .get(
    '/canvas/data_series',
    sValidator(
      'query',
      type({
        'canvas_id?': 'string',
        'ending_at?': 'string',
        'starting_at?': 'string',
        'length?': 'string',
        'include_variant_breakdown?': 'string',
        'include_step_breakdown?': 'string',
        'include_deleted_step_data?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/canvas/data_summary',
    sValidator(
      'query',
      type({
        'canvas_id?': 'string',
        'ending_at?': 'string',
        'starting_at?': 'string',
        'length?': 'string',
        'include_variant_breakdown?': 'string',
        'include_step_breakdown?': 'string',
        'include_deleted_step_data?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/canvas/details', sValidator('query', type({ 'canvas_id?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/canvas/list',
    sValidator(
      'query',
      type({
        'page?': 'string',
        'include_archived?': 'string',
        'sort_direction?': 'string',
        'last_edit.time[gt]?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/canvas/trigger/schedule/create',
    sValidator(
      'json',
      type({
        'audience?': type({
          'AND?': type(
            type({
              'custom_attribute?': type({
                'comparison?': 'string',
                'custom_attribute_name?': 'string',
                'value?': 'string',
              }),
            }),
          ).array(),
        }),
        'broadcast?': 'boolean',
        'canvas_entry_properties?': type({}),
        'canvas_id?': 'string',
        'recipients?': type(
          type({
            'canvas_entry_properties?': type({}),
            'external_user_id?': 'string',
            'trigger_properties?': 'string',
            'user_alias?': 'string',
          }),
        ).array(),
        'schedule?': type({
          'at_optimal_time?': 'boolean',
          'in_local_time?': 'boolean',
          'time?': 'string',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
