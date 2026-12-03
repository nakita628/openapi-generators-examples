import { t, type UnwrapSchema } from 'elysia'

export const ScrapePoolsModel = {
  getScrapePoolConfigQuery: t.Object({ scrapePool: t.String() }),
} as const

export type ScrapePoolsModel = {
  [k in keyof typeof ScrapePoolsModel]: UnwrapSchema<(typeof ScrapePoolsModel)[k]>
}
