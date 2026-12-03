import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  validator(
    'json',
    v.object({
      ChannelName: v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.-]+/), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description(
          'A name for the signaling channel that you are creating. It must be unique for each Amazon Web Services account and Amazon Web Services Region.',
        ),
      ),
      ChannelType: v.optional(
        v.pipe(
          v.picklist(['SINGLE_MASTER', 'FULL_MESH']),
          v.description(
            'A type of the signaling channel that you are creating. Currently, <code>SINGLE_MASTER</code> is the only supported channel type. ',
          ),
        ),
      ),
      SingleMasterConfiguration: v.optional(
        v.pipe(
          v.partial(
            v.object({
              MessageTtlSeconds: v.intersect([
                MessageTtlSecondsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The period of time a signaling channel retains undelivered messages before they are discarded.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'A structure that contains the configuration for the <code>SINGLE_MASTER</code> channel type.',
          ),
        ),
      ),
      Tags: v.optional(
        v.pipe(
          v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(50)),
          v.description(
            'A set of tags (key-value pairs) that you want to associate with this channel.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
