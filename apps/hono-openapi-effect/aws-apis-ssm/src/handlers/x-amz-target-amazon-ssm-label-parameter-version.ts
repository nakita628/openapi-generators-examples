import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  TooManyUpdatesSchema,
  ParameterNotFoundSchema,
  ParameterVersionNotFoundSchema,
  LabelParameterVersionResultSchema,
  LabelParameterVersionRequestSchema,
  ParameterVersionLabelLimitExceededSchema,
} from '../components'

export const xAmzTargetAmazonSsmLabelParameterVersionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.LabelParameterVersion',
  describeRoute({
    operationId: 'LabelParameterVersion',
    description:
      "<p>A parameter label is a user-defined alias to help you manage different versions of a parameter. When you modify a parameter, Amazon Web Services Systems Manager automatically saves a new version and increments the version number by one. A label can help you remember the purpose of a parameter when there are multiple versions. </p> <p>Parameter labels have the following requirements and restrictions.</p> <ul> <li> <p>A version of a parameter can have a maximum of 10 labels.</p> </li> <li> <p>You can't attach the same label to different versions of the same parameter. For example, if version 1 has the label Production, then you can't attach Production to version 2.</p> </li> <li> <p>You can move a label from one version of a parameter to another.</p> </li> <li> <p>You can't create a label when you create a new parameter. You must attach a label to a specific version of a parameter.</p> </li> <li> <p>If you no longer want to use a parameter label, then you can either delete it or move it to a different version of a parameter.</p> </li> <li> <p>A label can have a maximum of 100 characters.</p> </li> <li> <p>Labels can contain letters (case sensitive), numbers, periods (.), hyphens (-), or underscores (_).</p> </li> <li> <p>Labels can't begin with a number, \"<code>aws</code>\" or \"<code>ssm</code>\" (not case sensitive). If a label fails to meet these requirements, then the label isn't associated with a parameter and the system displays it in the list of InvalidLabels.</p> </li> </ul>",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(LabelParameterVersionResultSchema)),
          },
        },
      },
      '480': {
        description: 'InternalServerError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
          },
        },
      },
      '481': {
        description: 'TooManyUpdates',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(TooManyUpdatesSchema)) },
        },
      },
      '482': {
        description: 'ParameterNotFound',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ParameterNotFoundSchema)),
          },
        },
      },
      '483': {
        description: 'ParameterVersionNotFound',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ParameterVersionNotFoundSchema)),
          },
        },
      },
      '484': {
        description: 'ParameterVersionLabelLimitExceeded',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ParameterVersionLabelLimitExceededSchema)),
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
        'x-amz-target': Schema.Literal('AmazonSSM.LabelParameterVersion'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(LabelParameterVersionRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
