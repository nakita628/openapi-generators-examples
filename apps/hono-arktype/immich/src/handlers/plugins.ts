import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { WorkflowTriggerSchema, WorkflowTypeSchema } from '../components'

export const pluginsHandler = new Hono()
  .get(
    '/plugins',
    sValidator(
      'query',
      type({
        'description?': 'string',
        'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'id?': type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
        'name?': 'string',
        'title?': 'string',
        'version?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plugins/methods',
    sValidator(
      'query',
      type({
        'description?': 'string',
        'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'id?': type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
        'name?': 'string',
        'pluginName?': 'string',
        'pluginVersion?': 'string',
        'title?': 'string',
        'trigger?': WorkflowTriggerSchema,
        'type?': WorkflowTypeSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/plugins/templates', (c) => { throw new Error('Not implemented') })
  .get(
    '/plugins/:id',
    sValidator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
