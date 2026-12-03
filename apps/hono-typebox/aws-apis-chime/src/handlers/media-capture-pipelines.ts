import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { SourceConfigurationSchema, ArtifactsConfigurationSchema } from '../components'

export const mediaCapturePipelinesHandler = new Hono()
  .get(
    '/media-capture-pipelines',
    tbValidator(
      'query',
      Type.Object({
        'next-token': Type.Optional(Type.String()),
        'max-results': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 99,
              () => 'must be <= 99',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/media-capture-pipelines',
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
        SourceType: Type.Literal('ChimeSdkMeeting', {
          description:
            'Source type from which the media artifacts will be captured. A Chime SDK Meeting is the only supported source.',
        }),
        SourceArn: Type.String({
          pattern: '^arn[\\/\\:\\-\\_\\.a-zA-Z0-9]+$',
          minLength: 1,
          maxLength: 1024,
          description: 'ARN of the source from which the media artifacts are captured.',
        }),
        SinkType: Type.Literal('S3Bucket', {
          description:
            'Destination type to which the media artifacts are saved. You must use an S3 bucket. ',
        }),
        SinkArn: Type.String({
          pattern: '^arn[\\/\\:\\-\\_\\.a-zA-Z0-9]+$',
          minLength: 1,
          maxLength: 1024,
          description: 'The ARN of the sink type.',
        }),
        ClientRequestToken: Type.Optional(
          Type.String({
            pattern: '[-_a-zA-Z0-9]*',
            minLength: 2,
            maxLength: 64,
            description:
              'The unique identifier for the client request. The token makes the API request idempotent. Use a different token for different media pipeline requests.',
          }),
        ),
        ChimeSdkMeetingConfiguration: Type.Optional(
          Type.Object(
            {
              SourceConfiguration: Type.Optional(
                Type.Intersect([
                  SourceConfigurationSchema,
                  Type.Any({
                    description: 'The source configuration for a specified media capture pipeline.',
                  }),
                ]),
              ),
              ArtifactsConfiguration: Type.Optional(
                Type.Intersect([
                  ArtifactsConfigurationSchema,
                  Type.Any({
                    description:
                      'The configuration for the artifacts in an Amazon Chime SDK meeting.',
                  }),
                ]),
              ),
            },
            {
              description:
                'The configuration object of the Amazon Chime SDK meeting for a specified media capture pipeline. <code>SourceType</code> must be <code>ChimeSdkMeeting</code>.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/media-capture-pipelines/:mediaPipelineId',
    tbValidator(
      'param',
      Type.Object({
        mediaPipelineId: Type.String({
          pattern: '[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}',
        }),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/media-capture-pipelines/:mediaPipelineId',
    tbValidator(
      'param',
      Type.Object({
        mediaPipelineId: Type.String({
          pattern: '[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}',
        }),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
