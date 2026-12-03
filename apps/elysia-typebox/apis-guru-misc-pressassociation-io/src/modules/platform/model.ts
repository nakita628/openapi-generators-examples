import { t, type UnwrapSchema } from 'elysia'

export const PlatformModel = {
  listPlatformsQuery: t.Object({ aliases: t.Optional(t.Boolean({ default: true })) }),
  listPlatformsResponse200: t.Object({}),
  getPlatformParams: t.Object({
    platformId: t.String({ default: 'd3b26caa-8c7d-5f97-9eff-40fcf1a6f8d3' }),
  }),
  getPlatformResponse200: t.Object({}),
  listPlatformRegionsParams: t.Object({
    platformId: t.String({ default: 'd3b26caa-8c7d-5f97-9eff-40fcf1a6f8d3' }),
  }),
  listPlatformRegionsQuery: t.Object({ aliases: t.Optional(t.Boolean({ default: true })) }),
  listPlatformRegionsResponse200: t.Object({}),
} as const

export type PlatformModel = {
  [k in keyof typeof PlatformModel]: UnwrapSchema<(typeof PlatformModel)[k]>
}
