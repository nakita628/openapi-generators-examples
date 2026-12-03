import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  OpsCenterIntegrationConfigSchema,
  LogsAnomalyDetectionIntegrationConfigSchema,
} from '../components'

export const serviceIntegrationsHandler = new Hono()
  .get(
    '/service-integrations',
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/service-integrations',
    sValidator(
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
    sValidator(
      'json',
      z.object({
        ServiceIntegration: z
          .object({
            OpsCenter: OpsCenterIntegrationConfigSchema.exactOptional(),
            LogsAnomalyDetection: z
              .intersection(
                LogsAnomalyDetectionIntegrationConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' Information about whether DevOps Guru is configured to perform log anomaly detection on Amazon CloudWatch log groups. ',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              ' Information about updating the integration status of an Amazon Web Services service, such as Amazon Web Services Systems Manager, with DevOps Guru. ',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
