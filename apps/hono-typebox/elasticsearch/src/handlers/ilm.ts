import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  TypesDurationSchema,
  TypesIndexNameSchema,
  TypesNameSchema,
  IlmTypesPolicySchema,
  IlmMoveToStepStepKeySchema,
} from '../components'

export const ilmHandler = new Hono()
  .get(
    '/_ilm/policy/:policy',
    tbValidator('param', Type.Object({ policy: TypesNameSchema })),
    tbValidator(
      'query',
      Type.Object({
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_ilm/policy/:policy',
    tbValidator('param', Type.Object({ policy: TypesNameSchema })),
    tbValidator(
      'query',
      Type.Object({
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    tbValidator('json', Type.Object({ policy: Type.Optional(IlmTypesPolicySchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ilm/policy/:policy',
    tbValidator('param', Type.Object({ policy: TypesNameSchema })),
    tbValidator(
      'query',
      Type.Object({
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ilm/policy',
    tbValidator(
      'query',
      Type.Object({
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_ilm/status', (c) => { throw new Error('Not implemented') })
  .post(
    '/_ilm/migrate_to_data_tiers',
    tbValidator(
      'query',
      Type.Object({
        dry_run: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        legacy_template_to_delete: Type.Optional(Type.String()),
        node_attribute: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ilm/move/:index',
    tbValidator('param', Type.Object({ index: TypesIndexNameSchema })),
    tbValidator(
      'json',
      Type.Object({
        current_step: IlmMoveToStepStepKeySchema,
        next_step: IlmMoveToStepStepKeySchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ilm/start',
    tbValidator(
      'query',
      Type.Object({
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ilm/stop',
    tbValidator(
      'query',
      Type.Object({
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
