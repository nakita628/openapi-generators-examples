import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CloudHsmServiceExceptionSchema,
  ModifyLunaClientResponseSchema,
  ModifyLunaClientRequestSchema,
} from '../components'

export const xAmzTargetCloudHsmFrontendServiceModifyLunaClientHandler = new Hono().post(
  '/#X-Amz-Target=CloudHsmFrontendService.ModifyLunaClient',
  describeRoute({
    operationId: 'ModifyLunaClient',
    description:
      '<p>This is documentation for <b>AWS CloudHSM Classic</b>. For more information, see <a href="http://aws.amazon.com/cloudhsm/faqs-classic/">AWS CloudHSM Classic FAQs</a>, the <a href="https://docs.aws.amazon.com/cloudhsm/classic/userguide/">AWS CloudHSM Classic User Guide</a>, and the <a href="https://docs.aws.amazon.com/cloudhsm/classic/APIReference/">AWS CloudHSM Classic API Reference</a>.</p> <p> <b>For information about the current version of AWS CloudHSM</b>, see <a href="http://aws.amazon.com/cloudhsm/">AWS CloudHSM</a>, the <a href="https://docs.aws.amazon.com/cloudhsm/latest/userguide/">AWS CloudHSM User Guide</a>, and the <a href="https://docs.aws.amazon.com/cloudhsm/latest/APIReference/">AWS CloudHSM API Reference</a>.</p> <p>Modifies the certificate used by the client.</p> <p>This action can potentially start a workflow to install the new certificate on the client\'s HSMs.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ModifyLunaClientResponseSchema)),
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
        'x-amz-target': Schema.Literal('CloudHsmFrontendService.ModifyLunaClient'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ModifyLunaClientRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
