import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ElasticIpHealthcheckSchema,
  ElasticIpSchema,
  InstanceRefSchema,
  LabelsSchema,
  OperationSchema,
} from '../components'

const t = initTRPC.create()

export const elasticIpRouter = t.router({
  getElasticIp: t.procedure
    .output(type({ 'elastic-ips?': type(ElasticIpSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postElasticIp: t.procedure
    .input(
      type({
        'addressfamily?': type("'inet4' | 'inet6'").describe(
          'Elastic IP address family (default: :inet4)',
        ),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Elastic IP description'),
        'healthcheck?': ElasticIpHealthcheckSchema.describe('Elastic IP healthcheck'),
        'labels?': LabelsSchema.describe('Resource labels'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteElasticIpIdField: t.procedure
    .input(type({ id: 'string.uuid', field: "'description'" }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putElasticIpIdDetach: t.procedure
    .input(type({ id: 'string.uuid', instance: InstanceRefSchema.describe('Compute instance') }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putElasticIpIdAttach: t.procedure
    .input(type({ id: 'string.uuid', instance: InstanceRefSchema.describe('Compute instance') }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getElasticIpId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(ElasticIpSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putElasticIpId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Elastic IP description'),
        'healthcheck?': ElasticIpHealthcheckSchema.describe('Elastic IP healthcheck'),
        'labels?': LabelsSchema.describe('Resource labels'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteElasticIpId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
