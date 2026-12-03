import { initTRPC } from '@trpc/server'
import { getweatherRouter } from './getweather'

const t = initTRPC.create()

export const appRouter = t.router({ getweather: getweatherRouter })
