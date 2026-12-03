import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  TargetViolationIdsForDetectMitigationActionsSchema,
  SecurityProfileNameSchema,
  BehaviorNameSchema,
  MitigationActionNameSchema,
  TimestampSchema,
} from '../components'

export const detectHandler = new Hono()
  .put(
    '/detect/mitigationactions/tasks/:taskId/cancel',
    tbValidator(
      'param',
      Type.Object({
        taskId: Type.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 128 }),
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
  .get(
    '/detect/mitigationactions/tasks/:taskId',
    tbValidator(
      'param',
      Type.Object({
        taskId: Type.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 128 }),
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
  .put(
    '/detect/mitigationactions/tasks/:taskId',
    tbValidator(
      'param',
      Type.Object({
        taskId: Type.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 128 }),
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detect/mitigationactions/executions',
    tbValidator(
      'query',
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
  .get(
    '/detect/mitigationactions/tasks#startTime&endTime',
    tbValidator(
      'query',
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
