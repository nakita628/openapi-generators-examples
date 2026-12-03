import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AccessDeniedExceptionSchema,
  ValidationExceptionSchema,
  ListPlaybackKeyPairsResponseSchema,
} from '../components'

export const listPlaybackKeyPairsHandler = new Hono().post(
  '/ListPlaybackKeyPairs',
  describeRoute({
    operationId: 'ListPlaybackKeyPairs',
    description:
      'Gets summary information about playback key pairs. For more information, see <a href="https://docs.aws.amazon.com/ivs/latest/userguide/private-channels.html">Setting Up Private Channels</a> in the <i>Amazon IVS User Guide</i>.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListPlaybackKeyPairsResponseSchema) } },
      },
      '480': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '481': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
    },
  }),
  validator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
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
      'maxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        'Maximum number of key pairs to return. Default: your service quota or 100, whichever is smaller.',
      ),
      'nextToken?': type('string')
        .and(/^[a-zA-Z0-9+\/=_-]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'The first key pair to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
