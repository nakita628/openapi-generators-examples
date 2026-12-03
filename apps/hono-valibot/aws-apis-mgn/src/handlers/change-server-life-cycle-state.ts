import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ChangeServerLifeCycleStateSourceServerLifecycleStateSchema } from '../components'

export const changeServerLifeCycleStateHandler = new Hono().post(
  '/ChangeServerLifeCycleState',
  sValidator(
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
  sValidator(
    'json',
    v.object({
      lifeCycle: v.pipe(
        v.partial(
          v.object({
            state: v.intersect([
              ChangeServerLifeCycleStateSourceServerLifecycleStateSchema,
              v.pipe(
                v.any(),
                v.description('The request to change the source server migration lifecycle state.'),
              ),
            ]),
          }),
        ),
        v.description('The request to change the source server migration lifecycle state.'),
      ),
      sourceServerID: v.pipe(
        v.pipe(v.string(), v.regex(/^s-[0-9a-zA-Z]{17}$/), v.codePoints(19)),
        v.description(
          'The request to change the source server migration lifecycle state by source server ID.',
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
