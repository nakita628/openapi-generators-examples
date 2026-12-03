import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ItemSchema } from '../components'

export const itemsHandler = new Hono().post(
  '/items',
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
          'The Amazon Resource Name (ARN) of the Items dataset you are adding the item or items to.',
        ),
      ),
      items: v.pipe(
        v.pipe(v.array(ItemSchema), v.minLength(1), v.maxLength(10)),
        v.description('A list of item data.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
