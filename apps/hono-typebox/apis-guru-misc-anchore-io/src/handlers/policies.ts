import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { PolicyBundleSchema, PolicyBundleRecordSchema } from '../components'

export const policiesHandler = new Hono()
  .get(
    '/policies',
    tbValidator(
      'query',
      Type.Object({
        detail: Type.Optional(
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
    tbValidator('header', Type.Object({ 'x-anchore-account': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/policies',
    tbValidator('header', Type.Object({ 'x-anchore-account': Type.Optional(Type.String()) })),
    tbValidator('json', PolicyBundleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/:policyId',
    tbValidator('param', Type.Object({ policyId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        detail: Type.Optional(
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
    tbValidator('header', Type.Object({ 'x-anchore-account': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/policies/:policyId',
    tbValidator('param', Type.Object({ policyId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        active: Type.Optional(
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
    tbValidator('header', Type.Object({ 'x-anchore-account': Type.Optional(Type.String()) })),
    tbValidator('json', PolicyBundleRecordSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/policies/:policyId',
    tbValidator('param', Type.Object({ policyId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-anchore-account': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
