import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  PolicyDocumentTypeSchema,
  ActionNameTypeSchema,
  ResourceNameTypeSchema,
  ContextKeyNameTypeSchema,
  ContextKeyTypeEnumSchema,
  ContextKeyValueTypeSchema,
} from '../components'

export const actionSimulatePrincipalPolicyHandler = new Hono()
  .get(
    '/#Action=SimulatePrincipalPolicy',
    sValidator(
      'query',
      type({
        PolicySourceArn: type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
          ),
        'PolicyInputList?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(PolicyDocumentTypeSchema).array(),
        ),
        'PermissionsBoundaryPolicyInputList?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(PolicyDocumentTypeSchema).array(),
        ),
        ActionNames: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ActionNameTypeSchema).array(),
        ),
        'ResourceArns?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ResourceNameTypeSchema).array(),
        ),
        'ResourcePolicy?': type('string')
          .and(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 131072 || ctx.mustBe('at most 131072 characters'),
          ),
        'ResourceOwner?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'CallerArn?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'ContextEntries?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'ContextKeyName?': type(ContextKeyNameTypeSchema).and(
                type('unknown').describe(
                  'The full name of a condition context key, including the service prefix. For example, <code>aws:SourceIp</code> or <code>s3:VersionId</code>.',
                ),
              ),
              'ContextKeyValues?': type(
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(ContextKeyValueTypeSchema).array(),
                ),
              ).and(
                type('unknown').describe(
                  'The value (or values, if the condition context key supports multiple values) to provide to the simulation when the key is referenced by a <code>Condition</code> element in an input policy.',
                ),
              ),
              'ContextKeyType?': type(ContextKeyTypeEnumSchema).and(
                type('unknown').describe(
                  'The data type of the value (or values) specified in the <code>ContextKeyValues</code> parameter.',
                ),
              ),
            }).describe(
              '<p>Contains information about a condition context key. It includes the name of the key and specifies the value (or values, if the context key supports multiple values) to use in the simulation. This information is used when evaluating the <code>Condition</code> elements of the input policies.</p> <p>This data type is used as an input parameter to <a>SimulateCustomPolicy</a> and <a>SimulatePrincipalPolicy</a>.</p>',
            ),
          ).array(),
        ),
        'ResourceHandlingOption?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'MaxItems?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'Marker?': type('string')
          .and(/[\u0020-\u00FF]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters')),
        Action: "'SimulatePrincipalPolicy'",
        Version: "'2010-05-08'",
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
    '/#Action=SimulatePrincipalPolicy',
    sValidator(
      'query',
      type({
        'MaxItems?': 'string',
        'Marker?': 'string',
        Action: "'SimulatePrincipalPolicy'",
        Version: "'2010-05-08'",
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
