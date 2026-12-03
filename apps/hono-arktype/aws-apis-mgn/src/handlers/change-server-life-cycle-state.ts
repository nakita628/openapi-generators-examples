import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ChangeServerLifeCycleStateSourceServerLifecycleStateSchema } from '../components'

export const changeServerLifeCycleStateHandler = new Hono().post(
  '/ChangeServerLifeCycleState',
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
      lifeCycle: type({
        'state?': type(ChangeServerLifeCycleStateSourceServerLifecycleStateSchema).and(
          type('unknown').describe(
            'The request to change the source server migration lifecycle state.',
          ),
        ),
      }).describe('The request to change the source server migration lifecycle state.'),
      sourceServerID: type('string')
        .and(/^s-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
        .describe(
          'The request to change the source server migration lifecycle state by source server ID.',
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
