import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TagValueSchema } from '../components'

export const applicationsHandler = new Hono()
  .get(
    '/applications',
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(
          Type.String({ pattern: '^[A-Za-z0-9+/=]+$', minLength: 1, maxLength: 2048 }),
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
  .post(
    '/applications',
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
        applicationName: Type.String({
          pattern: '^[ -~]*$',
          minLength: 1,
          maxLength: 100,
          description: 'The name of the web application.',
        }),
        applicationDescription: Type.Optional(
          Type.String({
            pattern: '^[ -~]*$',
            minLength: 1,
            maxLength: 2048,
            description: 'An optional description of the web application.',
          }),
        ),
        clientToken: Type.Optional(
          Type.String({
            pattern: '^[a-zA-Z0-9-_]+$',
            minLength: 1,
            maxLength: 64,
            description:
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          }),
        ),
        roleArn: Type.String({
          pattern: '^arn:[!-~]+$',
          minLength: 1,
          maxLength: 1600,
          description:
            '<p>The ARN of the role that the web application assumes when it interacts with AWS IoT Core.</p> <note> <p>The name of the role must be in the form <code>AWSIotFleetHub_<i>random_string</i> </code>.</p> </note>',
        }),
        tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 1,
            maxProperties: 50,
            description:
              'A set of key/value pairs that you can use to manage the web application resource.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/applications/:applicationId',
    tbValidator(
      'param',
      Type.Object({
        applicationId: Type.String({
          pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
          minLength: 36,
          maxLength: 36,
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
    '/applications/:applicationId',
    tbValidator(
      'param',
      Type.Object({
        applicationId: Type.String({
          pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
          minLength: 36,
          maxLength: 36,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        clientToken: Type.Optional(
          Type.String({ pattern: '^[a-zA-Z0-9-_]+$', minLength: 1, maxLength: 64 }),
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
  .patch(
    '/applications/:applicationId',
    tbValidator(
      'param',
      Type.Object({
        applicationId: Type.String({
          pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
          minLength: 36,
          maxLength: 36,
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
    tbValidator(
      'json',
      Type.Object({
        applicationName: Type.Optional(
          Type.String({
            pattern: '^[ -~]*$',
            minLength: 1,
            maxLength: 100,
            description: 'The name of the web application.',
          }),
        ),
        applicationDescription: Type.Optional(
          Type.String({
            pattern: '^[ -~]*$',
            minLength: 1,
            maxLength: 2048,
            description: 'An optional description of the web application.',
          }),
        ),
        clientToken: Type.Optional(
          Type.String({
            pattern: '^[a-zA-Z0-9-_]+$',
            minLength: 1,
            maxLength: 64,
            description:
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
