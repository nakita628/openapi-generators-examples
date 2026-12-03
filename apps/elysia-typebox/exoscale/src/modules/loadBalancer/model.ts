import { t, type UnwrapSchema } from 'elysia'
import {
  InstancePoolSchema,
  LabelsSchema,
  LoadBalancerSchema,
  LoadBalancerServiceHealthcheckSchema,
} from '../../components/schemas'

export const LoadBalancerModel = {
  getLoadBalancerServiceParams: t.Object({
    id: t.String({ format: 'uuid' }),
    'service-id': t.String({ format: 'uuid' }),
  }),
  updateLoadBalancerServiceParams: t.Object({
    id: t.String({ format: 'uuid' }),
    'service-id': t.String({ format: 'uuid' }),
  }),
  updateLoadBalancerServiceBody: t.Object({
    name: t.Optional(t.String({ maxLength: 255, description: 'Load Balancer Service name' })),
    description: t.Optional(
      t.String({ maxLength: 255, description: 'Load Balancer Service description' }),
    ),
    protocol: t.Optional(
      t.UnionEnum(['tcp', 'udp'], { description: 'Network traffic protocol', default: undefined }),
    ),
    strategy: t.Optional(
      t.UnionEnum(['round-robin', 'maglev-hash', 'source-hash'], {
        description: 'Load balancing strategy',
        default: undefined,
      }),
    ),
    port: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 65535,
        description: "Port exposed on the Load Balancer's public IP",
      }),
    ),
    'target-port': t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 65535,
        description:
          'Port on which the network traffic will be forwarded to on the receiving instance',
      }),
    ),
    healthcheck: t.Optional(LoadBalancerServiceHealthcheckSchema),
  }),
  deleteLoadBalancerServiceParams: t.Object({
    id: t.String({ format: 'uuid' }),
    'service-id': t.String({ format: 'uuid' }),
  }),
  listLoadBalancersResponse200: t.Object({
    'load-balancers': t.Optional(t.Array(LoadBalancerSchema)),
  }),
  createLoadBalancerBody: t.Object({
    description: t.Optional(t.String({ maxLength: 255, description: 'Load Balancer description' })),
    name: t.String({ minLength: 1, maxLength: 255, description: 'Load Balancer name' }),
    labels: t.Optional(LabelsSchema),
  }),
  resetLoadBalancerFieldParams: t.Object({
    id: t.String({ format: 'uuid' }),
    field: t.UnionEnum(['description', 'labels'], { default: undefined }),
  }),
  resetLoadBalancerServiceFieldParams: t.Object({
    id: t.String({ format: 'uuid' }),
    'service-id': t.String({ format: 'uuid' }),
    field: t.Literal('description'),
  }),
  addServiceToLoadBalancerParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  addServiceToLoadBalancerBody: t.Object({
    name: t.String({ minLength: 1, maxLength: 255, description: 'Load Balancer Service name' }),
    description: t.Optional(
      t.String({ maxLength: 255, description: 'Load Balancer Service description' }),
    ),
    'instance-pool': InstancePoolSchema,
    protocol: t.UnionEnum(['tcp', 'udp'], {
      description: 'Network traffic protocol',
      default: undefined,
    }),
    strategy: t.UnionEnum(['round-robin', 'maglev-hash', 'source-hash'], {
      description: 'Load balancing strategy',
      default: undefined,
    }),
    port: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 65535,
      description: "Port exposed on the Load Balancer's public IP",
    }),
    'target-port': t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 65535,
      description:
        'Port on which the network traffic will be forwarded to on the receiving instance',
    }),
    healthcheck: LoadBalancerServiceHealthcheckSchema,
  }),
  getLoadBalancerParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateLoadBalancerParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateLoadBalancerBody: t.Object({
    name: t.Optional(t.String({ minLength: 1, maxLength: 255, description: 'Load Balancer name' })),
    description: t.Optional(t.String({ maxLength: 255, description: 'Load Balancer description' })),
    labels: t.Optional(LabelsSchema),
  }),
  deleteLoadBalancerParams: t.Object({ id: t.String({ format: 'uuid' }) }),
} as const

export type LoadBalancerModel = {
  [k in keyof typeof LoadBalancerModel]: UnwrapSchema<(typeof LoadBalancerModel)[k]>
}
