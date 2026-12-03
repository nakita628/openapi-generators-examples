import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundExceptionSchema,
  InvalidRequestExceptionSchema,
  ThrottlingExceptionSchema,
  InternalFailureExceptionSchema,
  LimitExceededExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
  TagSchema,
  CreateMitigationActionResponseSchema,
  UpdateDeviceCertificateParamsSchema,
  UpdateCACertificateParamsSchema,
  AddThingsToThingGroupParamsSchema,
  ReplaceDefaultPolicyVersionParamsSchema,
  EnableIoTLoggingParamsSchema,
  PublishFindingToSnsParamsSchema,
  DeleteMitigationActionResponseSchema,
  DescribeMitigationActionResponseSchema,
  ListMitigationActionsResponseSchema,
  UpdateMitigationActionResponseSchema,
} from '../components'

export const mitigationactionsHandler = new Hono()
  .get(
    '/mitigationactions/actions/:actionName',
    describeRoute({
      operationId: 'DescribeMitigationAction',
      description:
        '<p>Gets information about a mitigation action.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeMitigationAction</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeMitigationActionResponseSchema) },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        actionName: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .max(128),
      }),
    ),
    validator(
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
    describeRoute({
      operationId: 'CreateMitigationAction',
      description:
        '<p>Defines an action that can be applied to audit findings by using StartAuditMitigationActionsTask. Only certain types of mitigation actions can be applied to specific check names. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/device-defender-mitigation-actions.html">Mitigation actions</a>. Each mitigation action can apply only one type of change.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateMitigationAction</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(CreateMitigationActionResponseSchema) },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'ResourceAlreadyExistsException',
          content: {
            'application/json': { schema: resolver(ResourceAlreadyExistsExceptionSchema) },
          },
        },
        '482': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        actionName: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .max(128),
      }),
    ),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'DeleteMitigationAction',
      description:
        '<p>Deletes a defined mitigation action from your Amazon Web Services accounts.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteMitigationAction</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DeleteMitigationActionResponseSchema) },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '482': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        actionName: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .max(128),
      }),
    ),
    validator(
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
    describeRoute({
      operationId: 'UpdateMitigationAction',
      description:
        '<p>Updates the definition for the specified mitigation action.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateMitigationAction</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UpdateMitigationActionResponseSchema) },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        actionName: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .max(128),
      }),
    ),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'ListMitigationActions',
      description:
        '<p>Gets a list of all mitigation actions that match the specified filter criteria.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListMitigationActions</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(ListMitigationActionsResponseSchema) },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '482': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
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
    validator(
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
