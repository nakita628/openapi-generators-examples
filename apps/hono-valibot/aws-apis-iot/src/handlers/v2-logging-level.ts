import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { LogTargetTypeSchema, LogTargetNameSchema } from '../components'

export const v2LoggingLevelHandler = new Hono()
  .get(
    '/v2LoggingLevel',
    sValidator(
      'query',
      v.partial(
        v.object({
          targetType: v.picklist([
            'DEFAULT',
            'THING_GROUP',
            'CLIENT_ID',
            'SOURCE_IP',
            'PRINCIPAL_ID',
          ]),
          nextToken: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2LoggingLevel',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        logTarget: v.pipe(
          v.partial(
            v.object({
              targetType: v.intersect([
                LogTargetTypeSchema,
                v.pipe(v.any(), v.description('The target type.')),
              ]),
              targetName: v.intersect([
                LogTargetNameSchema,
                v.pipe(v.any(), v.description('The target name.')),
              ]),
            }),
          ),
          v.description('A log target.'),
        ),
        logLevel: v.pipe(
          v.picklist(['DEBUG', 'INFO', 'ERROR', 'WARN', 'DISABLED']),
          v.description('The log level.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
