import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  ApplicationPropertySchema,
  PipelineVariableSchema,
  GPGAccountKeySchema,
  SshAccountKeySchema,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/users/:selected_user',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ selected_user: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:selected_user/gpg-keys',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ selected_user: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:selected_user/gpg-keys',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ selected_user: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(GPGAccountKeySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:selected_user/gpg-keys/:fingerprint',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ fingerprint: Schema.String, selected_user: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:selected_user/gpg-keys/:fingerprint',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ fingerprint: Schema.String, selected_user: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:selected_user/pipelines_config/variables',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ selected_user: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:selected_user/pipelines_config/variables',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ selected_user: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PipelineVariableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:selected_user/pipelines_config/variables/:variable_uuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ selected_user: Schema.String, variable_uuid: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:selected_user/pipelines_config/variables/:variable_uuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ selected_user: Schema.String, variable_uuid: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PipelineVariableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:selected_user/pipelines_config/variables/:variable_uuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ selected_user: Schema.String, variable_uuid: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:selected_user/properties/:app_key/:property_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          selected_user: Schema.String,
          app_key: Schema.String,
          property_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:selected_user/properties/:app_key/:property_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          selected_user: Schema.String,
          app_key: Schema.String,
          property_name: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ApplicationPropertySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:selected_user/properties/:app_key/:property_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          selected_user: Schema.String,
          app_key: Schema.String,
          property_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:selected_user/ssh-keys',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ selected_user: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:selected_user/ssh-keys',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ selected_user: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ expires_on: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SshAccountKeySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:selected_user/ssh-keys/:key_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ key_id: Schema.String, selected_user: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:selected_user/ssh-keys/:key_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ key_id: Schema.String, selected_user: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SshAccountKeySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:selected_user/ssh-keys/:key_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ key_id: Schema.String, selected_user: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
