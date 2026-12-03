import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundExceptionSchema,
  DescribeRecordOutputSchema,
  DescribeRecordInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceDescribeRecordHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeRecord',
  describeRoute({
    operationId: 'DescribeRecord',
    description:
      "<p>Gets information about the specified request operation.</p> <p>Use this operation after calling a request operation (for example, <a>ProvisionProduct</a>, <a>TerminateProvisionedProduct</a>, or <a>UpdateProvisionedProduct</a>). </p> <note> <p>If a provisioned product was transferred to a new owner using <a>UpdateProvisionedProductProperties</a>, the new owner will be able to describe all past records for that product. The previous owner will no longer be able to describe the records, but will be able to use <a>ListRecordHistory</a> to see the product's history from when he was the owner.</p> </note>",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeRecordOutputSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
    },
  }),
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
      'x-amz-target': "'AWS242ServiceCatalogService.DescribeRecord'",
    }),
  ),
  validator('json', DescribeRecordInputSchema),
  (c) => { throw new Error('Not implemented') },
)
