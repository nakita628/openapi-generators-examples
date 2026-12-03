import { initTRPC } from '@trpc/server'
import { AssetsRouter } from './assets'
import { AssetTypesRouter } from './asset-types'
import { SettingsRouter } from './settings'

const t = initTRPC.create()

export const appRouter = t.router({
  Assets: AssetsRouter,
  AssetTypes: AssetTypesRouter,
  Settings: SettingsRouter,
})
