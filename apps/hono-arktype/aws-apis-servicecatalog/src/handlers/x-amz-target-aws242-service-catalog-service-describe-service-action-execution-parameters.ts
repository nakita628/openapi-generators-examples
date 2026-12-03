import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeServiceActionExecutionParametersInputSchema } from '../components'

export const xAmzTargetAws242ServiceCatalogServiceDescribeServiceActionExecutionParametersHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceActionExecutionParameters',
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
        'x-amz-target': "'AWS242ServiceCatalogService.DescribeServiceActionExecutionParameters'",
      }),
    ),
    sValidator('json', DescribeServiceActionExecutionParametersInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
