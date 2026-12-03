import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  DeleteHumanLoopResponseSchema,
  ValidationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  InternalServerExceptionSchema,
  DescribeHumanLoopResponseSchema,
  StartHumanLoopResponseSchema,
  InputContentSchema,
  ContentClassifiersSchema,
  ServiceQuotaExceededExceptionSchema,
  ConflictExceptionSchema,
  StopHumanLoopResponseSchema,
} from '../components'

export const humanLoopsHandler = new Hono()
  .get(
    '/human-loops/:HumanLoopName',
    describeRoute({
      operationId: 'DescribeHumanLoop',
      description:
        'Returns information about the specified human loop. If the human loop was deleted, this operation will return a <code>ResourceNotFoundException</code> error. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DescribeHumanLoopResponseSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        HumanLoopName: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9](-*[a-z0-9])*$/),
          v.minCodePoints(1),
          v.maxCodePoints(63),
        ),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/human-loops/:HumanLoopName',
    describeRoute({
      operationId: 'DeleteHumanLoop',
      description:
        '<p>Deletes the specified human loop for a flow definition.</p> <p>If the human loop was deleted, this operation will return a <code>ResourceNotFoundException</code>. </p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteHumanLoopResponseSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        HumanLoopName: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9](-*[a-z0-9])*$/),
          v.minCodePoints(1),
          v.maxCodePoints(63),
        ),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/human-loops',
    describeRoute({
      operationId: 'StartHumanLoop',
      description: 'Starts a human loop, provided that at least one activation condition is met.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(StartHumanLoopResponseSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '482': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) },
          },
        },
        '483': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '484': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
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
        HumanLoopName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-z0-9](-*[a-z0-9])*$/),
            v.minCodePoints(1),
            v.maxCodePoints(63),
          ),
          v.description('The name of the human loop.'),
        ),
        FlowDefinitionArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/arn:aws[a-z\-]*:sagemaker:[a-z0-9\-]*:[0-9]{12}:flow-definition\/.*/),
            v.maxCodePoints(1024),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the flow definition associated with this human loop.',
          ),
        ),
        HumanLoopInput: v.pipe(
          v.partial(
            v.object({
              InputContent: v.intersect([
                InputContentSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Serialized input from the human loop. The input must be a string representation of a file in JSON format.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('An object containing the human loop input in JSON format.'),
        ),
        DataAttributes: v.optional(
          v.pipe(
            v.partial(
              v.object({
                ContentClassifiers: v.intersect([
                  ContentClassifiersSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>Declares that your content is free of personally identifiable information or adult content.</p> <p>Amazon SageMaker can restrict the Amazon Mechanical Turk workers who can view your task based on this information.</p>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Attributes of the data specified by the customer. Use these to describe the data to be labeled.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/human-loops/stop',
    describeRoute({
      operationId: 'StopHumanLoop',
      description: 'Stops the specified human loop.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(StopHumanLoopResponseSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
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
        HumanLoopName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-z0-9](-*[a-z0-9])*$/),
            v.minCodePoints(1),
            v.maxCodePoints(63),
          ),
          v.description('The name of the human loop that you want to stop.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
