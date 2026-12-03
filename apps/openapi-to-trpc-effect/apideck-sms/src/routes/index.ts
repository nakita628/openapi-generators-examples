import { initTRPC } from '@trpc/server'
import { smsRouter } from './sms'

const t = initTRPC.create()

export const appRouter = t.router({ sms: smsRouter })
