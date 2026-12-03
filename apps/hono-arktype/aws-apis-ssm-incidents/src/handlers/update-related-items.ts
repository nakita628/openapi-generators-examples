import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { RelatedItemSchema, ItemIdentifierSchema } from '../components'

export const updateRelatedItemsHandler = new Hono().post(
  '/updateRelatedItems',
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
      'clientToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          'A token that ensures that a client calls the operation only once with the specified details.',
        ),
      incidentRecordArn: type('string')
        .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of the incident record that contains the related items that you update.',
        ),
      relatedItemsUpdate: type({
        'itemToAdd?': type(RelatedItemSchema).and(
          type('unknown').describe("Details about the related item you're adding."),
        ),
        'itemToRemove?': type(ItemIdentifierSchema).and(
          type('unknown').describe("Details about the related item you're deleting."),
        ),
      }).describe("Details about the related item you're adding."),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
