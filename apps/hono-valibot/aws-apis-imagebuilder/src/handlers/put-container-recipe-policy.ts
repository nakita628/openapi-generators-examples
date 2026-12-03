import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const putContainerRecipePolicyHandler = new Hono().put(
  '/PutContainerRecipePolicy',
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
      containerRecipeArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
          ),
        ),
        v.description(
          'The Amazon Resource Name (ARN) of the container recipe that this policy should be applied to.',
        ),
      ),
      policy: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30000)),
        v.description('The policy to apply to the container recipe.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
