import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  PortAssignInputSchema,
  PortConvertLayer3InputSchema,
  PortVlanAssignmentBatchCreateInputSchema,
} from '../components'

export const portsHandler = new Hono()
  .get(
    '/ports/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('query', Type.Object({ include: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ports/:id/assign',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('query', Type.Object({ include: Type.Optional(Type.Array(Type.String())) })),
    tbValidator('json', PortAssignInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ports/:id/bond',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        bulk_enable: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        include: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ports/:id/convert/layer-2',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('query', Type.Object({ include: Type.Optional(Type.Array(Type.String())) })),
    tbValidator('json', PortAssignInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ports/:id/convert/layer-3',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('query', Type.Object({ include: Type.Optional(Type.Array(Type.String())) })),
    tbValidator('json', PortConvertLayer3InputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ports/:id/disbond',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        bulk_disable: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        include: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ports/:id/native-vlan',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({ vnid: Type.String(), include: Type.Optional(Type.Array(Type.String())) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ports/:id/native-vlan',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('query', Type.Object({ include: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ports/:id/unassign',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('query', Type.Object({ include: Type.Optional(Type.Array(Type.String())) })),
    tbValidator('json', PortAssignInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ports/:id/vlan-assignments',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.Array(Type.String(), { default: ['port', 'virtual_network'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ports/:id/vlan-assignments/:assignment_id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ format: 'uuid' }),
        assignment_id: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.Array(Type.String(), { default: ['port', 'virtual_network'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ports/:id/vlan-assignments/batches',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ports/:id/vlan-assignments/batches',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('query', Type.Object({ include: Type.Optional(Type.Array(Type.String())) })),
    tbValidator('json', PortVlanAssignmentBatchCreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ports/:id/vlan-assignments/batches/:batch_id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ format: 'uuid' }),
        batch_id: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('query', Type.Object({ include: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
