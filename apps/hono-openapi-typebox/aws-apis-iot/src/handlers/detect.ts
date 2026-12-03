import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ResourceNotFoundExceptionSchema,
  InvalidRequestExceptionSchema,
  ThrottlingExceptionSchema,
  InternalFailureExceptionSchema,
  LimitExceededExceptionSchema,
  CancelDetectMitigationActionsTaskResponseSchema,
  DescribeDetectMitigationActionsTaskResponseSchema,
  ListDetectMitigationActionsExecutionsResponseSchema,
  ListDetectMitigationActionsTasksResponseSchema,
  TaskAlreadyExistsExceptionSchema,
  StartDetectMitigationActionsTaskResponseSchema,
  TargetViolationIdsForDetectMitigationActionsSchema,
  SecurityProfileNameSchema,
  BehaviorNameSchema,
  MitigationActionNameSchema,
  TimestampSchema,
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

export const detectHandler = new Hono()
  .put(
    '/detect/mitigationactions/tasks/:taskId/cancel',
    describeRoute({
      operationId: 'CancelDetectMitigationActionsTask',
      description:
        '<p> Cancels a Device Defender ML Detect mitigation action. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CancelDetectMitigationActionsTask</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CancelDetectMitigationActionsTaskResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '483': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          taskId: Type.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 128 }),
        }),
      ),
    ),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detect/mitigationactions/tasks/:taskId',
    describeRoute({
      operationId: 'DescribeDetectMitigationActionsTask',
      description:
        '<p> Gets information about a Device Defender ML Detect mitigation action. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeDetectMitigationActionsTask</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(DescribeDetectMitigationActionsTaskResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '483': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          taskId: Type.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 128 }),
        }),
      ),
    ),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/detect/mitigationactions/tasks/:taskId',
    describeRoute({
      operationId: 'StartDetectMitigationActionsTask',
      description:
        '<p> Starts a Device Defender ML Detect mitigation actions task. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">StartDetectMitigationActionsTask</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StartDetectMitigationActionsTaskResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'TaskAlreadyExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TaskAlreadyExistsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          taskId: Type.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 128 }),
        }),
      ),
    ),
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
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          target: Type.Object(
            {
              violationIds: Type.Optional(
                Type.Intersect([
                  TargetViolationIdsForDetectMitigationActionsSchema,
                  Type.Any({ description: ' The unique identifiers of the violations. ' }),
                ]),
              ),
              securityProfileName: Type.Optional(
                Type.Intersect([
                  SecurityProfileNameSchema,
                  Type.Any({ description: ' The name of the security profile. ' }),
                ]),
              ),
              behaviorName: Type.Optional(
                Type.Intersect([
                  BehaviorNameSchema,
                  Type.Any({ description: ' The name of the behavior. ' }),
                ]),
              ),
            },
            { description: ' The target of a mitigation action task. ' },
          ),
          actions: Type.Array(MitigationActionNameSchema, {
            minItems: 1,
            maxItems: 5,
            description: ' The actions to be performed when a device has unexpected behavior. ',
          }),
          violationEventOccurrenceRange: Type.Optional(
            Type.Object(
              {
                startTime: Type.Optional(
                  Type.Intersect([
                    TimestampSchema,
                    Type.Any({
                      description:
                        ' The start date and time of a time period in which violation events occurred. ',
                    }),
                  ]),
                ),
                endTime: Type.Optional(
                  Type.Intersect([
                    TimestampSchema,
                    Type.Any({
                      description:
                        ' The end date and time of a time period in which violation events occurred. ',
                    }),
                  ]),
                ),
              },
              {
                description:
                  ' Specifies the time period of which violation events occurred between. ',
              },
            ),
          ),
          includeOnlyActiveViolations: Type.Optional(
            Type.Boolean({ description: ' Specifies to list only active violations. ' }),
          ),
          includeSuppressedAlerts: Type.Optional(
            Type.Boolean({ description: ' Specifies to include suppressed alerts. ' }),
          ),
          clientRequestToken: Type.String({
            pattern: '^[a-zA-Z0-9-_]+$',
            minLength: 1,
            maxLength: 64,
            description:
              ' Each mitigation action task must have a unique client request token. If you try to create a new task with the same token as a task that already exists, an exception occurs. If you omit this value, Amazon Web Services SDKs will automatically generate a unique client request. ',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detect/mitigationactions/executions',
    describeRoute({
      operationId: 'ListDetectMitigationActionsExecutions',
      description:
        '<p> Lists mitigation actions executions for a Device Defender ML Detect Security Profile. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListDetectMitigationActionsExecutions</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(ListDetectMitigationActionsExecutionsResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '482': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          taskId: Type.Optional(
            Type.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 128 }),
          ),
          violationId: Type.Optional(
            Type.String({ pattern: '[a-zA-Z0-9\\-]+', minLength: 1, maxLength: 128 }),
          ),
          thingName: Type.Optional(Type.String({ minLength: 1, maxLength: 128 })),
          startTime: Type.Optional(Type.String({ format: 'date-time' })),
          endTime: Type.Optional(Type.String({ format: 'date-time' })),
          maxResults: Type.Optional(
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
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          nextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detect/mitigationactions/tasks#startTime&endTime',
    describeRoute({
      operationId: 'ListDetectMitigationActionsTasks',
      description:
        '<p> List of Device Defender ML Detect mitigation actions tasks. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListDetectMitigationActionsTasks</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListDetectMitigationActionsTasksResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '482': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          maxResults: Type.Optional(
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
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          nextToken: Type.Optional(Type.String()),
          startTime: Type.String({ format: 'date-time' }),
          endTime: Type.String({ format: 'date-time' }),
        }),
      ),
    ),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
