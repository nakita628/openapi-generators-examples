import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  PercentageSchema,
  DeploymentTimeoutSchema,
  S3ObjectSchema,
  DeploymentApplicationConfigSchema,
  TagValueSchema,
} from '../components'

export const createDeploymentJobHandler = new Hono().post(
  '/createDeploymentJob',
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
      deploymentConfig: v.optional(
        v.pipe(
          v.partial(
            v.object({
              concurrentDeploymentPercentage: v.intersect([
                PercentageSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The percentage of robots receiving the deployment at the same time.',
                  ),
                ),
              ]),
              failureThresholdPercentage: v.intersect([
                PercentageSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The percentage of deployments that need to fail before stopping deployment.',
                  ),
                ),
              ]),
              robotDeploymentTimeoutInSeconds: v.intersect([
                DeploymentTimeoutSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The amount of time, in seconds, to wait for deployment to a single robot to complete. Choose a time between 1 minute and 7 days. The default is 5 hours.',
                  ),
                ),
              ]),
              downloadConditionFile: v.intersect([
                S3ObjectSchema,
                v.pipe(v.any(), v.description('The download condition file.')),
              ]),
            }),
          ),
          v.description('Information about a deployment configuration.'),
        ),
      ),
      clientRequestToken: v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9_\-=]*/), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
      fleet: v.pipe(
        v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
        v.description('The Amazon Resource Name (ARN) of the fleet to deploy.'),
      ),
      deploymentApplicationConfigs: v.pipe(
        v.pipe(v.array(DeploymentApplicationConfigSchema), v.length(1)),
        v.description('The deployment application configuration.'),
      ),
      tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            'A map that contains tag keys and tag values that are attached to the deployment job.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
