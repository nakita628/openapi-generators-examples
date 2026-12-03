import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const deregisterRobotHandler = new Hono().post(
  '/deregisterRobot',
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
      fleet: v.pipe(
        v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
        v.description('The Amazon Resource Name (ARN) of the fleet.'),
      ),
      robot: v.pipe(
        v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
        v.description('The Amazon Resource Name (ARN) of the robot.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
