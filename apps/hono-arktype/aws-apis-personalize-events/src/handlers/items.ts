import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ItemSchema } from '../components'

export const itemsHandler = new Hono().post(
  '/items',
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
      datasetArn: type('string')
        .and(/arn:([a-z\d-]+):personalize:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of the Items dataset you are adding the item or items to.',
        ),
      items: type(type(ItemSchema).array())
        .and(type('1 <= unknown[] <= 10'))
        .describe('A list of item data.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
