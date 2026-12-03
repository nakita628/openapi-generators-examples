import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  TagSchema,
  UpdateDeviceCertificateParamsSchema,
  UpdateCACertificateParamsSchema,
  AddThingsToThingGroupParamsSchema,
  ReplaceDefaultPolicyVersionParamsSchema,
  EnableIoTLoggingParamsSchema,
  PublishFindingToSnsParamsSchema,
} from '../components'

export const mitigationactionsHandler = new Hono()
  .get(
    '/mitigationactions/actions/:actionName',
    sValidator(
      'param',
      type({
        actionName: type('string')
          .and(/[a-zA-Z0-9_-]+/)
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
  .post(
    '/mitigationactions/actions/:actionName',
    sValidator(
      'param',
      type({
        actionName: type('string')
          .and(/[a-zA-Z0-9_-]+/)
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
        roleArn: type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The ARN of the IAM role that is used to apply the mitigation action.'),
        actionParams: type({
          'updateDeviceCertificateParams?': type(UpdateDeviceCertificateParamsSchema).and(
            type('unknown').describe(
              'Parameters to define a mitigation action that changes the state of the device certificate to inactive.',
            ),
          ),
          'updateCACertificateParams?': type(UpdateCACertificateParamsSchema).and(
            type('unknown').describe(
              'Parameters to define a mitigation action that changes the state of the CA certificate to inactive.',
            ),
          ),
          'addThingsToThingGroupParams?': type(AddThingsToThingGroupParamsSchema).and(
            type('unknown').describe(
              'Parameters to define a mitigation action that moves devices associated with a certificate to one or more specified thing groups, typically for quarantine.',
            ),
          ),
          'replaceDefaultPolicyVersionParams?': type(ReplaceDefaultPolicyVersionParamsSchema).and(
            type('unknown').describe(
              'Parameters to define a mitigation action that adds a blank policy to restrict permissions.',
            ),
          ),
          'enableIoTLoggingParams?': type(EnableIoTLoggingParamsSchema).and(
            type('unknown').describe(
              'Parameters to define a mitigation action that enables Amazon Web Services IoT Core logging at a specified level of detail.',
            ),
          ),
          'publishFindingToSnsParams?': type(PublishFindingToSnsParamsSchema).and(
            type('unknown').describe(
              'Parameters to define a mitigation action that publishes findings to Amazon Simple Notification Service (Amazon SNS. You can implement your own custom actions in response to the Amazon SNS messages.',
            ),
          ),
        }).describe(
          'The set of parameters for this mitigation action. You can specify only one type of parameter (in other words, you can apply only one action for each defined mitigation action).',
        ),
        'tags?': type(TagSchema)
          .array()
          .describe('Metadata that can be used to manage the mitigation action.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mitigationactions/actions/:actionName',
    sValidator(
      'param',
      type({
        actionName: type('string')
          .and(/[a-zA-Z0-9_-]+/)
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
  .patch(
    '/mitigationactions/actions/:actionName',
    sValidator(
      'param',
      type({
        actionName: type('string')
          .and(/[a-zA-Z0-9_-]+/)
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
        'roleArn?': type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The ARN of the IAM role that is used to apply the mitigation action.'),
        'actionParams?': type({
          'updateDeviceCertificateParams?': type(UpdateDeviceCertificateParamsSchema).and(
            type('unknown').describe(
              'Parameters to define a mitigation action that changes the state of the device certificate to inactive.',
            ),
          ),
          'updateCACertificateParams?': type(UpdateCACertificateParamsSchema).and(
            type('unknown').describe(
              'Parameters to define a mitigation action that changes the state of the CA certificate to inactive.',
            ),
          ),
          'addThingsToThingGroupParams?': type(AddThingsToThingGroupParamsSchema).and(
            type('unknown').describe(
              'Parameters to define a mitigation action that moves devices associated with a certificate to one or more specified thing groups, typically for quarantine.',
            ),
          ),
          'replaceDefaultPolicyVersionParams?': type(ReplaceDefaultPolicyVersionParamsSchema).and(
            type('unknown').describe(
              'Parameters to define a mitigation action that adds a blank policy to restrict permissions.',
            ),
          ),
          'enableIoTLoggingParams?': type(EnableIoTLoggingParamsSchema).and(
            type('unknown').describe(
              'Parameters to define a mitigation action that enables Amazon Web Services IoT Core logging at a specified level of detail.',
            ),
          ),
          'publishFindingToSnsParams?': type(PublishFindingToSnsParamsSchema).and(
            type('unknown').describe(
              'Parameters to define a mitigation action that publishes findings to Amazon Simple Notification Service (Amazon SNS. You can implement your own custom actions in response to the Amazon SNS messages.',
            ),
          ),
        }).describe(
          'The set of parameters for this mitigation action. You can specify only one type of parameter (in other words, you can apply only one action for each defined mitigation action).',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mitigationactions/actions',
    sValidator(
      'query',
      type({
        'actionType?':
          "'UPDATE_DEVICE_CERTIFICATE' | 'UPDATE_CA_CERTIFICATE' | 'ADD_THINGS_TO_THING_GROUP' | 'REPLACE_DEFAULT_POLICY_VERSION' | 'ENABLE_IOT_LOGGING' | 'PUBLISH_FINDING_TO_SNS'",
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'nextToken?': 'string',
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
