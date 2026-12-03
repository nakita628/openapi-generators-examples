import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  OpsCenterIntegrationConfigSchema,
  LogsAnomalyDetectionIntegrationConfigSchema,
} from '../components'

export const serviceIntegrationsHandler = new Hono()
  .get(
    '/service-integrations',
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/service-integrations',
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
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ServiceIntegration: Type.Object(
          {
            OpsCenter: Type.Optional(OpsCenterIntegrationConfigSchema),
            LogsAnomalyDetection: Type.Optional(
              Type.Intersect([
                LogsAnomalyDetectionIntegrationConfigSchema,
                Type.Any({
                  description:
                    ' Information about whether DevOps Guru is configured to perform log anomaly detection on Amazon CloudWatch log groups. ',
                }),
              ]),
            ),
          },
          {
            description:
              ' Information about updating the integration status of an Amazon Web Services service, such as Amazon Web Services Systems Manager, with DevOps Guru. ',
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
