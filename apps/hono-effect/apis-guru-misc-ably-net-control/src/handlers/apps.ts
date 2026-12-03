import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  AppPatchSchema,
  AppPkcs12Schema,
  KeyPatchSchema,
  KeyPostSchema,
  NamespacePatchSchema,
  NamespacePostSchema,
  QueueSchema,
  RulePatchSchema,
  RulePostSchema,
} from '../components'

export const appsHandler = new Hono()
  .get(
    '/apps/:app_id/keys',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ app_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_id/keys',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ app_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(KeyPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/apps/:app_id/keys/:key_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ app_id: Schema.String, key_id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(KeyPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_id/keys/:key_id/revoke',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ app_id: Schema.String, key_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_id/namespaces',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ app_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_id/namespaces',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ app_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(NamespacePostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_id/namespaces/:namespace_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_id: Schema.String, namespace_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/apps/:app_id/namespaces/:namespace_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ app_id: Schema.String, namespace_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NamespacePatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_id/queues',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ app_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_id/queues',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ app_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(QueueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_id/queues/:queue_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ app_id: Schema.String, queue_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_id/rules',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ app_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_id/rules',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ app_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(RulePostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_id/rules/:rule_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ app_id: Schema.String, rule_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_id/rules/:rule_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ app_id: Schema.String, rule_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/apps/:app_id/rules/:rule_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ app_id: Schema.String, rule_id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RulePatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/apps/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AppPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:id/pkcs12',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('form', Schema.toStandardSchemaV1(AppPkcs12Schema)),
    (c) => { throw new Error('Not implemented') },
  )
