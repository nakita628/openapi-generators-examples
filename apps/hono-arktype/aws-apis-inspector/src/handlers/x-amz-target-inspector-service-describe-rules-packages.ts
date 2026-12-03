import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeRulesPackagesRequestSchema } from '../components'

export const xAmzTargetInspectorServiceDescribeRulesPackagesHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.DescribeRulesPackages',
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
      'x-amz-target': "'InspectorService.DescribeRulesPackages'",
    }),
  ),
  sValidator('json', DescribeRulesPackagesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
