import { initTRPC } from '@trpc/server'
import { urlMappingsRouter } from './url-mappings'

const t = initTRPC.create()

export const appRouter = t.router({ urlMappings: urlMappingsRouter })
