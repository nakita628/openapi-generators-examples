import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { StringSchema, LaunchTemplateIdSchema } from '../components'

export const actionEnableFastLaunchHandler = new Hono()
  .get(
    '/#Action=EnableFastLaunch',
    tbValidator(
      'query',
      Type.Object({
        ImageId: Type.String(),
        ResourceType: Type.Optional(Type.String()),
        SnapshotConfiguration: Type.Optional(
          Type.Object(
            {
              TargetResourceCount: Type.Optional(
                Type.Intersect([
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  Type.Any({
                    description:
                      'The number of pre-provisioned snapshots to keep on hand for a fast-launch enabled Windows AMI.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Configuration settings for creating and managing pre-provisioned snapshots for a fast-launch enabled Windows AMI.',
            },
          ),
        ),
        LaunchTemplate: Type.Optional(
          Type.Object(
            {
              LaunchTemplateId: Type.Optional(
                Type.Intersect([
                  LaunchTemplateIdSchema,
                  Type.Any({
                    description:
                      'The ID of the launch template to use for faster launching for a Windows AMI.',
                  }),
                ]),
              ),
              LaunchTemplateName: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'The name of the launch template to use for faster launching for a Windows AMI.',
                  }),
                ]),
              ),
              Version: Type.Intersect([
                StringSchema,
                Type.Any({
                  description:
                    'The version of the launch template to use for faster launching for a Windows AMI.',
                }),
              ]),
            },
            {
              description:
                '<p>Request to create a launch template for a fast-launch enabled Windows AMI.</p> <note> <p>Note - You can specify either the <code>LaunchTemplateName</code> or the <code>LaunchTemplateId</code>, but not both.</p> </note>',
            },
          ),
        ),
        MaxParallelLaunches: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        DryRun: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        Action: Type.Literal('EnableFastLaunch'),
        Version: Type.Literal('2016-11-15'),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=EnableFastLaunch',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('EnableFastLaunch'),
        Version: Type.Literal('2016-11-15'),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
