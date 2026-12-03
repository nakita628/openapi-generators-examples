import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const actionModifyVpcPeeringConnectionOptionsHandler = new Hono()
  .get(
    '/#Action=ModifyVpcPeeringConnectionOptions',
    sValidator(
      'query',
      z.object({
        AccepterPeeringConnectionOptions: z
          .object({
            AllowDnsResolutionFromRemoteVpc: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      'If true, enables a local VPC to resolve public DNS hostnames to private IP addresses when queried from instances in the peer VPC.',
                  }),
              )
              .exactOptional(),
            AllowEgressFromLocalClassicLinkToRemoteVpc: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      "If true, enables outbound communication from an EC2-Classic instance that's linked to a local VPC using ClassicLink to instances in a peer VPC.",
                  }),
              )
              .exactOptional(),
            AllowEgressFromLocalVpcToRemoteClassicLink: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      "If true, enables outbound communication from instances in a local VPC to an EC2-Classic instance that's linked to a peer VPC using ClassicLink.",
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </note> <p>The VPC peering connection options.</p>',
          })
          .exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        RequesterPeeringConnectionOptions: z
          .object({
            AllowDnsResolutionFromRemoteVpc: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      'If true, enables a local VPC to resolve public DNS hostnames to private IP addresses when queried from instances in the peer VPC.',
                  }),
              )
              .exactOptional(),
            AllowEgressFromLocalClassicLinkToRemoteVpc: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      "If true, enables outbound communication from an EC2-Classic instance that's linked to a local VPC using ClassicLink to instances in a peer VPC.",
                  }),
              )
              .exactOptional(),
            AllowEgressFromLocalVpcToRemoteClassicLink: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      "If true, enables outbound communication from instances in a local VPC to an EC2-Classic instance that's linked to a peer VPC using ClassicLink.",
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </note> <p>The VPC peering connection options.</p>',
          })
          .exactOptional(),
        VpcPeeringConnectionId: z.string(),
        Action: z.literal('ModifyVpcPeeringConnectionOptions'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=ModifyVpcPeeringConnectionOptions',
    sValidator(
      'query',
      z.object({
        Action: z.literal('ModifyVpcPeeringConnectionOptions'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
