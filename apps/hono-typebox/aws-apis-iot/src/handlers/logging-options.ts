import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { AwsArnSchema, LogLevelSchema } from '../components'

export const loggingOptionsHandler = new Hono()
  .get(
    '/loggingOptions',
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
    '/loggingOptions',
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
        loggingOptionsPayload: Type.Object(
          {
            roleArn: Type.Optional(
              Type.Intersect([
                AwsArnSchema,
                Type.Any({ description: 'The ARN of the IAM role that grants access.' }),
              ]),
            ),
            logLevel: Type.Optional(
              Type.Intersect([LogLevelSchema, Type.Any({ description: 'The log level.' })]),
            ),
          },
          { description: 'Describes the logging options payload.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
