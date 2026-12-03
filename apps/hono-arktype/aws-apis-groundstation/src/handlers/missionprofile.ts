import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StringSchema, DataflowEdgeSchema, KeyAliasArnSchema, KeyArnSchema } from '../components'

export const missionprofileHandler = new Hono()
  .get(
    '/missionprofile',
    sValidator(
      'query',
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 100'),
        'nextToken?': type('string')
          .and(/^[A-Za-z0-9-\/+_.=]+$/)
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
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
    '/missionprofile',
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
        'contactPostPassDurationSeconds?': type(
          'number.integer >= 0 & number.integer <= 21600',
        ).describe(
          'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
        ),
        'contactPrePassDurationSeconds?': type(
          'number.integer >= 0 & number.integer <= 21600',
        ).describe(
          'Amount of time prior to contact start you’d like to receive a CloudWatch event indicating an upcoming pass.',
        ),
        dataflowEdges: type(type(DataflowEdgeSchema).array())
          .and(type('0 <= unknown[] <= 500'))
          .describe(
            'A list of lists of ARNs. Each list of ARNs is an edge, with a <i>from</i> <code>Config</code> and a <i>to</i> <code>Config</code>.',
          ),
        minimumViableContactDurationSeconds: type(
          'number.integer >= 1 & number.integer <= 21600',
        ).describe(
          'Smallest amount of time in seconds that you’d like to see for an available contact. AWS Ground Station will not present you with contacts shorter than this duration.',
        ),
        name: type('string')
          .and(/^[ a-zA-Z0-9_:-]{1,256}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Name of a mission profile.'),
        'streamsKmsKey?': type({
          'kmsAliasArn?': type(KeyAliasArnSchema).and(type('unknown').describe('KMS Alias Arn.')),
          'kmsKeyArn?': type(KeyArnSchema).and(type('unknown').describe('KMS Key Arn.')),
        }).describe('AWS Key Management Service (KMS) Key.'),
        'streamsKmsRole?': type('string').describe(
          'Role to use for encrypting streams with KMS key.',
        ),
        'tags?': type({ '[string]': StringSchema }).describe('Tags assigned to a mission profile.'),
        trackingConfigArn: type('string').describe('ARN of a tracking <code>Config</code>.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/missionprofile/:missionProfileId',
    sValidator(
      'param',
      type({
        missionProfileId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
  .put(
    '/missionprofile/:missionProfileId',
    sValidator(
      'param',
      type({
        missionProfileId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
    sValidator(
      'json',
      type({
        'contactPostPassDurationSeconds?': type(
          'number.integer >= 0 & number.integer <= 21600',
        ).describe(
          'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
        ),
        'contactPrePassDurationSeconds?': type(
          'number.integer >= 0 & number.integer <= 21600',
        ).describe(
          'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
        ),
        'dataflowEdges?': type(type(DataflowEdgeSchema).array())
          .and(type('0 <= unknown[] <= 500'))
          .describe(
            'A list of lists of ARNs. Each list of ARNs is an edge, with a <i>from</i> <code>Config</code> and a <i>to</i> <code>Config</code>.',
          ),
        'minimumViableContactDurationSeconds?': type(
          'number.integer >= 1 & number.integer <= 21600',
        ).describe(
          'Smallest amount of time in seconds that you’d like to see for an available contact. AWS Ground Station will not present you with contacts shorter than this duration.',
        ),
        'name?': type('string')
          .and(/^[ a-zA-Z0-9_:-]{1,256}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Name of a mission profile.'),
        'streamsKmsKey?': type({
          'kmsAliasArn?': type(KeyAliasArnSchema).and(type('unknown').describe('KMS Alias Arn.')),
          'kmsKeyArn?': type(KeyArnSchema).and(type('unknown').describe('KMS Key Arn.')),
        }).describe('AWS Key Management Service (KMS) Key.'),
        'streamsKmsRole?': type('string').describe(
          'Role to use for encrypting streams with KMS key.',
        ),
        'trackingConfigArn?': type('string').describe('ARN of a tracking <code>Config</code>.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/missionprofile/:missionProfileId',
    sValidator(
      'param',
      type({
        missionProfileId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
