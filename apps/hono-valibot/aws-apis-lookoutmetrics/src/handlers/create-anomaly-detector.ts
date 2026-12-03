import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TagValueSchema, FrequencySchema } from '../components'

export const createAnomalyDetectorHandler = new Hono().post(
  '/CreateAnomalyDetector',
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
      AnomalyDetectorName: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/),
          v.minCodePoints(1),
          v.maxCodePoints(63),
        ),
        v.description('The name of the detector.'),
      ),
      AnomalyDetectorDescription: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('A description of the detector.'),
        ),
      ),
      AnomalyDetectorConfig: v.pipe(
        v.partial(
          v.object({
            AnomalyDetectorFrequency: v.intersect([
              FrequencySchema,
              v.pipe(
                v.any(),
                v.description('The frequency at which the detector analyzes its source data.'),
              ),
            ]),
          }),
        ),
        v.description("Contains information about a detector's configuration."),
      ),
      KmsKeyArn: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /arn:aws.*:kms:.*:[0-9]{12}:key\/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/,
            ),
            v.minCodePoints(20),
            v.maxCodePoints(2048),
          ),
          v.description('The ARN of the KMS key to use to encrypt your data.'),
        ),
      ),
      Tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            'A list of <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a> to apply to the anomaly detector.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
