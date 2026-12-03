import { initTRPC } from '@trpc/server'
import { eventNotificationsRouter } from './event-notifications'

const t = initTRPC.create()

export const appRouter = t.router({ eventNotifications: eventNotificationsRouter })
