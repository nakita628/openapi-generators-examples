import { initTRPC } from '@trpc/server'
import { versionV1VersionRouter } from './version-v1-version'

const t = initTRPC.create()

export const appRouter = t.router({ versionV1Version: versionV1VersionRouter })
