import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AttributeValueSchema, FilterAttributeValueSchema, PromotionSchema } from '../components'

export const recommendationsHandler = new Hono().post(
  '/recommendations',
  sValidator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  sValidator(
    'json',
    z.object({
      campaignArn: z
        .string()
        .regex(/arn:([a-z\d-]+):personalize:.*:.*:.+/)
        .max(256)
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the campaign to use for getting recommendations.',
        })
        .exactOptional(),
      itemId: z
        .string()
        .max(256)
        .meta({
          description:
            '<p>The item ID to provide recommendations for.</p> <p>Required for <code>RELATED_ITEMS</code> recipe type.</p>',
        })
        .exactOptional(),
      userId: z
        .string()
        .max(256)
        .meta({
          description:
            '<p>The user ID to provide recommendations for.</p> <p>Required for <code>USER_PERSONALIZATION</code> recipe type.</p>',
        })
        .exactOptional(),
      numResults: z
        .int()
        .min(0)
        .meta({
          description: 'The number of results to return. The default is 25. The maximum is 500.',
        })
        .exactOptional(),
      context: z
        .record(z.string(), AttributeValueSchema)
        .meta({
          description:
            "The contextual metadata to use when getting recommendations. Contextual metadata includes any interaction information that might be relevant when getting a user's recommendations, such as the user's current location or device type.",
        })
        .exactOptional(),
      filterArn: z
        .string()
        .regex(/arn:([a-z\d-]+):personalize:.*:.*:.+/)
        .max(256)
        .meta({
          description:
            '<p>The ARN of the filter to apply to the returned recommendations. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter.html">Filtering Recommendations</a>.</p> <p>When using this parameter, be sure the filter resource is <code>ACTIVE</code>.</p>',
        })
        .exactOptional(),
      filterValues: z
        .record(z.string(), FilterAttributeValueSchema)
        .meta({
          description:
            '<p>The values to use when filtering recommendations. For each placeholder parameter in your filter expression, provide the parameter name (in matching case) as a key and the filter value(s) as the corresponding value. Separate multiple values for one parameter with a comma. </p> <p>For filter expressions that use an <code>INCLUDE</code> element to include items, you must provide values for all parameters that are defined in the expression. For filters with expressions that use an <code>EXCLUDE</code> element to exclude items, you can omit the <code>filter-values</code>.In this case, Amazon Personalize doesn\'t use that portion of the expression to filter recommendations.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter.html">Filtering recommendations and user segments</a>.</p>',
        })
        .exactOptional(),
      recommenderArn: z
        .string()
        .regex(/arn:([a-z\d-]+):personalize:.*:.*:.+/)
        .max(256)
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the recommender to use to get recommendations. Provide a recommender ARN if you created a Domain dataset group with a recommender for a domain use case.',
        })
        .exactOptional(),
      promotions: z
        .array(PromotionSchema)
        .max(1)
        .meta({
          description:
            'The promotions to apply to the recommendation request. A promotion defines additional business rules that apply to a configurable subset of recommended items.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
