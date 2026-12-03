import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  OpsCenterIntegrationConfigSchema,
  LogsAnomalyDetectionIntegrationConfigSchema,
} from '../components'

export const serviceIntegrationsHandler = new Hono()
  .get(
    '/service-integrations',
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/service-integrations',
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
      }),
    ),
    sValidator(
      'json',
      type({
        ServiceIntegration: type({
          'OpsCenter?': OpsCenterIntegrationConfigSchema,
          'LogsAnomalyDetection?': type(LogsAnomalyDetectionIntegrationConfigSchema).and(
            type('unknown').describe(
              ' Information about whether DevOps Guru is configured to perform log anomaly detection on Amazon CloudWatch log groups. ',
            ),
          ),
        }).describe(
          ' Information about updating the integration status of an Amazon Web Services service, such as Amazon Web Services Systems Manager, with DevOps Guru. ',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
