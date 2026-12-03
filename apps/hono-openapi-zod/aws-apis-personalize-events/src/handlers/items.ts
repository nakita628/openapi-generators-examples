import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator(
    'json',
    z.object({
      datasetArn: z
        .string()
        .regex(/arn:([a-z\d-]+):personalize:.*:.*:.+/)
        .max(256)
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Items dataset you are adding the item or items to.',
        }),
      items: z.array(ItemSchema).min(1).max(10).meta({ description: 'A list of item data.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
