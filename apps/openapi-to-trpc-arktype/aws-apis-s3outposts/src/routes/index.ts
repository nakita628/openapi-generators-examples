import { initTRPC } from '@trpc/server'
import { S3OutpostsRouter } from './s3-outposts'

const t = initTRPC.create()

export const appRouter = t.router({ S3Outposts: S3OutpostsRouter })
