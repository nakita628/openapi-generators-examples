import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  ApplicationPropertySchema,
  PipelineVariableSchema,
  GPGAccountKeySchema,
  SshAccountKeySchema,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/users/:selected_user',
    sValidator('param', v.object({ selected_user: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:selected_user/gpg-keys',
    sValidator('param', v.object({ selected_user: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:selected_user/gpg-keys',
    sValidator('param', v.object({ selected_user: v.string() })),
    sValidator('json', GPGAccountKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:selected_user/gpg-keys/:fingerprint',
    sValidator('param', v.object({ fingerprint: v.string(), selected_user: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:selected_user/gpg-keys/:fingerprint',
    sValidator('param', v.object({ fingerprint: v.string(), selected_user: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:selected_user/pipelines_config/variables',
    sValidator('param', v.object({ selected_user: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:selected_user/pipelines_config/variables',
    sValidator('param', v.object({ selected_user: v.string() })),
    sValidator('json', PipelineVariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:selected_user/pipelines_config/variables/:variable_uuid',
    sValidator('param', v.object({ selected_user: v.string(), variable_uuid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:selected_user/pipelines_config/variables/:variable_uuid',
    sValidator('param', v.object({ selected_user: v.string(), variable_uuid: v.string() })),
    sValidator('json', PipelineVariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:selected_user/pipelines_config/variables/:variable_uuid',
    sValidator('param', v.object({ selected_user: v.string(), variable_uuid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:selected_user/properties/:app_key/:property_name',
    sValidator(
      'param',
      v.object({ selected_user: v.string(), app_key: v.string(), property_name: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:selected_user/properties/:app_key/:property_name',
    sValidator(
      'param',
      v.object({ selected_user: v.string(), app_key: v.string(), property_name: v.string() }),
    ),
    sValidator('json', ApplicationPropertySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:selected_user/properties/:app_key/:property_name',
    sValidator(
      'param',
      v.object({ selected_user: v.string(), app_key: v.string(), property_name: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:selected_user/ssh-keys',
    sValidator('param', v.object({ selected_user: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:selected_user/ssh-keys',
    sValidator('param', v.object({ selected_user: v.string() })),
    sValidator('query', v.partial(v.object({ expires_on: v.string() }))),
    sValidator('json', SshAccountKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:selected_user/ssh-keys/:key_id',
    sValidator('param', v.object({ key_id: v.string(), selected_user: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:selected_user/ssh-keys/:key_id',
    sValidator('param', v.object({ key_id: v.string(), selected_user: v.string() })),
    sValidator('json', SshAccountKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:selected_user/ssh-keys/:key_id',
    sValidator('param', v.object({ key_id: v.string(), selected_user: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
