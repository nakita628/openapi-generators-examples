import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ListHandshakesForOrganizationRequestSchema } from '../components'

export const xAmzTargetAwsOrganizationsV20161128ListHandshakesForOrganizationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSOrganizationsV20161128.ListHandshakesForOrganization',
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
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
        'x-amz-target': Type.Literal('AWSOrganizationsV20161128.ListHandshakesForOrganization'),
      }),
    ),
    tbValidator('json', ListHandshakesForOrganizationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
