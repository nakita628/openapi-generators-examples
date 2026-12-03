import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({ actionName: v.pipe(v.string(), v.regex(/[a-zA-Z0-9_-]+/), v.maxCodePoints(128)) }),
    ),
    validator(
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
      v.object({ actionName: v.pipe(v.string(), v.regex(/[a-zA-Z0-9_-]+/), v.maxCodePoints(128)) }),
    ),
    validator(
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
    validator(
      'json',
      v.object({
        roleArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description('The ARN of the IAM role that is used to apply the mitigation action.'),
        ),
        actionParams: v.pipe(
          v.partial(
            v.object({
              updateDeviceCertificateParams: v.intersect([
                UpdateDeviceCertificateParamsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Parameters to define a mitigation action that changes the state of the device certificate to inactive.',
                  ),
                ),
              ]),
              updateCACertificateParams: v.intersect([
                UpdateCACertificateParamsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Parameters to define a mitigation action that changes the state of the CA certificate to inactive.',
                  ),
                ),
              ]),
              addThingsToThingGroupParams: v.intersect([
                AddThingsToThingGroupParamsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Parameters to define a mitigation action that moves devices associated with a certificate to one or more specified thing groups, typically for quarantine.',
                  ),
                ),
              ]),
              replaceDefaultPolicyVersionParams: v.intersect([
                ReplaceDefaultPolicyVersionParamsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Parameters to define a mitigation action that adds a blank policy to restrict permissions.',
                  ),
                ),
              ]),
              enableIoTLoggingParams: v.intersect([
                EnableIoTLoggingParamsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Parameters to define a mitigation action that enables Amazon Web Services IoT Core logging at a specified level of detail.',
                  ),
                ),
              ]),
              publishFindingToSnsParams: v.intersect([
                PublishFindingToSnsParamsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Parameters to define a mitigation action that publishes findings to Amazon Simple Notification Service (Amazon SNS. You can implement your own custom actions in response to the Amazon SNS messages.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'The set of parameters for this mitigation action. You can specify only one type of parameter (in other words, you can apply only one action for each defined mitigation action).',
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description('Metadata that can be used to manage the mitigation action.'),
          ),
        ),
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
      v.object({ actionName: v.pipe(v.string(), v.regex(/[a-zA-Z0-9_-]+/), v.maxCodePoints(128)) }),
    ),
    validator(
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
      v.object({ actionName: v.pipe(v.string(), v.regex(/[a-zA-Z0-9_-]+/), v.maxCodePoints(128)) }),
    ),
    validator(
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
    validator(
      'json',
      v.partial(
        v.object({
          roleArn: v.pipe(
            v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
            v.description('The ARN of the IAM role that is used to apply the mitigation action.'),
          ),
          actionParams: v.pipe(
            v.partial(
              v.object({
                updateDeviceCertificateParams: v.intersect([
                  UpdateDeviceCertificateParamsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Parameters to define a mitigation action that changes the state of the device certificate to inactive.',
                    ),
                  ),
                ]),
                updateCACertificateParams: v.intersect([
                  UpdateCACertificateParamsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Parameters to define a mitigation action that changes the state of the CA certificate to inactive.',
                    ),
                  ),
                ]),
                addThingsToThingGroupParams: v.intersect([
                  AddThingsToThingGroupParamsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Parameters to define a mitigation action that moves devices associated with a certificate to one or more specified thing groups, typically for quarantine.',
                    ),
                  ),
                ]),
                replaceDefaultPolicyVersionParams: v.intersect([
                  ReplaceDefaultPolicyVersionParamsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Parameters to define a mitigation action that adds a blank policy to restrict permissions.',
                    ),
                  ),
                ]),
                enableIoTLoggingParams: v.intersect([
                  EnableIoTLoggingParamsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Parameters to define a mitigation action that enables Amazon Web Services IoT Core logging at a specified level of detail.',
                    ),
                  ),
                ]),
                publishFindingToSnsParams: v.intersect([
                  PublishFindingToSnsParamsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Parameters to define a mitigation action that publishes findings to Amazon Simple Notification Service (Amazon SNS. You can implement your own custom actions in response to the Amazon SNS messages.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The set of parameters for this mitigation action. You can specify only one type of parameter (in other words, you can apply only one action for each defined mitigation action).',
            ),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          actionType: v.picklist([
            'UPDATE_DEVICE_CERTIFICATE',
            'UPDATE_CA_CERTIFICATE',
            'ADD_THINGS_TO_THING_GROUP',
            'REPLACE_DEFAULT_POLICY_VERSION',
            'ENABLE_IOT_LOGGING',
            'PUBLISH_FINDING_TO_SNS',
          ]),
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
          nextToken: v.string(),
        }),
      ),
    ),
    validator(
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
