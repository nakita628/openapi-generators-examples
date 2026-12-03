import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  AmazonResourceNameSchema,
  LoggingLevelSchema,
  LoggingEnabledSchema,
  DetectorDebugOptionsSchema,
} from '../components'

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
                AmazonResourceNameSchema,
                Type.Any({
                  description:
                    'The ARN of the role that grants permission to AWS IoT Events to perform logging.',
                }),
              ]),
            ),
            level: Type.Optional(
              Type.Intersect([LoggingLevelSchema, Type.Any({ description: 'The logging level.' })]),
            ),
            enabled: Type.Optional(
              Type.Intersect([
                LoggingEnabledSchema,
                Type.Any({ description: 'If TRUE, logging is enabled for AWS IoT Events.' }),
              ]),
            ),
            detectorDebugOptions: Type.Optional(
              Type.Intersect([
                DetectorDebugOptionsSchema,
                Type.Any({
                  description:
                    'Information that identifies those detector models and their detectors (instances) for which the logging level is given.',
                }),
              ]),
            ),
          },
          { description: 'The values of the AWS IoT Events logging options.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
