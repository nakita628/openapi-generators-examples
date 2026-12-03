import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { SsmExternalParameterSchema, SsmParameterStoreParametersSchema } from '../components'

export const putTemplateActionHandler = new Hono().post(
  '/PutTemplateAction',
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
      actionID: Type.String({
        pattern: '[0-9a-zA-Z]$',
        minLength: 1,
        maxLength: 64,
        description: 'Template post migration custom action ID.',
      }),
      actionName: Type.String({
        minLength: 0,
        maxLength: 256,
        description: 'Template post migration custom action name.',
      }),
      active: Type.Optional(
        Type.Boolean({ description: 'Template post migration custom action active status.' }),
      ),
      category: Type.Optional(
        Type.Union(
          [
            Type.Literal('DISASTER_RECOVERY'),
            Type.Literal('OPERATING_SYSTEM'),
            Type.Literal('LICENSE_AND_SUBSCRIPTION'),
            Type.Literal('VALIDATION'),
            Type.Literal('OBSERVABILITY'),
            Type.Literal('SECURITY'),
            Type.Literal('NETWORKING'),
            Type.Literal('CONFIGURATION'),
            Type.Literal('BACKUP'),
            Type.Literal('OTHER'),
          ],
          { description: 'Template post migration custom action category.' },
        ),
      ),
      description: Type.Optional(
        Type.String({
          pattern: "^[0-9a-zA-Z ():/.,'-_#*; ]*$",
          minLength: 0,
          maxLength: 256,
          description: 'Template post migration custom action description.',
        }),
      ),
      documentIdentifier: Type.String({
        minLength: 0,
        maxLength: 256,
        description: 'Template post migration custom action document identifier.',
      }),
      documentVersion: Type.Optional(
        Type.String({
          pattern: '^(\\$DEFAULT|\\$LATEST|[0-9]+)$',
          description: 'Template post migration custom action document version.',
        }),
      ),
      externalParameters: Type.Optional(
        Type.Record(Type.String(), SsmExternalParameterSchema, {
          minProperties: 0,
          maxProperties: 20,
          description: 'Template post migration custom action external parameters.',
        }),
      ),
      launchConfigurationTemplateID: Type.String({
        pattern: '^lct-[0-9a-zA-Z]{17}$',
        minLength: 21,
        maxLength: 21,
        description: 'Launch configuration template ID.',
      }),
      mustSucceedForCutover: Type.Optional(
        Type.Boolean({
          description: 'Template post migration custom action must succeed for cutover.',
        }),
      ),
      operatingSystem: Type.Optional(
        Type.String({
          pattern: '^(linux|windows)$',
          description: 'Operating system eligible for this template post migration custom action.',
        }),
      ),
      order: Type.Integer({
        minimum: 1001,
        maximum: 10000,
        description: 'Template post migration custom action order.',
      }),
      parameters: Type.Optional(
        Type.Record(Type.String(), SsmParameterStoreParametersSchema, {
          minProperties: 0,
          maxProperties: 20,
          description: 'Template post migration custom action parameters.',
        }),
      ),
      timeoutSeconds: Type.Optional(
        Type.Integer({
          minimum: 1,
          description: 'Template post migration custom action timeout in seconds.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
