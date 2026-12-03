import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  OffsetRecordSentListSchema,
  OffsetsSummarySchema,
  PartitionMetadataSchema,
  ProducerRecordSchema,
  ProducerRecordToPartitionSchema,
  TopicMetadataSchema,
} from '../components'

const t = initTRPC.create()

export const topicsRouter = t.router({
  getTopics: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTopicsTopicname: t.procedure
    .input(type({ topicname: 'string' }))
    .output(TopicMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTopicsTopicname: t.procedure
    .input(
      type({
        topicname: 'string',
        'async?': 'boolean',
        'records?': type(ProducerRecordSchema).array().describe('Array of records to send.'),
      }),
    )
    .output(OffsetRecordSentListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTopicsTopicnamePartitions: t.procedure
    .input(type({ topicname: 'string' }))
    .output(type(PartitionMetadataSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTopicsTopicnamePartitionsPartitionid: t.procedure
    .input(type({ topicname: 'string', partitionid: 'number.integer >= 0' }))
    .output(PartitionMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTopicsTopicnamePartitionsPartitionid: t.procedure
    .input(
      type({
        topicname: 'string',
        partitionid: 'number.integer >= 0',
        'async?': 'boolean',
        'records?': type(ProducerRecordToPartitionSchema)
          .array()
          .describe('Array of records to send to the partition.'),
      }),
    )
    .output(OffsetRecordSentListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTopicsTopicnamePartitionsPartitionidOffsets: t.procedure
    .input(type({ topicname: 'string', partitionid: 'number.integer >= 0' }))
    .output(OffsetsSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
