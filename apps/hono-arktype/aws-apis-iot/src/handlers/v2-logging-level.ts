import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { LogTargetTypeSchema, LogTargetNameSchema } from '../components'

export const v2LoggingLevelHandler = new Hono()
  .get(
    '/v2LoggingLevel',
    sValidator(
      'query',
      type({
        'targetType?': "'DEFAULT' | 'THING_GROUP' | 'CLIENT_ID' | 'SOURCE_IP' | 'PRINCIPAL_ID'",
        'nextToken?': 'string',
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2LoggingLevel',
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        logTarget: type({
          'targetType?': type(LogTargetTypeSchema).and(
            type('unknown').describe('The target type.'),
          ),
          'targetName?': type(LogTargetNameSchema).and(
            type('unknown').describe('The target name.'),
          ),
        }).describe('A log target.'),
        logLevel: type("'DEBUG' | 'INFO' | 'ERROR' | 'WARN' | 'DISABLED'").describe(
          'The log level.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
