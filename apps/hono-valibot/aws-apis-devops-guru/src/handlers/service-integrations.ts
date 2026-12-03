import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  OpsCenterIntegrationConfigSchema,
  LogsAnomalyDetectionIntegrationConfigSchema,
} from '../components'

export const serviceIntegrationsHandler = new Hono()
  .get(
    '/service-integrations',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/service-integrations',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        ServiceIntegration: v.pipe(
          v.partial(
            v.object({
              OpsCenter: OpsCenterIntegrationConfigSchema,
              LogsAnomalyDetection: v.intersect([
                LogsAnomalyDetectionIntegrationConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    ' Information about whether DevOps Guru is configured to perform log anomaly detection on Amazon CloudWatch log groups. ',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            ' Information about updating the integration status of an Amazon Web Services service, such as Amazon Web Services Systems Manager, with DevOps Guru. ',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
