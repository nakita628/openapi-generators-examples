import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AddressSchema, BulkEmailDestinationSchema, MessageTagSchema } from '../components'

const t = initTRPC.create()

export const ActionSendBulkTemplatedEmailRouter = t.router({
  getActionSendBulkTemplatedEmail: t.procedure
    .input(
      type({
        Source: 'string',
        'SourceArn?': 'string',
        'ReplyToAddresses?': type(AddressSchema).array(),
        'ReturnPath?': 'string',
        'ReturnPathArn?': 'string',
        'ConfigurationSetName?': 'string',
        'DefaultTags?': type(MessageTagSchema).array(),
        Template: 'string',
        'TemplateArn?': 'string',
        'DefaultTemplateData?': type('string').narrow(
          (data, ctx) => [...data].length <= 262144 || ctx.mustBe('at most 262144 characters'),
        ),
        Destinations: type(BulkEmailDestinationSchema).array(),
        Action: "'SendBulkTemplatedEmail'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSendBulkTemplatedEmail: t.procedure
    .input(type({ Action: "'SendBulkTemplatedEmail'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
