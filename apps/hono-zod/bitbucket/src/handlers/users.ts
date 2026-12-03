import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  ApplicationPropertySchema,
  PipelineVariableSchema,
  GPGAccountKeySchema,
  SshAccountKeySchema,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/users/:selected_user',
    sValidator('param', z.object({ selected_user: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:selected_user/gpg-keys',
    sValidator('param', z.object({ selected_user: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:selected_user/gpg-keys',
    sValidator('param', z.object({ selected_user: z.string() })),
    sValidator('json', GPGAccountKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:selected_user/gpg-keys/:fingerprint',
    sValidator('param', z.object({ fingerprint: z.string(), selected_user: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:selected_user/gpg-keys/:fingerprint',
    sValidator('param', z.object({ fingerprint: z.string(), selected_user: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:selected_user/pipelines_config/variables',
    sValidator('param', z.object({ selected_user: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:selected_user/pipelines_config/variables',
    sValidator('param', z.object({ selected_user: z.string() })),
    sValidator('json', PipelineVariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:selected_user/pipelines_config/variables/:variable_uuid',
    sValidator('param', z.object({ selected_user: z.string(), variable_uuid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:selected_user/pipelines_config/variables/:variable_uuid',
    sValidator('param', z.object({ selected_user: z.string(), variable_uuid: z.string() })),
    sValidator('json', PipelineVariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:selected_user/pipelines_config/variables/:variable_uuid',
    sValidator('param', z.object({ selected_user: z.string(), variable_uuid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:selected_user/properties/:app_key/:property_name',
    sValidator(
      'param',
      z.object({ selected_user: z.string(), app_key: z.string(), property_name: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:selected_user/properties/:app_key/:property_name',
    sValidator(
      'param',
      z.object({ selected_user: z.string(), app_key: z.string(), property_name: z.string() }),
    ),
    sValidator('json', ApplicationPropertySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:selected_user/properties/:app_key/:property_name',
    sValidator(
      'param',
      z.object({ selected_user: z.string(), app_key: z.string(), property_name: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:selected_user/ssh-keys',
    sValidator('param', z.object({ selected_user: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:selected_user/ssh-keys',
    sValidator('param', z.object({ selected_user: z.string() })),
    sValidator('query', z.object({ expires_on: z.string().exactOptional() })),
    sValidator('json', SshAccountKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:selected_user/ssh-keys/:key_id',
    sValidator('param', z.object({ key_id: z.string(), selected_user: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:selected_user/ssh-keys/:key_id',
    sValidator('param', z.object({ key_id: z.string(), selected_user: z.string() })),
    sValidator('json', SshAccountKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:selected_user/ssh-keys/:key_id',
    sValidator('param', z.object({ key_id: z.string(), selected_user: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
