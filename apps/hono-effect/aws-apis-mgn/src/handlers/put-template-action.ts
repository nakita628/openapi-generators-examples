import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SsmExternalParameterSchema, SsmParameterStoreParametersSchema } from '../components'

export const putTemplateActionHandler = new Hono().post(
  '/PutTemplateAction',
  sValidator(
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
      }),
    ),
  ),
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        actionID: Schema.String.check(
          Schema.isPattern(/[0-9a-zA-Z]$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 64, {
            expected: 'a string of at most 64 characters',
          }),
        ).annotate({ description: 'Template post migration custom action ID.' }),
        actionName: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ).annotate({ description: 'Template post migration custom action name.' }),
        active: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Template post migration custom action active status.',
          }),
        ),
        category: Schema.optionalKey(
          Schema.Literals([
            'DISASTER_RECOVERY',
            'OPERATING_SYSTEM',
            'LICENSE_AND_SUBSCRIPTION',
            'VALIDATION',
            'OBSERVABILITY',
            'SECURITY',
            'NETWORKING',
            'CONFIGURATION',
            'BACKUP',
            'OTHER',
          ]).annotate({ description: 'Template post migration custom action category.' }),
        ),
        description: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z ():\/.,'-_#*; ]*$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'Template post migration custom action description.' }),
        ),
        documentIdentifier: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ).annotate({ description: 'Template post migration custom action document identifier.' }),
        documentVersion: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^(\$DEFAULT|\$LATEST|[0-9]+)$/)).annotate({
            description: 'Template post migration custom action document version.',
          }),
        ),
        externalParameters: Schema.optionalKey(
          Schema.Record(Schema.String, SsmExternalParameterSchema).annotate({
            description: 'Template post migration custom action external parameters.',
          }),
        ),
        launchConfigurationTemplateID: Schema.String.check(
          Schema.isPattern(/^lct-[0-9a-zA-Z]{17}$/),
          Schema.makeFilter((input) => [...input].length === 21, {
            expected: 'a string of 21 characters',
          }),
        ).annotate({ description: 'Launch configuration template ID.' }),
        mustSucceedForCutover: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Template post migration custom action must succeed for cutover.',
          }),
        ),
        operatingSystem: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^(linux|windows)$/)).annotate({
            description:
              'Operating system eligible for this template post migration custom action.',
          }),
        ),
        order: Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1001),
          Schema.isLessThanOrEqualTo(10000),
        ).annotate({ description: 'Template post migration custom action order.' }),
        parameters: Schema.optionalKey(
          Schema.Record(Schema.String, SsmParameterStoreParametersSchema).annotate({
            description: 'Template post migration custom action parameters.',
          }),
        ),
        timeoutSeconds: Schema.optionalKey(
          Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
            description: 'Template post migration custom action timeout in seconds.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
