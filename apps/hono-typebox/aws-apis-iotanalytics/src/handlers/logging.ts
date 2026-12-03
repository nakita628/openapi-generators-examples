import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { RoleArnSchema, LoggingLevelSchema, LoggingEnabledSchema } from '../components'

export const loggingHandler = new Hono()
  .get(
    '/logging',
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
    '/logging',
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
        loggingOptions: Type.Object(
          {
            roleArn: Type.Optional(
              Type.Intersect([
                RoleArnSchema,
                Type.Any({
                  description:
                    'The ARN of the role that grants permission to IoT Analytics to perform logging.',
                }),
              ]),
            ),
            level: Type.Optional(
              Type.Intersect([
                LoggingLevelSchema,
                Type.Any({ description: 'The logging level. Currently, only ERROR is supported.' }),
              ]),
            ),
            enabled: Type.Optional(
              Type.Intersect([
                LoggingEnabledSchema,
                Type.Any({ description: 'If true, logging is enabled for IoT Analytics.' }),
              ]),
            ),
          },
          { description: 'Information about logging options.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
