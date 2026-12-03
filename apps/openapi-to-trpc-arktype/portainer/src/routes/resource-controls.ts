import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  PortainerResourceControlSchema,
  ResourcecontrolsResourceControlCreatePayloadSchema,
} from '../components'

const t = initTRPC.create()

export const resourceControlsRouter = t.router({
  postResourceControls: t.procedure
    .input(ResourcecontrolsResourceControlCreatePayloadSchema)
    .output(PortainerResourceControlSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putResourceControlsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'AdministratorsOnly?': type('boolean').describe('Permit access to resource only to admins'),
        'Public?': type('boolean').describe('Permit access to the associated resource to any user'),
        'Teams?': type('number.integer[]').describe(
          'List of team identifiers with access to the associated resource',
        ),
        'Users?': type('number.integer[]').describe(
          'List of user identifiers with access to the associated resource',
        ),
      }),
    )
    .output(PortainerResourceControlSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteResourceControlsId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
