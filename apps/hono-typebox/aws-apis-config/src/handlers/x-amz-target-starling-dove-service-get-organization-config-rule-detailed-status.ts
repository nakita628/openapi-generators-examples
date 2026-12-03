import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { GetOrganizationConfigRuleDetailedStatusRequestSchema } from '../components'

export const xAmzTargetStarlingDoveServiceGetOrganizationConfigRuleDetailedStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.GetOrganizationConfigRuleDetailedStatus',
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
        'x-amz-target': Type.Literal('StarlingDoveService.GetOrganizationConfigRuleDetailedStatus'),
      }),
    ),
    tbValidator('json', GetOrganizationConfigRuleDetailedStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
