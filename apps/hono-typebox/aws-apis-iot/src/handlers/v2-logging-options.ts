import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const v2LoggingOptionsHandler = new Hono()
  .get(
    '/v2LoggingOptions',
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
    '/v2LoggingOptions',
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
        roleArn: Type.Optional(
          Type.String({
            description: 'The ARN of the role that allows IoT to write to Cloudwatch logs.',
          }),
        ),
        defaultLogLevel: Type.Optional(
          Type.Union(
            [
              Type.Literal('DEBUG'),
              Type.Literal('INFO'),
              Type.Literal('ERROR'),
              Type.Literal('WARN'),
              Type.Literal('DISABLED'),
            ],
            { description: 'The default logging level.' },
          ),
        ),
        disableAllLogs: Type.Optional(
          Type.Boolean({ description: 'If true all logs are disabled. The default is false.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
