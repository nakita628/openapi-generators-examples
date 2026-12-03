import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  ApplicationPropertySchema,
  PipelineVariableSchema,
  GPGAccountKeySchema,
  SshAccountKeySchema,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/users/:selected_user',
    tbValidator('param', Type.Object({ selected_user: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:selected_user/gpg-keys',
    tbValidator('param', Type.Object({ selected_user: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:selected_user/gpg-keys',
    tbValidator('param', Type.Object({ selected_user: Type.String() })),
    tbValidator('json', GPGAccountKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:selected_user/gpg-keys/:fingerprint',
    tbValidator('param', Type.Object({ fingerprint: Type.String(), selected_user: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:selected_user/gpg-keys/:fingerprint',
    tbValidator('param', Type.Object({ fingerprint: Type.String(), selected_user: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:selected_user/pipelines_config/variables',
    tbValidator('param', Type.Object({ selected_user: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:selected_user/pipelines_config/variables',
    tbValidator('param', Type.Object({ selected_user: Type.String() })),
    tbValidator('json', PipelineVariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:selected_user/pipelines_config/variables/:variable_uuid',
    tbValidator(
      'param',
      Type.Object({ selected_user: Type.String(), variable_uuid: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:selected_user/pipelines_config/variables/:variable_uuid',
    tbValidator(
      'param',
      Type.Object({ selected_user: Type.String(), variable_uuid: Type.String() }),
    ),
    tbValidator('json', PipelineVariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:selected_user/pipelines_config/variables/:variable_uuid',
    tbValidator(
      'param',
      Type.Object({ selected_user: Type.String(), variable_uuid: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:selected_user/properties/:app_key/:property_name',
    tbValidator(
      'param',
      Type.Object({
        selected_user: Type.String(),
        app_key: Type.String(),
        property_name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:selected_user/properties/:app_key/:property_name',
    tbValidator(
      'param',
      Type.Object({
        selected_user: Type.String(),
        app_key: Type.String(),
        property_name: Type.String(),
      }),
    ),
    tbValidator('json', ApplicationPropertySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:selected_user/properties/:app_key/:property_name',
    tbValidator(
      'param',
      Type.Object({
        selected_user: Type.String(),
        app_key: Type.String(),
        property_name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:selected_user/ssh-keys',
    tbValidator('param', Type.Object({ selected_user: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:selected_user/ssh-keys',
    tbValidator('param', Type.Object({ selected_user: Type.String() })),
    tbValidator('query', Type.Object({ expires_on: Type.Optional(Type.String()) })),
    tbValidator('json', SshAccountKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:selected_user/ssh-keys/:key_id',
    tbValidator('param', Type.Object({ key_id: Type.String(), selected_user: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:selected_user/ssh-keys/:key_id',
    tbValidator('param', Type.Object({ key_id: Type.String(), selected_user: Type.String() })),
    tbValidator('json', SshAccountKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:selected_user/ssh-keys/:key_id',
    tbValidator('param', Type.Object({ key_id: Type.String(), selected_user: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
