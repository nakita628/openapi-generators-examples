import { t, type UnwrapSchema } from 'elysia'
import {
  ComponentConfigurationSchema,
  InstanceBlockDeviceMappingSchema,
  SystemsManagerAgentSchema,
  TagValueSchema,
  UserDataOverrideSchema,
} from '../../components/schemas'

export const CreateimagerecipeModel = {
  CreateImageRecipeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateImageRecipeBody: t.Object({
    name: t.String({
      pattern: '^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$',
      description: 'The name of the image recipe.',
    }),
    description: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 1024,
        description: 'The description of the image recipe.',
      }),
    ),
    semanticVersion: t.String({
      pattern: '^[0-9]+\\.[0-9]+\\.[0-9]+$',
      description:
        '<p>The semantic version of the image recipe. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> </note>',
    }),
    components: t.Array(ComponentConfigurationSchema, {
      minItems: 1,
      description: 'The components included in the image recipe.',
    }),
    parentImage: t.String({
      minLength: 1,
      maxLength: 1024,
      description:
        'The base image of the image recipe. The value of the string can be the ARN of the base image or an AMI ID. The format for the ARN follows this example: <code>arn:aws:imagebuilder:us-west-2:aws:image/windows-server-2016-english-full-base-x86/x.x.x</code>. You can provide the specific version that you want to use, or you can use a wildcard in all of the fields. If you enter an AMI ID for the string value, you must have access to the AMI, and the AMI must be in the same Region in which you are using Image Builder.',
    }),
    blockDeviceMappings: t.Optional(
      t.Array(InstanceBlockDeviceMappingSchema, {
        description: 'The block device mappings of the image recipe.',
      }),
    ),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 50,
        description: 'The tags of the image recipe.',
      }),
    ),
    workingDirectory: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 1024,
        description: 'The working directory used during build and test workflows.',
      }),
    ),
    additionalInstanceConfiguration: t.Optional(
      t.Object(
        {
          systemsManagerAgent: t.Optional(t.Intersect([SystemsManagerAgentSchema, t.Unknown()])),
          userDataOverride: t.Optional(t.Intersect([UserDataOverrideSchema, t.Unknown()])),
        },
        {
          description:
            '<p>In addition to your infrastructure configuration, these settings provide an extra layer of control over your build instances. You can also specify commands to run on launch for all of your build instances.</p> <p>Image Builder does not automatically install the Systems Manager agent on Windows instances. If your base image includes the Systems Manager agent, then the AMI that you create will also include the agent. For Linux instances, if the base image does not already include the Systems Manager agent, Image Builder installs it. For Linux instances where Image Builder installs the Systems Manager agent, you can choose whether to keep it for the AMI that you create.</p>',
        },
      ),
    ),
    clientToken: t.String({
      minLength: 1,
      maxLength: 36,
      description: 'The idempotency token used to make this request idempotent.',
    }),
  }),
} as const

export type CreateimagerecipeModel = {
  [k in keyof typeof CreateimagerecipeModel]: UnwrapSchema<(typeof CreateimagerecipeModel)[k]>
}
