import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListStreamConsumersOutputSchema, StreamARNSchema, TimestampSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesis20131202ListStreamConsumersRouter = t.router({
  postXAmzTargetKinesis20131202ListStreamConsumers: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        StreamARN: type(StreamARNSchema).and(
          type('unknown').describe(
            'The ARN of the Kinesis data stream for which you want to list the registered consumers. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-kinesis-streams">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
          ),
        ),
        'StreamCreationTimestamp?': type(TimestampSchema).and(
          type('unknown').describe(
            "<p>Specify this input parameter to distinguish data streams that have the same name. For example, if you create a data stream and then delete it, and you later create another data stream with the same name, you can use this input parameter to specify which of the two streams you want to list the consumers for. </p> <p>You can't specify this parameter if you specify the NextToken parameter. </p>",
          ),
        ),
      }),
    )
    .output(ListStreamConsumersOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
