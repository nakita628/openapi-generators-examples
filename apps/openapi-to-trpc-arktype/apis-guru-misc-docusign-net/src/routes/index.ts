import { initTRPC } from '@trpc/server'
import { serviceInformationRouter } from './service-information'
import { v21Router } from './v21'

const t = initTRPC.create()

export const appRouter = t.router({ serviceInformation: serviceInformationRouter, v21: v21Router })
