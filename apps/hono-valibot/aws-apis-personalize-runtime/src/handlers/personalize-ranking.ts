import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ItemIDSchema, AttributeValueSchema, FilterAttributeValueSchema } from '../components'

export const personalizeRankingHandler = new Hono().post(
  '/personalize-ranking',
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
      campaignArn: v.pipe(
        v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):personalize:.*:.*:.+/), v.maxCodePoints(256)),
        v.description(
          'The Amazon Resource Name (ARN) of the campaign to use for generating the personalized ranking.',
        ),
      ),
      inputList: v.pipe(
        v.array(ItemIDSchema),
        v.description(
          'A list of items (by <code>itemId</code>) to rank. If an item was not included in the training dataset, the item is appended to the end of the reranked list. The maximum is 500.',
        ),
      ),
      userId: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description(
          'The user for which you want the campaign to provide a personalized ranking.',
        ),
      ),
      context: v.optional(
        v.pipe(
          v.record(v.string(), AttributeValueSchema),
          v.description(
            "The contextual metadata to use when getting recommendations. Contextual metadata includes any interaction information that might be relevant when getting a user's recommendations, such as the user's current location or device type.",
          ),
        ),
      ),
      filterArn: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):personalize:.*:.*:.+/), v.maxCodePoints(256)),
          v.description(
            'The Amazon Resource Name (ARN) of a filter you created to include items or exclude items from recommendations for a given user. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter.html">Filtering Recommendations</a>.',
          ),
        ),
      ),
      filterValues: v.optional(
        v.pipe(
          v.record(v.string(), FilterAttributeValueSchema),
          v.description(
            '<p>The values to use when filtering recommendations. For each placeholder parameter in your filter expression, provide the parameter name (in matching case) as a key and the filter value(s) as the corresponding value. Separate multiple values for one parameter with a comma. </p> <p>For filter expressions that use an <code>INCLUDE</code> element to include items, you must provide values for all parameters that are defined in the expression. For filters with expressions that use an <code>EXCLUDE</code> element to exclude items, you can omit the <code>filter-values</code>.In this case, Amazon Personalize doesn\'t use that portion of the expression to filter recommendations.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter.html">Filtering Recommendations</a>.</p>',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
