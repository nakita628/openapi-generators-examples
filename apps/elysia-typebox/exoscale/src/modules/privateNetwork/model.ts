import { t, type UnwrapSchema } from 'elysia'
import {
  LabelsSchema,
  PrivateNetworkSchema,
  PrivateNetworkOptionsSchema,
} from '../../components/schemas'

export const PrivateNetworkModel = {
  listPrivateNetworksResponse200: t.Object({
    'private-networks': t.Optional(t.Array(PrivateNetworkSchema)),
  }),
  createPrivateNetworkBody: t.Object({
    name: t.String({ minLength: 1, maxLength: 255, description: 'Private Network name' }),
    description: t.Optional(
      t.String({ maxLength: 255, description: 'Private Network description' }),
    ),
    netmask: t.Optional(t.String({ format: 'ipv4', description: 'Private Network netmask' })),
    'start-ip': t.Optional(
      t.String({ format: 'ipv4', description: 'Private Network start IP address' }),
    ),
    'end-ip': t.Optional(
      t.String({ format: 'ipv4', description: 'Private Network end IP address' }),
    ),
    labels: t.Optional(LabelsSchema),
    options: t.Optional(PrivateNetworkOptionsSchema),
  }),
  getPrivateNetworkParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updatePrivateNetworkParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updatePrivateNetworkBody: t.Object({
    name: t.Optional(
      t.String({ minLength: 1, maxLength: 255, description: 'Private Network name' }),
    ),
    description: t.Optional(
      t.String({ maxLength: 255, description: 'Private Network description' }),
    ),
    netmask: t.Optional(t.String({ format: 'ipv4', description: 'Private Network netmask' })),
    'start-ip': t.Optional(
      t.String({ format: 'ipv4', description: 'Private Network start IP address' }),
    ),
    'end-ip': t.Optional(
      t.String({ format: 'ipv4', description: 'Private Network end IP address' }),
    ),
    labels: t.Optional(LabelsSchema),
    options: t.Optional(PrivateNetworkOptionsSchema),
  }),
  deletePrivateNetworkParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  resetPrivateNetworkFieldParams: t.Object({
    id: t.String({ format: 'uuid' }),
    field: t.Literal('labels'),
  }),
} as const

export type PrivateNetworkModel = {
  [k in keyof typeof PrivateNetworkModel]: UnwrapSchema<(typeof PrivateNetworkModel)[k]>
}
