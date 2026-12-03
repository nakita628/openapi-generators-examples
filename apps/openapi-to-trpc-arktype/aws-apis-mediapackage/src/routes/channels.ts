import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ConfigureLogsResponseSchema,
  CreateChannelResponseSchema,
  DeleteChannelResponseSchema,
  DescribeChannelResponseSchema,
  ListChannelsResponseSchema,
  RotateChannelCredentialsResponseSchema,
  RotateIngestEndpointCredentialsResponseSchema,
  StringSchema,
  UpdateChannelResponseSchema,
} from '../components'

const t = initTRPC.create()

export const channelsRouter = t.router({
  putChannelsIdConfigureLogs: t.procedure
    .input(
      type({
        id: 'string',
        'egressAccessLogs?': type({
          'LogGroupName?': type(StringSchema).and(
            type('unknown').describe('Customize the log group name.'),
          ),
        }).describe('Configure egress access logging.'),
        'ingressAccessLogs?': type({
          'LogGroupName?': type(StringSchema).and(
            type('unknown').describe('Customize the log group name.'),
          ),
        }).describe('Configure ingress access logging.'),
      }),
    )
    .output(ConfigureLogsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannels: t.procedure
    .input(
      type({
        'maxResults?': 'number.integer >= 1 & number.integer <= 1000',
        'nextToken?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListChannelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannels: t.procedure
    .input(
      type({
        'description?': type('string').describe('A short text description of the Channel.'),
        id: type('string').describe(
          'The ID of the Channel. The ID must be unique within the region and it\ncannot be changed after a Channel is created.\n',
        ),
        'tags?': type({ '[string]': StringSchema }).describe(
          'A collection of tags associated with a resource',
        ),
      }),
    )
    .output(CreateChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsId: t.procedure
    .input(type({ id: 'string' }))
    .output(DescribeChannelResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsId: t.procedure
    .input(
      type({
        id: 'string',
        'description?': type('string').describe('A short text description of the Channel.'),
      }),
    )
    .output(UpdateChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsId: t.procedure
    .input(type({ id: 'string' }))
    .output(DeleteChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsIdCredentials: t.procedure
    .input(type({ id: 'string' }))
    .output(RotateChannelCredentialsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsIdIngestEndpointsIngestEndpointIdCredentials: t.procedure
    .input(type({ id: 'string', ingest_endpoint_id: 'string' }))
    .output(RotateIngestEndpointCredentialsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
