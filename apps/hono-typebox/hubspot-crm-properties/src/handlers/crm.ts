import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  BatchInputPropertyCreateSchema,
  BatchInputPropertyNameSchema,
  BatchReadInputPropertyNameSchema,
  PropertyCreateSchema,
  PropertyGroupCreateSchema,
  PropertyGroupUpdateSchema,
  PropertyUpdateSchema,
} from '../components'

export const crmHandler = new Hono()
  .get(
    '/crm/properties/2026-09/:objectType',
    tbValidator('param', Type.Object({ objectType: Type.String({ examples: [null] }) })),
    tbValidator(
      'query',
      Type.Object({
        archived: Type.Optional(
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
        dataSensitivity: Type.Optional(
          Type.Union(
            [
              Type.Literal('highly_sensitive'),
              Type.Literal('non_sensitive'),
              Type.Literal('sensitive'),
            ],
            { examples: [null], default: 'non_sensitive' },
          ),
        ),
        locale: Type.Optional(Type.String({ examples: [null] })),
        properties: Type.Optional(Type.String({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/properties/2026-09/:objectType',
    tbValidator('param', Type.Object({ objectType: Type.String({ examples: [null] }) })),
    tbValidator('json', PropertyCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/properties/2026-09/:objectType/batch/archive',
    tbValidator('param', Type.Object({ objectType: Type.String({ examples: [null] }) })),
    tbValidator('json', BatchInputPropertyNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/properties/2026-09/:objectType/batch/create',
    tbValidator('param', Type.Object({ objectType: Type.String({ examples: [null] }) })),
    tbValidator('json', BatchInputPropertyCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/properties/2026-09/:objectType/batch/read',
    tbValidator('param', Type.Object({ objectType: Type.String({ examples: [null] }) })),
    tbValidator('query', Type.Object({ locale: Type.Optional(Type.String({ examples: [null] })) })),
    tbValidator('json', BatchReadInputPropertyNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/properties/2026-09/:objectType/groups',
    tbValidator('param', Type.Object({ objectType: Type.String({ examples: [null] }) })),
    tbValidator('query', Type.Object({ locale: Type.Optional(Type.String({ examples: [null] })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/properties/2026-09/:objectType/groups',
    tbValidator('param', Type.Object({ objectType: Type.String({ examples: [null] }) })),
    tbValidator('json', PropertyGroupCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/properties/2026-09/:objectType/groups/:groupName',
    tbValidator(
      'param',
      Type.Object({
        groupName: Type.String({ examples: [null] }),
        objectType: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator('query', Type.Object({ locale: Type.Optional(Type.String({ examples: [null] })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/properties/2026-09/:objectType/groups/:groupName',
    tbValidator(
      'param',
      Type.Object({
        groupName: Type.String({ examples: [null] }),
        objectType: Type.String({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/properties/2026-09/:objectType/groups/:groupName',
    tbValidator(
      'param',
      Type.Object({
        groupName: Type.String({ examples: [null] }),
        objectType: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator('json', PropertyGroupUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/properties/2026-09/:objectType/:propertyName',
    tbValidator(
      'param',
      Type.Object({
        objectType: Type.String({ examples: [null] }),
        propertyName: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        archived: Type.Optional(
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
        dataSensitivity: Type.Optional(
          Type.Union(
            [
              Type.Literal('highly_sensitive'),
              Type.Literal('non_sensitive'),
              Type.Literal('sensitive'),
            ],
            { examples: [null], default: 'non_sensitive' },
          ),
        ),
        locale: Type.Optional(Type.String({ examples: [null] })),
        properties: Type.Optional(Type.String({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/properties/2026-09/:objectType/:propertyName',
    tbValidator(
      'param',
      Type.Object({
        objectType: Type.String({ examples: [null] }),
        propertyName: Type.String({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/properties/2026-09/:objectType/:propertyName',
    tbValidator(
      'param',
      Type.Object({
        objectType: Type.String({ examples: [null] }),
        propertyName: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator('json', PropertyUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
