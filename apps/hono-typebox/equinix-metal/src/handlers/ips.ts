import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  IPAssignmentUpdateInputSchema,
  FindIPAvailabilitiesCidrParameterSchema,
} from '../components'

export const ipsHandler = new Hono()
  .get(
    '/ips/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.Array(Type.String())),
        exclude: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ips/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ips/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.Array(Type.String())),
        exclude: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    tbValidator('json', IPAssignmentUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ips/:id/available',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('query', Type.Object({ cidr: FindIPAvailabilitiesCidrParameterSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ips/:id/customdata',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
