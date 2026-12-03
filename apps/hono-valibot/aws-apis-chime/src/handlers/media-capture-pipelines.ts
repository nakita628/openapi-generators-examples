import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SourceConfigurationSchema, ArtifactsConfigurationSchema } from '../components'

export const mediaCapturePipelinesHandler = new Hono()
  .get(
    '/media-capture-pipelines',
    sValidator(
      'query',
      v.partial(
        v.object({
          'next-token': v.string(),
          'max-results': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 99 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(99),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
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
  .post(
    '/media-capture-pipelines',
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
        SourceType: v.pipe(
          v.literal('ChimeSdkMeeting'),
          v.description(
            'Source type from which the media artifacts will be captured. A Chime SDK Meeting is the only supported source.',
          ),
        ),
        SourceArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn[\/\:\-\_\.a-zA-Z0-9]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
          v.description('ARN of the source from which the media artifacts are captured.'),
        ),
        SinkType: v.pipe(
          v.literal('S3Bucket'),
          v.description(
            'Destination type to which the media artifacts are saved. You must use an S3 bucket. ',
          ),
        ),
        SinkArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn[\/\:\-\_\.a-zA-Z0-9]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
          v.description('The ARN of the sink type.'),
        ),
        ClientRequestToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[-_a-zA-Z0-9]*/), v.minCodePoints(2), v.maxCodePoints(64)),
            v.description(
              'The unique identifier for the client request. The token makes the API request idempotent. Use a different token for different media pipeline requests.',
            ),
          ),
        ),
        ChimeSdkMeetingConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                SourceConfiguration: v.intersect([
                  SourceConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The source configuration for a specified media capture pipeline.',
                    ),
                  ),
                ]),
                ArtifactsConfiguration: v.intersect([
                  ArtifactsConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The configuration for the artifacts in an Amazon Chime SDK meeting.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The configuration object of the Amazon Chime SDK meeting for a specified media capture pipeline. <code>SourceType</code> must be <code>ChimeSdkMeeting</code>.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/media-capture-pipelines/:mediaPipelineId',
    sValidator(
      'param',
      v.object({
        mediaPipelineId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
      }),
    ),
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
  .delete(
    '/media-capture-pipelines/:mediaPipelineId',
    sValidator(
      'param',
      v.object({
        mediaPipelineId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
      }),
    ),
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
