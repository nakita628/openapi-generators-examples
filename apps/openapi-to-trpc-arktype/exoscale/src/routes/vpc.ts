import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EmptySchema,
  InstanceRefSchema,
  LabelsSchema,
  ListRouteEntrySchema,
  ListSubnetEntrySchema,
  ListVpcEntrySchema,
  OperationSchema,
  RouteSchema,
  SubnetSchema,
  VpcSchema,
} from '../components'

const t = initTRPC.create()

export const vpcRouter = t.router({
  putVpcVpcIdSubnetSubnetIdAttach: t.procedure
    .input(
      type({
        'vpc-id': 'string.uuid',
        'subnet-id': 'string.uuid',
        instance: InstanceRefSchema.describe('Compute instance'),
        'ipv4?': type('string.ip.v4').describe('Instance IPv4'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVpcVpcIdRoute: t.procedure
    .input(type({ 'vpc-id': 'string.uuid' }))
    .output(type({ 'routes?': type(ListRouteEntrySchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVpc: t.procedure.output(type({ 'vpcs?': type(ListVpcEntrySchema).array() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postVpc: t.procedure
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('VPC name'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe('VPC description'),
        'labels?': LabelsSchema.describe('Resource labels'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVpcVpcIdSubnetSubnetIdRoute: t.procedure
    .input(type({ 'vpc-id': 'string.uuid', 'subnet-id': 'string.uuid' }))
    .output(type({ 'routes?': type(ListRouteEntrySchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVpcVpcIdSubnetSubnetIdRoute: t.procedure
    .input(
      type({
        'vpc-id': 'string.uuid',
        'subnet-id': 'string.uuid',
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe('Route description'),
        destination: type('string').describe('Route destination CIDR'),
        target: type('string').describe('Route target'),
      }),
    )
    .output(RouteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVpcVpcIdSubnet: t.procedure
    .input(type({ 'vpc-id': 'string.uuid' }))
    .output(type({ 'subnets?': type(ListSubnetEntrySchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVpcVpcIdSubnet: t.procedure
    .input(
      type({
        'vpc-id': 'string.uuid',
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Subnet name'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe('Subnet description'),
        'labels?': LabelsSchema.describe('Resource labels'),
        addressfamily: type("'inet4'").describe('Subnet address family'),
        'address-space': type("'private'").describe('Subnet address space'),
        'ipv4-block?': type('string').describe('Subnet ipv4 CIDR'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVpcVpcIdSubnetSubnetIdRouteId: t.procedure
    .input(type({ 'vpc-id': 'string.uuid', 'subnet-id': 'string.uuid', id: 'string.uuid' }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVpcVpcIdSubnetId: t.procedure
    .input(type({ 'vpc-id': 'string.uuid', id: 'string.uuid' }))
    .output(SubnetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVpcVpcIdSubnetId: t.procedure
    .input(
      type({
        'vpc-id': 'string.uuid',
        id: 'string.uuid',
        'name?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        )
          .or('null')
          .describe('Subnet name'),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        )
          .or('null')
          .describe('Subnet description'),
        'labels?': type(LabelsSchema).or('null').describe('Resource labels'),
        'ipv4-block?': type('string | null').describe('Subnet CIDR'),
      }),
    )
    .output(SubnetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVpcVpcIdSubnetId: t.procedure
    .input(type({ 'vpc-id': 'string.uuid', id: 'string.uuid' }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVpcVpcIdSubnetSubnetIdDetach: t.procedure
    .input(
      type({
        'vpc-id': 'string.uuid',
        'subnet-id': 'string.uuid',
        instance: InstanceRefSchema.describe('Compute instance'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVpcId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(VpcSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVpcId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'name?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        )
          .or('null')
          .describe('VPC name'),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        )
          .or('null')
          .describe('VPC description'),
        'labels?': type(LabelsSchema).or('null').describe('Resource labels'),
      }),
    )
    .output(VpcSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVpcId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
