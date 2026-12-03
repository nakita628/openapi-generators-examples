import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { AttributeValueSchema, FilterAttributeValueSchema, PromotionSchema } from '../components'

export const recommendationsHandler = new Hono().post(
  '/recommendations',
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
      campaignArn: Type.Optional(
        Type.String({
          pattern: 'arn:([a-z\\d-]+):personalize:.*:.*:.+',
          maxLength: 256,
          description:
            'The Amazon Resource Name (ARN) of the campaign to use for getting recommendations.',
        }),
      ),
      itemId: Type.Optional(
        Type.String({
          maxLength: 256,
          description:
            '<p>The item ID to provide recommendations for.</p> <p>Required for <code>RELATED_ITEMS</code> recipe type.</p>',
        }),
      ),
      userId: Type.Optional(
        Type.String({
          maxLength: 256,
          description:
            '<p>The user ID to provide recommendations for.</p> <p>Required for <code>USER_PERSONALIZATION</code> recipe type.</p>',
        }),
      ),
      numResults: Type.Optional(
        Type.Integer({
          minimum: 0,
          description: 'The number of results to return. The default is 25. The maximum is 500.',
        }),
      ),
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
            '<p>The ARN of the filter to apply to the returned recommendations. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter.html">Filtering Recommendations</a>.</p> <p>When using this parameter, be sure the filter resource is <code>ACTIVE</code>.</p>',
        }),
      ),
      filterValues: Type.Optional(
        Type.Record(Type.String(), FilterAttributeValueSchema, {
          maxProperties: 25,
          description:
            '<p>The values to use when filtering recommendations. For each placeholder parameter in your filter expression, provide the parameter name (in matching case) as a key and the filter value(s) as the corresponding value. Separate multiple values for one parameter with a comma. </p> <p>For filter expressions that use an <code>INCLUDE</code> element to include items, you must provide values for all parameters that are defined in the expression. For filters with expressions that use an <code>EXCLUDE</code> element to exclude items, you can omit the <code>filter-values</code>.In this case, Amazon Personalize doesn\'t use that portion of the expression to filter recommendations.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter.html">Filtering recommendations and user segments</a>.</p>',
        }),
      ),
      recommenderArn: Type.Optional(
        Type.String({
          pattern: 'arn:([a-z\\d-]+):personalize:.*:.*:.+',
          maxLength: 256,
          description:
            'The Amazon Resource Name (ARN) of the recommender to use to get recommendations. Provide a recommender ARN if you created a Domain dataset group with a recommender for a domain use case.',
        }),
      ),
      promotions: Type.Optional(
        Type.Array(PromotionSchema, {
          maxItems: 1,
          description:
            'The promotions to apply to the recommendation request. A promotion defines additional business rules that apply to a configurable subset of recommended items.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
