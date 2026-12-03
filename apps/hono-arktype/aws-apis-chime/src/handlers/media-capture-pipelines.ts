import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SourceConfigurationSchema, ArtifactsConfigurationSchema } from '../components'

export const mediaCapturePipelinesHandler = new Hono()
  .get(
    '/media-capture-pipelines',
    sValidator(
      'query',
      type({
        'next-token?': 'string',
        'max-results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 99'),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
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
  .post(
    '/media-capture-pipelines',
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
        SourceType: type("'ChimeSdkMeeting'").describe(
          'Source type from which the media artifacts will be captured. A Chime SDK Meeting is the only supported source.',
        ),
        SourceArn: type('string')
          .and(/^arn[\/\:\-\_\.a-zA-Z0-9]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('ARN of the source from which the media artifacts are captured.'),
        SinkType: type("'S3Bucket'").describe(
          'Destination type to which the media artifacts are saved. You must use an S3 bucket. ',
        ),
        SinkArn: type('string')
          .and(/^arn[\/\:\-\_\.a-zA-Z0-9]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('The ARN of the sink type.'),
        'ClientRequestToken?': type('string')
          .and(/[-_a-zA-Z0-9]*/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'The unique identifier for the client request. The token makes the API request idempotent. Use a different token for different media pipeline requests.',
          ),
        'ChimeSdkMeetingConfiguration?': type({
          'SourceConfiguration?': type(SourceConfigurationSchema).and(
            type('unknown').describe(
              'The source configuration for a specified media capture pipeline.',
            ),
          ),
          'ArtifactsConfiguration?': type(ArtifactsConfigurationSchema).and(
            type('unknown').describe(
              'The configuration for the artifacts in an Amazon Chime SDK meeting.',
            ),
          ),
        }).describe(
          'The configuration object of the Amazon Chime SDK meeting for a specified media capture pipeline. <code>SourceType</code> must be <code>ChimeSdkMeeting</code>.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/media-capture-pipelines/:mediaPipelineId',
    sValidator(
      'param',
      type({
        mediaPipelineId: type('string').and(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
      }),
    ),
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
  .delete(
    '/media-capture-pipelines/:mediaPipelineId',
    sValidator(
      'param',
      type({
        mediaPipelineId: type('string').and(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
      }),
    ),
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
