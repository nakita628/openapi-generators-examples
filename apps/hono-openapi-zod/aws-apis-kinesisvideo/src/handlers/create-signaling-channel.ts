import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CreateSignalingChannelOutputSchema,
  MessageTtlSecondsSchema,
  TagSchema,
  InvalidArgumentExceptionSchema,
  ClientLimitExceededExceptionSchema,
  AccountChannelLimitExceededExceptionSchema,
  ResourceInUseExceptionSchema,
  AccessDeniedExceptionSchema,
  TagsPerResourceExceededLimitExceptionSchema,
} from '../components'

export const createSignalingChannelHandler = new Hono().post(
  '/createSignalingChannel',
  describeRoute({
    operationId: 'CreateSignalingChannel',
    description:
      '<p>Creates a signaling channel. </p> <p> <code>CreateSignalingChannel</code> is an asynchronous operation.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateSignalingChannelOutputSchema) } },
      },
      '480': {
        description: 'InvalidArgumentException',
        content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
      },
      '481': {
        description: 'ClientLimitExceededException',
        content: { 'application/json': { schema: resolver(ClientLimitExceededExceptionSchema) } },
      },
      '482': {
        description: 'AccountChannelLimitExceededException',
        content: {
          'application/json': { schema: resolver(AccountChannelLimitExceededExceptionSchema) },
        },
      },
      '483': {
        description: 'ResourceInUseException',
        content: { 'application/json': { schema: resolver(ResourceInUseExceptionSchema) } },
      },
      '484': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '485': {
        description: 'TagsPerResourceExceededLimitException',
        content: {
          'application/json': { schema: resolver(TagsPerResourceExceededLimitExceptionSchema) },
        },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  validator(
    'json',
    z.object({
      ChannelName: z
        .string()
        .regex(/[a-zA-Z0-9_.-]+/)
        .min(1)
        .max(256)
        .meta({
          description:
            'A name for the signaling channel that you are creating. It must be unique for each Amazon Web Services account and Amazon Web Services Region.',
        }),
      ChannelType: z
        .enum(['SINGLE_MASTER', 'FULL_MESH'])
        .meta({
          description:
            'A type of the signaling channel that you are creating. Currently, <code>SINGLE_MASTER</code> is the only supported channel type. ',
        })
        .exactOptional(),
      SingleMasterConfiguration: z
        .object({
          MessageTtlSeconds: z
            .intersection(
              MessageTtlSecondsSchema,
              z
                .any()
                .meta({
                  description:
                    'The period of time a signaling channel retains undelivered messages before they are discarded.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'A structure that contains the configuration for the <code>SINGLE_MASTER</code> channel type.',
        })
        .exactOptional(),
      Tags: z
        .array(TagSchema)
        .min(0)
        .max(50)
        .meta({
          description:
            'A set of tags (key-value pairs) that you want to associate with this channel.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
