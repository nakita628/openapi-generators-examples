import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ValidationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  AccessDeniedExceptionSchema,
  TooManyRequestsExceptionSchema,
  InternalServerExceptionSchema,
  FrequencySchema,
  UpdateAnomalyDetectorResponseSchema,
} from '../components'

export const updateAnomalyDetectorHandler = new Hono().post(
  '/UpdateAnomalyDetector',
  describeRoute({
    operationId: 'UpdateAnomalyDetector',
    description:
      "Updates a detector. After activation, you can only change a detector's ingestion delay and description.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateAnomalyDetectorResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '482': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '483': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '484': {
        description: 'TooManyRequestsException',
        content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
      },
    },
  }),
  validator(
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
  validator(
    'json',
    v.object({
      AnomalyDetectorArn: v.pipe(
        v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
        v.description('The ARN of the detector to update.'),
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
          v.description('The Amazon Resource Name (ARN) of an AWS KMS encryption key.'),
        ),
      ),
      AnomalyDetectorDescription: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('The updated detector description.'),
        ),
      ),
      AnomalyDetectorConfig: v.optional(
        v.pipe(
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
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
