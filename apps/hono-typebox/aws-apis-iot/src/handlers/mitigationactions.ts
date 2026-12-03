import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'param',
      Type.Object({ actionName: Type.String({ pattern: '[a-zA-Z0-9_-]+', maxLength: 128 }) }),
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
    '/mitigationactions/actions/:actionName',
    tbValidator(
      'param',
      Type.Object({ actionName: Type.String({ pattern: '[a-zA-Z0-9_-]+', maxLength: 128 }) }),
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
    tbValidator(
      'json',
      Type.Object({
        roleArn: Type.String({
          minLength: 20,
          maxLength: 2048,
          description: 'The ARN of the IAM role that is used to apply the mitigation action.',
        }),
        actionParams: Type.Object(
          {
            updateDeviceCertificateParams: Type.Optional(
              Type.Intersect([
                UpdateDeviceCertificateParamsSchema,
                Type.Any({
                  description:
                    'Parameters to define a mitigation action that changes the state of the device certificate to inactive.',
                }),
              ]),
            ),
            updateCACertificateParams: Type.Optional(
              Type.Intersect([
                UpdateCACertificateParamsSchema,
                Type.Any({
                  description:
                    'Parameters to define a mitigation action that changes the state of the CA certificate to inactive.',
                }),
              ]),
            ),
            addThingsToThingGroupParams: Type.Optional(
              Type.Intersect([
                AddThingsToThingGroupParamsSchema,
                Type.Any({
                  description:
                    'Parameters to define a mitigation action that moves devices associated with a certificate to one or more specified thing groups, typically for quarantine.',
                }),
              ]),
            ),
            replaceDefaultPolicyVersionParams: Type.Optional(
              Type.Intersect([
                ReplaceDefaultPolicyVersionParamsSchema,
                Type.Any({
                  description:
                    'Parameters to define a mitigation action that adds a blank policy to restrict permissions.',
                }),
              ]),
            ),
            enableIoTLoggingParams: Type.Optional(
              Type.Intersect([
                EnableIoTLoggingParamsSchema,
                Type.Any({
                  description:
                    'Parameters to define a mitigation action that enables Amazon Web Services IoT Core logging at a specified level of detail.',
                }),
              ]),
            ),
            publishFindingToSnsParams: Type.Optional(
              Type.Intersect([
                PublishFindingToSnsParamsSchema,
                Type.Any({
                  description:
                    'Parameters to define a mitigation action that publishes findings to Amazon Simple Notification Service (Amazon SNS. You can implement your own custom actions in response to the Amazon SNS messages.',
                }),
              ]),
            ),
          },
          {
            description:
              'The set of parameters for this mitigation action. You can specify only one type of parameter (in other words, you can apply only one action for each defined mitigation action).',
          },
        ),
        tags: Type.Optional(
          Type.Array(TagSchema, {
            description: 'Metadata that can be used to manage the mitigation action.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mitigationactions/actions/:actionName',
    tbValidator(
      'param',
      Type.Object({ actionName: Type.String({ pattern: '[a-zA-Z0-9_-]+', maxLength: 128 }) }),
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
  .patch(
    '/mitigationactions/actions/:actionName',
    tbValidator(
      'param',
      Type.Object({ actionName: Type.String({ pattern: '[a-zA-Z0-9_-]+', maxLength: 128 }) }),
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
    tbValidator(
      'json',
      Type.Object({
        roleArn: Type.Optional(
          Type.String({
            minLength: 20,
            maxLength: 2048,
            description: 'The ARN of the IAM role that is used to apply the mitigation action.',
          }),
        ),
        actionParams: Type.Optional(
          Type.Object(
            {
              updateDeviceCertificateParams: Type.Optional(
                Type.Intersect([
                  UpdateDeviceCertificateParamsSchema,
                  Type.Any({
                    description:
                      'Parameters to define a mitigation action that changes the state of the device certificate to inactive.',
                  }),
                ]),
              ),
              updateCACertificateParams: Type.Optional(
                Type.Intersect([
                  UpdateCACertificateParamsSchema,
                  Type.Any({
                    description:
                      'Parameters to define a mitigation action that changes the state of the CA certificate to inactive.',
                  }),
                ]),
              ),
              addThingsToThingGroupParams: Type.Optional(
                Type.Intersect([
                  AddThingsToThingGroupParamsSchema,
                  Type.Any({
                    description:
                      'Parameters to define a mitigation action that moves devices associated with a certificate to one or more specified thing groups, typically for quarantine.',
                  }),
                ]),
              ),
              replaceDefaultPolicyVersionParams: Type.Optional(
                Type.Intersect([
                  ReplaceDefaultPolicyVersionParamsSchema,
                  Type.Any({
                    description:
                      'Parameters to define a mitigation action that adds a blank policy to restrict permissions.',
                  }),
                ]),
              ),
              enableIoTLoggingParams: Type.Optional(
                Type.Intersect([
                  EnableIoTLoggingParamsSchema,
                  Type.Any({
                    description:
                      'Parameters to define a mitigation action that enables Amazon Web Services IoT Core logging at a specified level of detail.',
                  }),
                ]),
              ),
              publishFindingToSnsParams: Type.Optional(
                Type.Intersect([
                  PublishFindingToSnsParamsSchema,
                  Type.Any({
                    description:
                      'Parameters to define a mitigation action that publishes findings to Amazon Simple Notification Service (Amazon SNS. You can implement your own custom actions in response to the Amazon SNS messages.',
                  }),
                ]),
              ),
            },
            {
              description:
                'The set of parameters for this mitigation action. You can specify only one type of parameter (in other words, you can apply only one action for each defined mitigation action).',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mitigationactions/actions',
    tbValidator(
      'query',
      Type.Object({
        actionType: Type.Optional(
          Type.Union([
            Type.Literal('UPDATE_DEVICE_CERTIFICATE'),
            Type.Literal('UPDATE_CA_CERTIFICATE'),
            Type.Literal('ADD_THINGS_TO_THING_GROUP'),
            Type.Literal('REPLACE_DEFAULT_POLICY_VERSION'),
            Type.Literal('ENABLE_IOT_LOGGING'),
            Type.Literal('PUBLISH_FINDING_TO_SNS'),
          ]),
        ),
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
        nextToken: Type.Optional(Type.String()),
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
