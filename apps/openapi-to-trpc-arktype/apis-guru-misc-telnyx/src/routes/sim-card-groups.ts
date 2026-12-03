import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  PaginationMetaSchema,
  SIMCardGroupActionSchema,
  SIMCardGroupCreateSchema,
  SIMCardGroupSchema,
} from '../components'

const t = initTRPC.create()

export const simCardGroupsRouter = t.router({
  getSimCardGroups: t.procedure
    .input(
      type({
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
        'filter[name]?': 'string.uuid',
      }),
    )
    .output(type({ 'data?': type(SIMCardGroupSchema).array(), 'meta?': PaginationMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimCardGroups: t.procedure
    .input(SIMCardGroupCreateSchema)
    .output(type({ 'data?': SIMCardGroupSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSimCardGroupsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'data?': SIMCardGroupSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSimCardGroupsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'data?': SIMCardGroupSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSimCardGroupsId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'data_limit?': type('number.integer').describe(
          'Upper limit on the amount of data the SIM cards, within the group, can use.',
        ),
        'name?': type('string').describe('A user friendly name for the SIM card group.'),
      }),
    )
    .output(type({ 'data?': SIMCardGroupSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimCardGroupsIdActionsRemovePrivateWirelessGateway: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'data?': SIMCardGroupActionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimCardGroupsIdActionsSetPrivateWirelessGateway: t.procedure
    .input(
      type({
        id: 'string.uuid',
        private_wireless_gateway_id: type('string.uuid').describe(
          'The identification of the related Private Wireless Gateway resource.',
        ),
      }),
    )
    .output(type({ 'data?': SIMCardGroupActionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
