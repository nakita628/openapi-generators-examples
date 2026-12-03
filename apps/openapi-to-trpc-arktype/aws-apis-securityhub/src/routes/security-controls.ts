import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BatchGetSecurityControlsResponseSchema,
  ListSecurityControlDefinitionsResponseSchema,
  NonEmptyStringSchema,
} from '../components'

const t = initTRPC.create()

export const securityControlsRouter = t.router({
  postSecurityControlsBatchGet: t.procedure
    .input(
      type({
        SecurityControlIds: type(NonEmptyStringSchema)
          .array()
          .describe(
            ' A list of security controls (identified with <code>SecurityControlId</code>, <code>SecurityControlArn</code>, or a mix of both parameters). The security control ID or Amazon Resource Name (ARN) is the same across standards. ',
          ),
      }),
    )
    .output(BatchGetSecurityControlsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityControlsDefinitions: t.procedure
    .input(
      type({
        'StandardsArn?': type('string').and(/.*\S.*/),
        'NextToken?': 'string',
        'MaxResults?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(ListSecurityControlDefinitionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
