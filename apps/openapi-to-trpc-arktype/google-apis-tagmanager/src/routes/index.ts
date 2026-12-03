import { initTRPC } from '@trpc/server'
import { tagmanagerRouter } from './tagmanager'

const t = initTRPC.create()

export const appRouter = t.router({ tagmanager: tagmanagerRouter })
