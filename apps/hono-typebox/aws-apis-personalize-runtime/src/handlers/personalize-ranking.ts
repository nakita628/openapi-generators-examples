import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ItemIDSchema, AttributeValueSchema, FilterAttributeValueSchema } from '../components'

export const personalizeRankingHandler = new Hono().post(
  '/personalize-ranking',
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      campaignArn: Type.String({
        pattern: 'arn:([a-z\\d-]+):personalize:.*:.*:.+',
        maxLength: 256,
        description:
          'The Amazon Resource Name (ARN) of the campaign to use for generating the personalized ranking.',
      }),
      inputList: Type.Array(ItemIDSchema, {
        description:
          'A list of items (by <code>itemId</code>) to rank. If an item was not included in the training dataset, the item is appended to the end of the reranked list. The maximum is 500.',
      }),
      userId: Type.String({
        maxLength: 256,
        description: 'The user for which you want the campaign to provide a personalized ranking.',
      }),
      context: Type.Optional(
        Type.Record(Type.String(), AttributeValueSchema, {
          maxProperties: 150,
          description:
            "The contextual metadata to use when getting recommendations. Contextual metadata includes any interaction information that might be relevant when getting a user's recommendations, such as the user's current location or device type.",
        }),
      ),
      filterArn: Type.Optional(
        Type.String({
          pattern: 'arn:([a-z\\d-]+):personalize:.*:.*:.+',
          maxLength: 256,
          description:
            'The Amazon Resource Name (ARN) of a filter you created to include items or exclude items from recommendations for a given user. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter.html">Filtering Recommendations</a>.',
        }),
      ),
      filterValues: Type.Optional(
        Type.Record(Type.String(), FilterAttributeValueSchema, {
          maxProperties: 25,
          description:
            '<p>The values to use when filtering recommendations. For each placeholder parameter in your filter expression, provide the parameter name (in matching case) as a key and the filter value(s) as the corresponding value. Separate multiple values for one parameter with a comma. </p> <p>For filter expressions that use an <code>INCLUDE</code> element to include items, you must provide values for all parameters that are defined in the expression. For filters with expressions that use an <code>EXCLUDE</code> element to exclude items, you can omit the <code>filter-values</code>.In this case, Amazon Personalize doesn\'t use that portion of the expression to filter recommendations.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter.html">Filtering Recommendations</a>.</p>',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
