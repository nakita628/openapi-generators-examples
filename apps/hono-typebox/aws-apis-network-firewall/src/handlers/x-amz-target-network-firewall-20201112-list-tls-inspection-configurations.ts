import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ListTLSInspectionConfigurationsRequestSchema } from '../components'

export const xAmzTargetNetworkFirewall20201112ListTlsInspectionConfigurationsHandler =
  new Hono().post(
    '/#X-Amz-Target=NetworkFirewall_20201112.ListTLSInspectionConfigurations',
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
        'x-amz-target': Type.Literal('NetworkFirewall_20201112.ListTLSInspectionConfigurations'),
      }),
    ),
    tbValidator('json', ListTLSInspectionConfigurationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
