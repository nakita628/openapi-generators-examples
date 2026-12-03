import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const deleteFlowHandler = new Hono().post(
  '/delete-flow',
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
      flowName: type('string')
        .and(/[a-zA-Z0-9][\w!@#.-]+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
        ),
      'forceDelete?': type('boolean').describe(
        ' Indicates whether Amazon AppFlow should delete the flow, even if it is currently in use. ',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
