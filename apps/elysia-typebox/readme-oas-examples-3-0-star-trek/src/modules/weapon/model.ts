import { t, type UnwrapSchema } from 'elysia'

export const WeaponModel = {
  getWeaponQuery: t.Object({ uid: t.String(), apiKey: t.Optional(t.String()) }),
  getWeaponSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    apiKey: t.Optional(t.String()),
  }),
  postWeaponSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort: t.Optional(t.String()),
    apiKey: t.Optional(t.String()),
  }),
  postWeaponSearchBody: t.Object({
    name: t.Optional(t.String({ description: 'Weapon name' })),
    handHeldWeapon: t.Optional(
      t.BooleanString({ description: 'Whether it should be a hand-help weapon' }),
    ),
    laserTechnology: t.Optional(
      t.BooleanString({ description: 'Whether it should be a laser technology' }),
    ),
    plasmaTechnology: t.Optional(
      t.BooleanString({ description: 'Whether it should be a plasma technology' }),
    ),
    photonicTechnology: t.Optional(
      t.BooleanString({ description: 'Whether it should be a photonic technology' }),
    ),
    phaserTechnology: t.Optional(
      t.BooleanString({ description: 'Whether it should be a phaser technology' }),
    ),
    mirror: t.Optional(
      t.BooleanString({ description: 'Whether this weapon should be from mirror universe' }),
    ),
    alternateReality: t.Optional(
      t.BooleanString({ description: 'Whether this weapon should be from alternate reality' }),
    ),
  }),
} as const

export type WeaponModel = { [k in keyof typeof WeaponModel]: UnwrapSchema<(typeof WeaponModel)[k]> }
