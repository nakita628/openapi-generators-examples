import { t, type UnwrapSchema } from 'elysia'
import {
  SsmExternalParameterSchema,
  SsmParameterStoreParametersSchema,
} from '../../components/schemas'

export const PuttemplateactionModel = {
  PutTemplateActionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutTemplateActionBody: t.Object({
    actionID: t.String({
      pattern: '[0-9a-zA-Z]$',
      minLength: 1,
      maxLength: 64,
      description: 'Template post migration custom action ID.',
    }),
    actionName: t.String({
      minLength: 0,
      maxLength: 256,
      description: 'Template post migration custom action name.',
    }),
    active: t.Optional(
      t.Boolean({ description: 'Template post migration custom action active status.' }),
    ),
    category: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Template post migration custom action category.', default: undefined },
      ),
    ),
    description: t.Optional(
      t.String({
        pattern: "^[0-9a-zA-Z ():/.,'-_#*; ]*$",
        minLength: 0,
        maxLength: 256,
        description: 'Template post migration custom action description.',
      }),
    ),
    documentIdentifier: t.String({
      minLength: 0,
      maxLength: 256,
      description: 'Template post migration custom action document identifier.',
    }),
    documentVersion: t.Optional(
      t.String({
        pattern: '^(\\$DEFAULT|\\$LATEST|[0-9]+)$',
        description: 'Template post migration custom action document version.',
      }),
    ),
    externalParameters: t.Optional(
      t.Record(t.String(), SsmExternalParameterSchema, {
        minProperties: 0,
        maxProperties: 20,
        description: 'Template post migration custom action external parameters.',
      }),
    ),
    launchConfigurationTemplateID: t.String({
      pattern: '^lct-[0-9a-zA-Z]{17}$',
      minLength: 21,
      maxLength: 21,
      description: 'Launch configuration template ID.',
    }),
    mustSucceedForCutover: t.Optional(
      t.Boolean({ description: 'Template post migration custom action must succeed for cutover.' }),
    ),
    operatingSystem: t.Optional(
      t.String({
        pattern: '^(linux|windows)$',
        description: 'Operating system eligible for this template post migration custom action.',
      }),
    ),
    order: t.Integer({
      minimum: 1001,
      maximum: 10000,
      description: 'Template post migration custom action order.',
    }),
    parameters: t.Optional(
      t.Record(t.String(), SsmParameterStoreParametersSchema, {
        minProperties: 0,
        maxProperties: 20,
        description: 'Template post migration custom action parameters.',
      }),
    ),
    timeoutSeconds: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description: 'Template post migration custom action timeout in seconds.',
      }),
    ),
  }),
} as const

export type PuttemplateactionModel = {
  [k in keyof typeof PuttemplateactionModel]: UnwrapSchema<(typeof PuttemplateactionModel)[k]>
}
