import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CloudHsmServiceExceptionSchema,
  CloudHsmInternalExceptionSchema,
  InvalidRequestExceptionSchema,
  ModifyHsmResponseSchema,
  ModifyHsmRequestSchema,
} from '../components'

export const xAmzTargetCloudHsmFrontendServiceModifyHsmHandler = new Hono().post(
  '/#X-Amz-Target=CloudHsmFrontendService.ModifyHsm',
  describeRoute({
    operationId: 'ModifyHsm',
    description:
      '<p>This is documentation for <b>AWS CloudHSM Classic</b>. For more information, see <a href="http://aws.amazon.com/cloudhsm/faqs-classic/">AWS CloudHSM Classic FAQs</a>, the <a href="https://docs.aws.amazon.com/cloudhsm/classic/userguide/">AWS CloudHSM Classic User Guide</a>, and the <a href="https://docs.aws.amazon.com/cloudhsm/classic/APIReference/">AWS CloudHSM Classic API Reference</a>.</p> <p> <b>For information about the current version of AWS CloudHSM</b>, see <a href="http://aws.amazon.com/cloudhsm/">AWS CloudHSM</a>, the <a href="https://docs.aws.amazon.com/cloudhsm/latest/userguide/">AWS CloudHSM User Guide</a>, and the <a href="https://docs.aws.amazon.com/cloudhsm/latest/APIReference/">AWS CloudHSM API Reference</a>.</p> <p>Modifies an HSM.</p> <important> <p>This operation can result in the HSM being offline for up to 15 minutes while the AWS CloudHSM service is reconfigured. If you are modifying a production HSM, you should ensure that your AWS CloudHSM service is configured for high availability, and consider executing this operation during a maintenance window.</p> </important>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ModifyHsmResponseSchema)),
          },
        },
      },
      '480': {
        description: 'CloudHsmServiceException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CloudHsmServiceExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'CloudHsmInternalException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CloudHsmInternalExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidRequestException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidRequestExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('CloudHsmFrontendService.ModifyHsm'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ModifyHsmRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
