import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { AllocateAddressResultSchema, TagSchema, ResourceTypeSchema } from '../components'

export const actionAllocateAddressHandler = new Hono()
  .get(
    '/#Action=AllocateAddress',
    describeRoute({
      operationId: 'GET_AllocateAddress',
      description:
        '<p>Allocates an Elastic IP address to your Amazon Web Services account. After you allocate the Elastic IP address you can associate it with an instance or network interface. After you release an Elastic IP address, it is released to the IP address pool and can be allocated to a different Amazon Web Services account.</p> <p>You can allocate an Elastic IP address from an address pool owned by Amazon Web Services or from an address pool created from a public IPv4 address range that you have brought to Amazon Web Services for use with your Amazon Web Services resources using bring your own IP addresses (BYOIP). For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-byoip.html">Bring Your Own IP Addresses (BYOIP)</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <p>[EC2-VPC] If you release an Elastic IP address, you might be able to recover it. You cannot recover an Elastic IP address that you released after it is allocated to another Amazon Web Services account. You cannot recover an Elastic IP address for EC2-Classic. To attempt to recover an Elastic IP address that you released, specify it in this operation.</p> <p>An Elastic IP address is for use either in the EC2-Classic platform or in a VPC. By default, you can allocate 5 Elastic IP addresses for EC2-Classic per Region and 5 Elastic IP addresses for EC2-VPC per Region.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/elastic-ip-addresses-eip.html">Elastic IP Addresses</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <p>You can allocate a carrier IP address which is a public IP address from a telecommunication carrier, to a network interface which resides in a subnet in a Wavelength Zone (for example an EC2 instance). </p> <note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(AllocateAddressResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Domain: v.optional(v.picklist(['vpc', 'standard'])),
        Address: v.optional(v.string()),
        PublicIpv4Pool: v.optional(v.string()),
        NetworkBorderGroup: v.optional(v.string()),
        CustomerOwnedIpv4Pool: v.optional(v.string()),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        TagSpecification: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.intersect([
                v.pipe(
                  v.partial(
                    v.object({
                      ResourceType: v.intersect([
                        ResourceTypeSchema,
                        v.pipe(v.any(), v.description('The type of resource to tag on creation.')),
                      ]),
                      Tags: v.intersect([
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.intersect([TagSchema, v.any()])),
                        ),
                        v.pipe(v.any(), v.description('The tags to apply to the resource.')),
                      ]),
                    }),
                  ),
                  v.description(
                    "<p>The tags to apply to a resource when the resource is being created. When you specify a tag, you must specify the resource type to tag, otherwise the request will fail.</p> <note> <p>The <code>Valid Values</code> lists all the resource types that can be tagged. However, the action you're using might not support tagging all of these resource types. If you try to tag a resource type that is unsupported for the action you're using, you'll get an error.</p> </note>",
                  ),
                ),
                v.any(),
              ]),
            ),
          ),
        ),
        Action: v.literal('AllocateAddress'),
        Version: v.literal('2016-11-15'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=AllocateAddress',
    describeRoute({
      operationId: 'POST_AllocateAddress',
      description:
        '<p>Allocates an Elastic IP address to your Amazon Web Services account. After you allocate the Elastic IP address you can associate it with an instance or network interface. After you release an Elastic IP address, it is released to the IP address pool and can be allocated to a different Amazon Web Services account.</p> <p>You can allocate an Elastic IP address from an address pool owned by Amazon Web Services or from an address pool created from a public IPv4 address range that you have brought to Amazon Web Services for use with your Amazon Web Services resources using bring your own IP addresses (BYOIP). For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-byoip.html">Bring Your Own IP Addresses (BYOIP)</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <p>[EC2-VPC] If you release an Elastic IP address, you might be able to recover it. You cannot recover an Elastic IP address that you released after it is allocated to another Amazon Web Services account. You cannot recover an Elastic IP address for EC2-Classic. To attempt to recover an Elastic IP address that you released, specify it in this operation.</p> <p>An Elastic IP address is for use either in the EC2-Classic platform or in a VPC. By default, you can allocate 5 Elastic IP addresses for EC2-Classic per Region and 5 Elastic IP addresses for EC2-VPC per Region.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/elastic-ip-addresses-eip.html">Elastic IP Addresses</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <p>You can allocate a carrier IP address which is a public IP address from a telecommunication carrier, to a network interface which resides in a subnet in a Wavelength Zone (for example an EC2 instance). </p> <note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(AllocateAddressResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('AllocateAddress'), Version: v.literal('2016-11-15') }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
