import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CreateRobotApplicationVersionResponseSchema, S3EtagSchema } from '../components'

const t = initTRPC.create()

export const createRobotApplicationVersionRouter = t.router({
  postCreateRobotApplicationVersion: t.procedure
    .input(
      type({
        application: type('string')
          .and(/arn:.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))
          .describe('The application information for the robot application.'),
        'currentRevisionId?': type('string')
          .and(/[a-zA-Z0-9_.\-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
          .describe(
            'The current revision id for the robot application. If you provide a value and it matches the latest revision ID, a new version will be created.',
          ),
        's3Etags?': type(S3EtagSchema)
          .array()
          .describe(
            'The Amazon S3 identifier for the zip file bundle that you use for your robot application.',
          ),
        'imageDigest?': type('string')
          .and(/[Ss][Hh][Aa]256:[0-9a-fA-F]{64}/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 72 || ctx.mustBe('at most 72 characters'))
          .describe(
            'A SHA256 identifier for the Docker image that you use for your robot application.',
          ),
      }),
    )
    .output(CreateRobotApplicationVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
