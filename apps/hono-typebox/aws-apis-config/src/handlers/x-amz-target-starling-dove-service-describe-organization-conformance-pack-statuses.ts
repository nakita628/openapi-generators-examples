import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DescribeOrganizationConformancePackStatusesRequestSchema } from '../components'

export const xAmzTargetStarlingDoveServiceDescribeOrganizationConformancePackStatusesHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.DescribeOrganizationConformancePackStatuses',
    tbValidator(
      'query',
      Type.Object({ Limit: Type.Optional(Type.String()), NextToken: Type.Optional(Type.String()) }),
    ),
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
        'x-amz-target': Type.Literal(
          'StarlingDoveService.DescribeOrganizationConformancePackStatuses',
        ),
      }),
    ),
    tbValidator('json', DescribeOrganizationConformancePackStatusesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
