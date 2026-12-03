import { t, type UnwrapSchema } from 'elysia'
import {
  InstanceRefSchema,
  LabelsSchema,
  ListRouteEntrySchema,
  ListSubnetEntrySchema,
  ListVpcEntrySchema,
} from '../../components/schemas'

export const VpcModel = {
  attachInstanceToSubnetParams: t.Object({
    'vpc-id': t.String({ format: 'uuid' }),
    'subnet-id': t.String({ format: 'uuid' }),
  }),
  attachInstanceToSubnetBody: t.Object({
    instance: InstanceRefSchema,
    ipv4: t.Optional(t.String({ format: 'ipv4', description: 'Instance IPv4' })),
  }),
  listVpcRoutesParams: t.Object({ 'vpc-id': t.String({ format: 'uuid' }) }),
  listVpcRoutesResponse200: t.Object({ routes: t.Optional(t.Array(ListRouteEntrySchema)) }),
  listVpcsResponse200: t.Object({ vpcs: t.Optional(t.Array(ListVpcEntrySchema)) }),
  createVpcBody: t.Object({
    name: t.String({ minLength: 1, maxLength: 255, description: 'VPC name' }),
    description: t.Optional(t.String({ maxLength: 4096, description: 'VPC description' })),
    labels: t.Optional(LabelsSchema),
  }),
  listRoutesParams: t.Object({
    'vpc-id': t.String({ format: 'uuid' }),
    'subnet-id': t.String({ format: 'uuid' }),
  }),
  listRoutesResponse200: t.Object({ routes: t.Optional(t.Array(ListRouteEntrySchema)) }),
  createRouteParams: t.Object({
    'vpc-id': t.String({ format: 'uuid' }),
    'subnet-id': t.String({ format: 'uuid' }),
  }),
  createRouteBody: t.Object({
    description: t.Optional(t.String({ maxLength: 4096, description: 'Route description' })),
    destination: t.String({ description: 'Route destination CIDR' }),
    target: t.String({ description: 'Route target' }),
  }),
  listSubnetsParams: t.Object({ 'vpc-id': t.String({ format: 'uuid' }) }),
  listSubnetsResponse200: t.Object({ subnets: t.Optional(t.Array(ListSubnetEntrySchema)) }),
  createSubnetParams: t.Object({ 'vpc-id': t.String({ format: 'uuid' }) }),
  createSubnetBody: t.Object({
    name: t.String({ minLength: 1, maxLength: 255, description: 'Subnet name' }),
    description: t.Optional(t.String({ maxLength: 4096, description: 'Subnet description' })),
    labels: t.Optional(LabelsSchema),
    addressfamily: t.Literal('inet4', { description: 'Subnet address family' }),
    'address-space': t.Literal('private', { description: 'Subnet address space' }),
    'ipv4-block': t.Optional(t.String({ description: 'Subnet ipv4 CIDR' })),
  }),
  deleteRouteParams: t.Object({
    'vpc-id': t.String({ format: 'uuid' }),
    'subnet-id': t.String({ format: 'uuid' }),
    id: t.String({ format: 'uuid' }),
  }),
  getSubnetParams: t.Object({
    'vpc-id': t.String({ format: 'uuid' }),
    id: t.String({ format: 'uuid' }),
  }),
  updateSubnetParams: t.Object({
    'vpc-id': t.String({ format: 'uuid' }),
    id: t.String({ format: 'uuid' }),
  }),
  updateSubnetBody: t.Object({
    name: t.Optional(
      t.Union([t.String({ minLength: 1, maxLength: 255, description: 'Subnet name' }), t.Null()]),
    ),
    description: t.Optional(
      t.Union([t.String({ maxLength: 4096, description: 'Subnet description' }), t.Null()]),
    ),
    labels: t.Optional(LabelsSchema),
    'ipv4-block': t.Optional(t.Union([t.String({ description: 'Subnet CIDR' }), t.Null()])),
  }),
  deleteSubnetParams: t.Object({
    'vpc-id': t.String({ format: 'uuid' }),
    id: t.String({ format: 'uuid' }),
  }),
  detachInstanceFromSubnetParams: t.Object({
    'vpc-id': t.String({ format: 'uuid' }),
    'subnet-id': t.String({ format: 'uuid' }),
  }),
  detachInstanceFromSubnetBody: t.Object({ instance: InstanceRefSchema }),
  getVpcParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateVpcParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateVpcBody: t.Object({
    name: t.Optional(
      t.Union([t.String({ minLength: 1, maxLength: 255, description: 'VPC name' }), t.Null()]),
    ),
    description: t.Optional(
      t.Union([t.String({ maxLength: 4096, description: 'VPC description' }), t.Null()]),
    ),
    labels: t.Optional(LabelsSchema),
  }),
  deleteVpcParams: t.Object({ id: t.String({ format: 'uuid' }) }),
} as const

export type VpcModel = { [k in keyof typeof VpcModel]: UnwrapSchema<(typeof VpcModel)[k]> }
