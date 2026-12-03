import { t, type UnwrapSchema } from 'elysia'
import { TagValueSchema } from '../../components/schemas'

export const ImportvmimageModel = {
  ImportVmImageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ImportVmImageBody: t.Object({
    name: t.String({
      minLength: 1,
      maxLength: 1024,
      description: 'The name of the base image that is created by the import process.',
    }),
    semanticVersion: t.String({
      pattern: '^[0-9]+\\.[0-9]+\\.[0-9]+$',
      description:
        '<p>The semantic version to attach to the base image that was created during the import process. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> </note>',
    }),
    description: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 1024,
        description: 'The description for the base image that is created by the import process.',
      }),
    ),
    platform: t.UnionEnum(['Windows', 'Linux'], {
      description: 'The operating system platform for the imported VM.',
      default: undefined,
    }),
    osVersion: t.Optional(
      t.String({ minLength: 1, description: 'The operating system version for the imported VM.' }),
    ),
    vmImportTaskId: t.String({
      minLength: 1,
      maxLength: 1024,
      description:
        'The <code>importTaskId</code> (API) or <code>ImportTaskId</code> (CLI) from the Amazon EC2 VM import process. Image Builder retrieves information from the import process to pull in the AMI that is created from the VM source as the base image for your recipe.',
    }),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 50,
        description: 'Tags that are attached to the import resources.',
      }),
    ),
    clientToken: t.String({
      minLength: 1,
      maxLength: 36,
      description:
        'Unique, case-sensitive identifier you provide to ensure idempotency of the request. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html">Ensuring idempotency</a> in the <i>Amazon EC2 API Reference</i>.',
    }),
  }),
} as const

export type ImportvmimageModel = {
  [k in keyof typeof ImportvmimageModel]: UnwrapSchema<(typeof ImportvmimageModel)[k]>
}
