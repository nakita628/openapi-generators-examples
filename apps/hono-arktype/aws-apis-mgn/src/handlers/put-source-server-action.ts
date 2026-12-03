import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SsmExternalParameterSchema, SsmParameterStoreParametersSchema } from '../components'

export const putSourceServerActionHandler = new Hono().post(
  '/PutSourceServerAction',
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
      actionID: type('string')
        .and(/[0-9a-zA-Z]$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Source server post migration custom action ID.'),
      actionName: type('string')
        .and(/^[^\s\x00]( *[^\s\x00])*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Source server post migration custom action name.'),
      'active?': type('boolean').describe(
        'Source server post migration custom action active status.',
      ),
      'category?': type(
        "'DISASTER_RECOVERY' | 'OPERATING_SYSTEM' | 'LICENSE_AND_SUBSCRIPTION' | 'VALIDATION' | 'OBSERVABILITY' | 'SECURITY' | 'NETWORKING' | 'CONFIGURATION' | 'BACKUP' | 'OTHER'",
      ).describe('Source server post migration custom action category.'),
      'description?': type('string')
        .and(/^[0-9a-zA-Z ():\/.,'-_#*; ]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Source server post migration custom action description.'),
      documentIdentifier: type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Source server post migration custom action document identifier.'),
      'documentVersion?': type('string')
        .and(/^(\$DEFAULT|\$LATEST|[0-9]+)$/)
        .describe('Source server post migration custom action document version.'),
      'externalParameters?': type({ '[string]': SsmExternalParameterSchema }).describe(
        'Source server post migration custom action external parameters.',
      ),
      'mustSucceedForCutover?': type('boolean').describe(
        'Source server post migration custom action must succeed for cutover.',
      ),
      order: type('number.integer >= 1001 & number.integer <= 10000').describe(
        'Source server post migration custom action order.',
      ),
      'parameters?': type({ '[string]': SsmParameterStoreParametersSchema }).describe(
        'Source server post migration custom action parameters.',
      ),
      sourceServerID: type('string')
        .and(/^s-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
        .describe('Source server ID.'),
      'timeoutSeconds?': type('number.integer >= 1').describe(
        'Source server post migration custom action timeout in seconds.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
