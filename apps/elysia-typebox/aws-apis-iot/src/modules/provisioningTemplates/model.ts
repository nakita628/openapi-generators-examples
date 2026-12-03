import { t, type UnwrapSchema } from 'elysia'
import { PayloadVersionSchema, TagSchema, TargetArnSchema } from '../../components/schemas'

export const ProvisioningTemplatesModel = {
  CreateProvisioningClaimParams: t.Object({
    templateName: t.String({ pattern: '^[0-9A-Za-z_-]+$', minLength: 1, maxLength: 36 }),
  }),
  CreateProvisioningClaimHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListProvisioningTemplatesQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
    nextToken: t.Optional(t.String()),
  }),
  ListProvisioningTemplatesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateProvisioningTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateProvisioningTemplateBody: t.Object({
    templateName: t.String({
      pattern: '^[0-9A-Za-z_-]+$',
      minLength: 1,
      maxLength: 36,
      description: 'The name of the provisioning template.',
    }),
    description: t.Optional(
      t.String({
        pattern: '[^\\p{C}]*',
        minLength: 0,
        maxLength: 500,
        description: 'The description of the provisioning template.',
      }),
    ),
    templateBody: t.String({
      pattern: '[\\s\\S]*',
      minLength: 0,
      maxLength: 10240,
      description: 'The JSON formatted contents of the provisioning template.',
    }),
    enabled: t.Optional(
      t.Boolean({ description: 'True to enable the provisioning template, otherwise false.' }),
    ),
    provisioningRoleArn: t.String({
      minLength: 20,
      maxLength: 2048,
      description:
        'The role ARN for the role associated with the provisioning template. This IoT role grants permission to provision a device.',
    }),
    preProvisioningHook: t.Optional(
      t.Object(
        {
          payloadVersion: t.Optional(t.Intersect([PayloadVersionSchema, t.Unknown()])),
          targetArn: t.Optional(t.Intersect([TargetArnSchema, t.Unknown()])),
        },
        {
          description:
            'Structure that contains <code>payloadVersion</code> and <code>targetArn</code>.',
        },
      ),
    ),
    tags: t.Optional(
      t.Array(TagSchema, {
        description:
          '<p>Metadata which can be used to manage the provisioning template.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['FLEET_PROVISIONING', 'JITP'], {
        description:
          'The type you define in a provisioning template. You can create a template with only one type. You can\'t change the template type after its creation. The default value is <code>FLEET_PROVISIONING</code>. For more information about provisioning template, see: <a href="https://docs.aws.amazon.com/iot/latest/developerguide/provision-template.html">Provisioning template</a>. ',
        default: undefined,
      }),
    ),
  }),
  ListProvisioningTemplateVersionsParams: t.Object({
    templateName: t.String({ pattern: '^[0-9A-Za-z_-]+$', minLength: 1, maxLength: 36 }),
  }),
  ListProvisioningTemplateVersionsQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
    nextToken: t.Optional(t.String()),
  }),
  ListProvisioningTemplateVersionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateProvisioningTemplateVersionParams: t.Object({
    templateName: t.String({ pattern: '^[0-9A-Za-z_-]+$', minLength: 1, maxLength: 36 }),
  }),
  CreateProvisioningTemplateVersionQuery: t.Object({ setAsDefault: t.Optional(t.Boolean()) }),
  CreateProvisioningTemplateVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateProvisioningTemplateVersionBody: t.Object({
    templateBody: t.String({
      pattern: '[\\s\\S]*',
      minLength: 0,
      maxLength: 10240,
      description: 'The JSON formatted contents of the provisioning template.',
    }),
  }),
  DescribeProvisioningTemplateParams: t.Object({
    templateName: t.String({ pattern: '^[0-9A-Za-z_-]+$', minLength: 1, maxLength: 36 }),
  }),
  DescribeProvisioningTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteProvisioningTemplateParams: t.Object({
    templateName: t.String({ pattern: '^[0-9A-Za-z_-]+$', minLength: 1, maxLength: 36 }),
  }),
  DeleteProvisioningTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateProvisioningTemplateParams: t.Object({
    templateName: t.String({ pattern: '^[0-9A-Za-z_-]+$', minLength: 1, maxLength: 36 }),
  }),
  UpdateProvisioningTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateProvisioningTemplateBody: t.Object({
    description: t.Optional(
      t.String({
        pattern: '[^\\p{C}]*',
        minLength: 0,
        maxLength: 500,
        description: 'The description of the provisioning template.',
      }),
    ),
    enabled: t.Optional(
      t.Boolean({ description: 'True to enable the provisioning template, otherwise false.' }),
    ),
    defaultVersionId: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The ID of the default provisioning template version.',
      }),
    ),
    provisioningRoleArn: t.Optional(
      t.String({
        minLength: 20,
        maxLength: 2048,
        description:
          'The ARN of the role associated with the provisioning template. This IoT role grants permission to provision a device.',
      }),
    ),
    preProvisioningHook: t.Optional(
      t.Object(
        {
          payloadVersion: t.Optional(t.Intersect([PayloadVersionSchema, t.Unknown()])),
          targetArn: t.Optional(t.Intersect([TargetArnSchema, t.Unknown()])),
        },
        {
          description:
            'Structure that contains <code>payloadVersion</code> and <code>targetArn</code>.',
        },
      ),
    ),
    removePreProvisioningHook: t.Optional(
      t.Boolean({ description: 'Removes pre-provisioning hook template.' }),
    ),
  }),
  DescribeProvisioningTemplateVersionParams: t.Object({
    templateName: t.String({ pattern: '^[0-9A-Za-z_-]+$', minLength: 1, maxLength: 36 }),
    versionId: t.Integer({ maximum: 9007199254740991 }),
  }),
  DescribeProvisioningTemplateVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteProvisioningTemplateVersionParams: t.Object({
    templateName: t.String({ pattern: '^[0-9A-Za-z_-]+$', minLength: 1, maxLength: 36 }),
    versionId: t.Integer({ maximum: 9007199254740991 }),
  }),
  DeleteProvisioningTemplateVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ProvisioningTemplatesModel = {
  [k in keyof typeof ProvisioningTemplatesModel]: UnwrapSchema<
    (typeof ProvisioningTemplatesModel)[k]
  >
}
