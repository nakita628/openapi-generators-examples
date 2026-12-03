import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const actionModifySubnetAttributeHandler = new Hono()
  .get(
    '/#Action=ModifySubnetAttribute',
    describeRoute({
      operationId: 'GET_ModifySubnetAttribute',
      description:
        '<p>Modifies a subnet attribute. You can only modify one attribute at a time.</p> <p>Use this action to modify subnets on Amazon Web Services Outposts.</p> <ul> <li> <p>To modify a subnet on an Outpost rack, set both <code>MapCustomerOwnedIpOnLaunch</code> and <code>CustomerOwnedIpv4Pool</code>. These two parameters act as a single attribute.</p> </li> <li> <p>To modify a subnet on an Outpost server, set either <code>EnableLniAtDeviceIndex</code> or <code>DisableLniAtDeviceIndex</code>.</p> </li> </ul> <p>For more information about Amazon Web Services Outposts, see the following:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/outposts/latest/userguide/how-servers-work.html">Outpost servers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/outposts/latest/userguide/how-racks-work.html">Outpost racks</a> </p> </li> </ul>',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      v.object({
        AssignIpv6AddressOnCreation: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Value: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Describes a value for a resource attribute that is a Boolean value.'),
          ),
        ),
        MapPublicIpOnLaunch: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Value: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Describes a value for a resource attribute that is a Boolean value.'),
          ),
        ),
        SubnetId: v.string(),
        MapCustomerOwnedIpOnLaunch: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Value: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Describes a value for a resource attribute that is a Boolean value.'),
          ),
        ),
        CustomerOwnedIpv4Pool: v.optional(v.string()),
        EnableDns64: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Value: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Describes a value for a resource attribute that is a Boolean value.'),
          ),
        ),
        PrivateDnsHostnameTypeOnLaunch: v.optional(v.picklist(['ip-name', 'resource-name'])),
        EnableResourceNameDnsARecordOnLaunch: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Value: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Describes a value for a resource attribute that is a Boolean value.'),
          ),
        ),
        EnableResourceNameDnsAAAARecordOnLaunch: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Value: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Describes a value for a resource attribute that is a Boolean value.'),
          ),
        ),
        EnableLniAtDeviceIndex: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        DisableLniAtDeviceIndex: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Value: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Describes a value for a resource attribute that is a Boolean value.'),
          ),
        ),
        Action: v.literal('ModifySubnetAttribute'),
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
    '/#Action=ModifySubnetAttribute',
    describeRoute({
      operationId: 'POST_ModifySubnetAttribute',
      description:
        '<p>Modifies a subnet attribute. You can only modify one attribute at a time.</p> <p>Use this action to modify subnets on Amazon Web Services Outposts.</p> <ul> <li> <p>To modify a subnet on an Outpost rack, set both <code>MapCustomerOwnedIpOnLaunch</code> and <code>CustomerOwnedIpv4Pool</code>. These two parameters act as a single attribute.</p> </li> <li> <p>To modify a subnet on an Outpost server, set either <code>EnableLniAtDeviceIndex</code> or <code>DisableLniAtDeviceIndex</code>.</p> </li> </ul> <p>For more information about Amazon Web Services Outposts, see the following:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/outposts/latest/userguide/how-servers-work.html">Outpost servers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/outposts/latest/userguide/how-racks-work.html">Outpost racks</a> </p> </li> </ul>',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('ModifySubnetAttribute'), Version: v.literal('2016-11-15') }),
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
