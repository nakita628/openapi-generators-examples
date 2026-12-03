import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        HumanLoopName: type('string')
          .and(/^[a-z0-9](-*[a-z0-9])*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
      }),
    ),
    validator(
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
      type({
        HumanLoopName: type('string')
          .and(/^[a-z0-9](-*[a-z0-9])*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
      }),
    ),
    validator(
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
    validator(
      'json',
      type({
        HumanLoopName: type('string')
          .and(/^[a-z0-9](-*[a-z0-9])*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
          .describe('The name of the human loop.'),
        FlowDefinitionArn: type('string')
          .and(/arn:aws[a-z\-]*:sagemaker:[a-z0-9\-]*:[0-9]{12}:flow-definition\/.*/)
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of the flow definition associated with this human loop.',
          ),
        HumanLoopInput: type({
          'InputContent?': type(InputContentSchema).and(
            type('unknown').describe(
              'Serialized input from the human loop. The input must be a string representation of a file in JSON format.',
            ),
          ),
        }).describe('An object containing the human loop input in JSON format.'),
        'DataAttributes?': type({
          'ContentClassifiers?': type(ContentClassifiersSchema).and(
            type('unknown').describe(
              '<p>Declares that your content is free of personally identifiable information or adult content.</p> <p>Amazon SageMaker can restrict the Amazon Mechanical Turk workers who can view your task based on this information.</p>',
            ),
          ),
        }).describe(
          'Attributes of the data specified by the customer. Use these to describe the data to be labeled.',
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
    validator(
      'json',
      type({
        HumanLoopName: type('string')
          .and(/^[a-z0-9](-*[a-z0-9])*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
          .describe('The name of the human loop that you want to stop.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
