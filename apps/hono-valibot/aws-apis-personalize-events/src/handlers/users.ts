import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { UserSchema } from '../components'

export const usersHandler = new Hono().post(
  '/users',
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
      datasetArn: v.pipe(
        v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):personalize:.*:.*:.+/), v.maxCodePoints(256)),
        v.description(
          'The Amazon Resource Name (ARN) of the Users dataset you are adding the user or users to.',
        ),
      ),
      users: v.pipe(
        v.pipe(v.array(UserSchema), v.minLength(1), v.maxLength(10)),
        v.description('A list of user data.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
