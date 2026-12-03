import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { OnSuccessSchema, OnFailureSchema } from '../components'

export const _20190925Handler = new Hono()
  .get(
    '/2019-09-25/functions/:FunctionName/event-invoke-config',
    tbValidator(
      'param',
      Type.Object({
        FunctionName: Type.String({
          pattern:
            '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
          minLength: 1,
          maxLength: 140,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        Qualifier: Type.Optional(
          Type.String({ pattern: '(|[a-zA-Z0-9$_-]+)', minLength: 1, maxLength: 128 }),
        ),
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
    '/2019-09-25/functions/:FunctionName/event-invoke-config',
    tbValidator(
      'param',
      Type.Object({
        FunctionName: Type.String({
          pattern:
            '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
          minLength: 1,
          maxLength: 140,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        Qualifier: Type.Optional(
          Type.String({ pattern: '(|[a-zA-Z0-9$_-]+)', minLength: 1, maxLength: 128 }),
        ),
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
        MaximumRetryAttempts: Type.Optional(
          Type.Integer({
            minimum: 0,
            maximum: 2,
            description: 'The maximum number of times to retry when the function returns an error.',
          }),
        ),
        MaximumEventAgeInSeconds: Type.Optional(
          Type.Integer({
            minimum: 60,
            maximum: 21600,
            description:
              'The maximum age of a request that Lambda sends to a function for processing.',
          }),
        ),
        DestinationConfig: Type.Optional(
          Type.Object(
            {
              OnSuccess: Type.Optional(
                Type.Intersect([
                  OnSuccessSchema,
                  Type.Any({
                    description: 'The destination configuration for successful invocations.',
                  }),
                ]),
              ),
              OnFailure: Type.Optional(
                Type.Intersect([
                  OnFailureSchema,
                  Type.Any({
                    description: 'The destination configuration for failed invocations.',
                  }),
                ]),
              ),
            },
            {
              description:
                'A configuration object that specifies the destination of an event after Lambda processes it.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2019-09-25/functions/:FunctionName/event-invoke-config',
    tbValidator(
      'param',
      Type.Object({
        FunctionName: Type.String({
          pattern:
            '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
          minLength: 1,
          maxLength: 140,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        Qualifier: Type.Optional(
          Type.String({ pattern: '(|[a-zA-Z0-9$_-]+)', minLength: 1, maxLength: 128 }),
        ),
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
        MaximumRetryAttempts: Type.Optional(
          Type.Integer({
            minimum: 0,
            maximum: 2,
            description: 'The maximum number of times to retry when the function returns an error.',
          }),
        ),
        MaximumEventAgeInSeconds: Type.Optional(
          Type.Integer({
            minimum: 60,
            maximum: 21600,
            description:
              'The maximum age of a request that Lambda sends to a function for processing.',
          }),
        ),
        DestinationConfig: Type.Optional(
          Type.Object(
            {
              OnSuccess: Type.Optional(
                Type.Intersect([
                  OnSuccessSchema,
                  Type.Any({
                    description: 'The destination configuration for successful invocations.',
                  }),
                ]),
              ),
              OnFailure: Type.Optional(
                Type.Intersect([
                  OnFailureSchema,
                  Type.Any({
                    description: 'The destination configuration for failed invocations.',
                  }),
                ]),
              ),
            },
            {
              description:
                'A configuration object that specifies the destination of an event after Lambda processes it.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2019-09-25/functions/:FunctionName/event-invoke-config',
    tbValidator(
      'param',
      Type.Object({
        FunctionName: Type.String({
          pattern:
            '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
          minLength: 1,
          maxLength: 140,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        Qualifier: Type.Optional(
          Type.String({ pattern: '(|[a-zA-Z0-9$_-]+)', minLength: 1, maxLength: 128 }),
        ),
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
    '/2019-09-25/functions/:FunctionName/event-invoke-config/list',
    tbValidator(
      'param',
      Type.Object({
        FunctionName: Type.String({
          pattern:
            '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
          minLength: 1,
          maxLength: 140,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        Marker: Type.Optional(Type.String()),
        MaxItems: Type.Optional(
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
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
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
