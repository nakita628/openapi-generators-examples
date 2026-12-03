import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    }),
  ),
  validator(
    'json',
    type({
      ChannelName: type('string')
        .and(/[a-zA-Z0-9_.-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'A name for the signaling channel that you are creating. It must be unique for each Amazon Web Services account and Amazon Web Services Region.',
        ),
      'ChannelType?': type("'SINGLE_MASTER' | 'FULL_MESH'").describe(
        'A type of the signaling channel that you are creating. Currently, <code>SINGLE_MASTER</code> is the only supported channel type. ',
      ),
      'SingleMasterConfiguration?': type({
        'MessageTtlSeconds?': type(MessageTtlSecondsSchema).and(
          type('unknown').describe(
            'The period of time a signaling channel retains undelivered messages before they are discarded.',
          ),
        ),
      }).describe(
        'A structure that contains the configuration for the <code>SINGLE_MASTER</code> channel type.',
      ),
      'Tags?': type(type(TagSchema).array())
        .and(type('0 <= unknown[] <= 50'))
        .describe('A set of tags (key-value pairs) that you want to associate with this channel.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
