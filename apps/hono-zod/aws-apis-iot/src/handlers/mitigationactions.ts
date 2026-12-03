import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        actionName: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .max(128),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mitigationactions/actions/:actionName',
    sValidator(
      'param',
      z.object({
        actionName: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .max(128),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        roleArn: z
          .string()
          .min(20)
          .max(2048)
          .meta({
            description: 'The ARN of the IAM role that is used to apply the mitigation action.',
          }),
        actionParams: z
          .object({
            updateDeviceCertificateParams: z
              .intersection(
                UpdateDeviceCertificateParamsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Parameters to define a mitigation action that changes the state of the device certificate to inactive.',
                  }),
              )
              .exactOptional(),
            updateCACertificateParams: z
              .intersection(
                UpdateCACertificateParamsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Parameters to define a mitigation action that changes the state of the CA certificate to inactive.',
                  }),
              )
              .exactOptional(),
            addThingsToThingGroupParams: z
              .intersection(
                AddThingsToThingGroupParamsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Parameters to define a mitigation action that moves devices associated with a certificate to one or more specified thing groups, typically for quarantine.',
                  }),
              )
              .exactOptional(),
            replaceDefaultPolicyVersionParams: z
              .intersection(
                ReplaceDefaultPolicyVersionParamsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Parameters to define a mitigation action that adds a blank policy to restrict permissions.',
                  }),
              )
              .exactOptional(),
            enableIoTLoggingParams: z
              .intersection(
                EnableIoTLoggingParamsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Parameters to define a mitigation action that enables Amazon Web Services IoT Core logging at a specified level of detail.',
                  }),
              )
              .exactOptional(),
            publishFindingToSnsParams: z
              .intersection(
                PublishFindingToSnsParamsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Parameters to define a mitigation action that publishes findings to Amazon Simple Notification Service (Amazon SNS. You can implement your own custom actions in response to the Amazon SNS messages.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The set of parameters for this mitigation action. You can specify only one type of parameter (in other words, you can apply only one action for each defined mitigation action).',
          }),
        tags: z
          .array(TagSchema)
          .meta({ description: 'Metadata that can be used to manage the mitigation action.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mitigationactions/actions/:actionName',
    sValidator(
      'param',
      z.object({
        actionName: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .max(128),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/mitigationactions/actions/:actionName',
    sValidator(
      'param',
      z.object({
        actionName: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .max(128),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        roleArn: z
          .string()
          .min(20)
          .max(2048)
          .meta({
            description: 'The ARN of the IAM role that is used to apply the mitigation action.',
          })
          .exactOptional(),
        actionParams: z
          .object({
            updateDeviceCertificateParams: z
              .intersection(
                UpdateDeviceCertificateParamsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Parameters to define a mitigation action that changes the state of the device certificate to inactive.',
                  }),
              )
              .exactOptional(),
            updateCACertificateParams: z
              .intersection(
                UpdateCACertificateParamsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Parameters to define a mitigation action that changes the state of the CA certificate to inactive.',
                  }),
              )
              .exactOptional(),
            addThingsToThingGroupParams: z
              .intersection(
                AddThingsToThingGroupParamsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Parameters to define a mitigation action that moves devices associated with a certificate to one or more specified thing groups, typically for quarantine.',
                  }),
              )
              .exactOptional(),
            replaceDefaultPolicyVersionParams: z
              .intersection(
                ReplaceDefaultPolicyVersionParamsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Parameters to define a mitigation action that adds a blank policy to restrict permissions.',
                  }),
              )
              .exactOptional(),
            enableIoTLoggingParams: z
              .intersection(
                EnableIoTLoggingParamsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Parameters to define a mitigation action that enables Amazon Web Services IoT Core logging at a specified level of detail.',
                  }),
              )
              .exactOptional(),
            publishFindingToSnsParams: z
              .intersection(
                PublishFindingToSnsParamsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Parameters to define a mitigation action that publishes findings to Amazon Simple Notification Service (Amazon SNS. You can implement your own custom actions in response to the Amazon SNS messages.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The set of parameters for this mitigation action. You can specify only one type of parameter (in other words, you can apply only one action for each defined mitigation action).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mitigationactions/actions',
    sValidator(
      'query',
      z.object({
        actionType: z
          .enum([
            'UPDATE_DEVICE_CERTIFICATE',
            'UPDATE_CA_CERTIFICATE',
            'ADD_THINGS_TO_THING_GROUP',
            'REPLACE_DEFAULT_POLICY_VERSION',
            'ENABLE_IOT_LOGGING',
            'PUBLISH_FINDING_TO_SNS',
          ])
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
