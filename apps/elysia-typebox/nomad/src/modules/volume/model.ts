import { t, type UnwrapSchema } from 'elysia'

export const VolumeModel = {
  GetVolumeParams: t.Object({ volumeId: t.String() }),
  GetVolumeQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    wait: t.Optional(t.String()),
    stale: t.Optional(t.String()),
    prefix: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    next_token: t.Optional(t.String()),
  }),
  GetVolumeHeaders: t.Object({
    index: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'x-nomad-token': t.Optional(t.String()),
  }),
  PostVolumeRegistrationParams: t.Object({ volumeId: t.String() }),
  PostVolumeRegistrationQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    idempotency_token: t.Optional(t.String()),
  }),
  PostVolumeRegistrationHeaders: t.Object({ 'x-nomad-token': t.Optional(t.String()) }),
  DeleteVolumeRegistrationParams: t.Object({ volumeId: t.String() }),
  DeleteVolumeRegistrationQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    idempotency_token: t.Optional(t.String()),
    force: t.Optional(t.String()),
  }),
  DeleteVolumeRegistrationHeaders: t.Object({ 'x-nomad-token': t.Optional(t.String()) }),
  CreateVolumeParams: t.Object({ volumeId: t.String(), action: t.String() }),
  CreateVolumeQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    idempotency_token: t.Optional(t.String()),
  }),
  CreateVolumeHeaders: t.Object({ 'x-nomad-token': t.Optional(t.String()) }),
  DetachOrDeleteVolumeParams: t.Object({ volumeId: t.String(), action: t.String() }),
  DetachOrDeleteVolumeQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    idempotency_token: t.Optional(t.String()),
    node: t.Optional(t.String()),
  }),
  DetachOrDeleteVolumeHeaders: t.Object({ 'x-nomad-token': t.Optional(t.String()) }),
} as const

export type VolumeModel = { [k in keyof typeof VolumeModel]: UnwrapSchema<(typeof VolumeModel)[k]> }
