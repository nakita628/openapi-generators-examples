import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParametersExceptionSchema,
  TagOptionNotMigratedExceptionSchema,
  ListTagOptionsOutputSchema,
  ListTagOptionsInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceListTagOptionsHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.ListTagOptions',
  describeRoute({
    operationId: 'ListTagOptions',
    description: 'Lists the specified TagOptions or all TagOptions.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListTagOptionsOutputSchema) } },
      },
      '480': {
        description: 'TagOptionNotMigratedException',
        content: { 'application/json': { schema: resolver(TagOptionNotMigratedExceptionSchema) } },
      },
      '481': {
        description: 'InvalidParametersException',
        content: { 'application/json': { schema: resolver(InvalidParametersExceptionSchema) } },
      },
    },
  }),
  validator('query', type({ 'PageSize?': 'string', 'PageToken?': 'string' })),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWS242ServiceCatalogService.ListTagOptions'",
    }),
  ),
  validator('json', ListTagOptionsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
