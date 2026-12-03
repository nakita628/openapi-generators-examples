import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { MessageTtlSecondsSchema } from '../components'

export const updateSignalingChannelHandler = new Hono().post(
  '/updateSignalingChannel',
  sValidator(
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
  sValidator(
    'json',
    type({
      ChannelARN: type('string')
        .and(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of the signaling channel that you want to update.',
        ),
      CurrentVersion: type('string')
        .and(/[a-zA-Z0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The current version of the signaling channel that you want to update.'),
      'SingleMasterConfiguration?': type({
        'MessageTtlSeconds?': type(MessageTtlSecondsSchema).and(
          type('unknown').describe(
            'The period of time a signaling channel retains undelivered messages before they are discarded.',
          ),
        ),
      }).describe(
        'A structure that contains the configuration for the <code>SINGLE_MASTER</code> channel type.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
