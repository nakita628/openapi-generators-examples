import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  InstanceSchema,
  LabelsSchema,
  OperationSchema,
  PrivateNetworkOptionsSchema,
  PrivateNetworkSchema,
} from '../components'

const t = initTRPC.create()

export const privateNetworkRouter = t.router({
  putPrivateNetworkIdAttach: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'ip?': type('string.ip.v4').describe(
          'Static IP address lease for the corresponding network interface',
        ),
        instance: type({ 'id?': type('string.uuid').describe('Instance ID') }).describe(
          'Compute instance',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPrivateNetworkIdUpdateIp: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'ip?': type('string.ip.v4').describe(
          'Static IP address lease for the corresponding network interface',
        ),
        'instance?': type({ id: type('string.uuid').describe('Instance ID') }),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrivateNetwork: t.procedure
    .output(type({ 'private-networks?': type(PrivateNetworkSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrivateNetwork: t.procedure
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Private Network name'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Private Network description'),
        'netmask?': type('string.ip.v4').describe('Private Network netmask'),
        'start-ip?': type('string.ip.v4').describe('Private Network start IP address'),
        'end-ip?': type('string.ip.v4').describe('Private Network end IP address'),
        'labels?': LabelsSchema.describe('Resource labels'),
        'options?': PrivateNetworkOptionsSchema.describe('DHCP options'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPrivateNetworkIdDetach: t.procedure
    .input(type({ id: 'string.uuid', instance: InstanceSchema.describe('Compute instance') }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrivateNetworkId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(PrivateNetworkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPrivateNetworkId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Private Network name'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Private Network description'),
        'netmask?': type('string.ip.v4').describe('Private Network netmask'),
        'start-ip?': type('string.ip.v4').describe('Private Network start IP address'),
        'end-ip?': type('string.ip.v4').describe('Private Network end IP address'),
        'labels?': LabelsSchema.describe('Resource labels'),
        'options?': PrivateNetworkOptionsSchema.describe('DHCP options'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrivateNetworkId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrivateNetworkIdField: t.procedure
    .input(type({ id: 'string.uuid', field: "'labels'" }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
