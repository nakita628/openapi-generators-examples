import { t, type UnwrapSchema } from 'elysia'
import { ElasticIpSchema, ElasticIpHealthcheckSchema, LabelsSchema } from '../../components/schemas'

export const ElasticIpModel = {
  listElasticIpsResponse200: t.Object({ 'elastic-ips': t.Optional(t.Array(ElasticIpSchema)) }),
  createElasticIpBody: t.Object({
    addressfamily: t.Optional(
      t.UnionEnum(['inet4', 'inet6'], {
        description: 'Elastic IP address family (default: :inet4)',
        default: undefined,
      }),
    ),
    description: t.Optional(t.String({ maxLength: 255, description: 'Elastic IP description' })),
    healthcheck: t.Optional(ElasticIpHealthcheckSchema),
    labels: t.Optional(LabelsSchema),
  }),
  resetElasticIpFieldParams: t.Object({
    id: t.String({ format: 'uuid' }),
    field: t.Literal('description'),
  }),
  getElasticIpParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateElasticIpParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateElasticIpBody: t.Object({
    description: t.Optional(t.String({ maxLength: 255, description: 'Elastic IP description' })),
    healthcheck: t.Optional(ElasticIpHealthcheckSchema),
    labels: t.Optional(LabelsSchema),
  }),
  deleteElasticIpParams: t.Object({ id: t.String({ format: 'uuid' }) }),
} as const

export type ElasticIpModel = {
  [k in keyof typeof ElasticIpModel]: UnwrapSchema<(typeof ElasticIpModel)[k]>
}
