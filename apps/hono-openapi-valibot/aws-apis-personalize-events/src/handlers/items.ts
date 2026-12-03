import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidInputExceptionSchema,
  ItemSchema,
  ResourceNotFoundExceptionSchema,
  ResourceInUseExceptionSchema,
} from '../components'

export const itemsHandler = new Hono().post(
  '/items',
  describeRoute({
    operationId: 'PutItems',
    description:
      'Adds one or more items to an Items dataset. For more information see <a href="https://docs.aws.amazon.com/personalize/latest/dg/importing-items.html">Importing Items Incrementally</a>. ',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'ResourceInUseException',
        content: { 'application/json': { schema: resolver(ResourceInUseExceptionSchema) } },
      },
    },
  }),
  validator(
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
  validator(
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
