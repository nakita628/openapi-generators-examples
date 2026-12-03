import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidParameterExceptionSchema,
  AccessDeniedExceptionSchema,
  InternalServerErrorSchema,
  ThrottlingExceptionSchema,
  ProvisionedThroughputExceededExceptionSchema,
  IdempotentParameterMismatchExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InvalidS3ObjectExceptionSchema,
  LimitExceededExceptionSchema,
  VideoTooLargeExceptionSchema,
  StartFaceSearchResponseSchema,
  StartFaceSearchRequestSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const xAmzTargetRekognitionServiceStartFaceSearchHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.StartFaceSearch',
  describeRoute({
    operationId: 'StartFaceSearch',
    description:
      '<p>Starts the asynchronous search for faces in a collection that match the faces of persons detected in a stored video.</p> <p>The video must be stored in an Amazon S3 bucket. Use <a>Video</a> to specify the bucket name and the filename of the video. <code>StartFaceSearch</code> returns a job identifier (<code>JobId</code>) which you use to get the search results once the search has completed. When searching is finished, Amazon Rekognition Video publishes a completion status to the Amazon Simple Notification Service topic that you specify in <code>NotificationChannel</code>. To get the search results, first check that the status value published to the Amazon SNS topic is <code>SUCCEEDED</code>. If so, call <a>GetFaceSearch</a> and pass the job identifier (<code>JobId</code>) from the initial call to <code>StartFaceSearch</code>. For more information, see <a href="https://docs.aws.amazon.com/rekognition/latest/dg/procedure-person-search-videos.html">Searching stored videos for faces</a>. </p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(StartFaceSearchResponseSchema)),
          },
        },
      },
      '480': {
        description: 'AccessDeniedException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)) },
        },
      },
      '481': {
        description: 'IdempotentParameterMismatchException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(IdempotentParameterMismatchExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidS3ObjectException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidS3ObjectExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InternalServerError',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InternalServerErrorSchema)) },
        },
      },
      '485': {
        description: 'VideoTooLargeException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(VideoTooLargeExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'ProvisionedThroughputExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ProvisionedThroughputExceededExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'ThrottlingException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
        },
      },
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-target': Type.Literal('RekognitionService.StartFaceSearch'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(StartFaceSearchRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
