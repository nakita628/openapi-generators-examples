import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { LogTargetTypeSchema, LogTargetNameSchema } from '../components'

export const v2LoggingLevelHandler = new Hono()
  .get(
    '/v2LoggingLevel',
    tbValidator(
      'query',
      Type.Object({
        targetType: Type.Optional(
          Type.Union([
            Type.Literal('DEFAULT'),
            Type.Literal('THING_GROUP'),
            Type.Literal('CLIENT_ID'),
            Type.Literal('SOURCE_IP'),
            Type.Literal('PRINCIPAL_ID'),
          ]),
        ),
        nextToken: Type.Optional(Type.String()),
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
    '/v2LoggingLevel',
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
        logTarget: Type.Object(
          {
            targetType: Type.Optional(
              Type.Intersect([LogTargetTypeSchema, Type.Any({ description: 'The target type.' })]),
            ),
            targetName: Type.Optional(
              Type.Intersect([LogTargetNameSchema, Type.Any({ description: 'The target name.' })]),
            ),
          },
          { description: 'A log target.' },
        ),
        logLevel: Type.Union(
          [
            Type.Literal('DEBUG'),
            Type.Literal('INFO'),
            Type.Literal('ERROR'),
            Type.Literal('WARN'),
            Type.Literal('DISABLED'),
          ],
          { description: 'The log level.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
