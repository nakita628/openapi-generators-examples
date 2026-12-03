import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { CreateIpamScopeResultSchema, TagSchema, ResourceTypeSchema } from '../components'

export const actionCreateIpamScopeHandler = new Hono()
  .get(
    '/#Action=CreateIpamScope',
    describeRoute({
      operationId: 'GET_CreateIpamScope',
      description:
        '<p>Create an IPAM scope. In IPAM, a scope is the highest-level container within IPAM. An IPAM contains two default scopes. Each scope represents the IP space for a single network. The private scope is intended for all private IP address space. The public scope is intended for all public IP address space. Scopes enable you to reuse IP addresses across multiple unconnected networks without causing IP address overlap or conflict.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/add-scope-ipam.html">Add a scope</a> in the <i>Amazon VPC IPAM User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateIpamScopeResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        IpamId: 'string',
        'Description?': 'string',
        'TagSpecification?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type({
                'ResourceType?': type(ResourceTypeSchema).and(
                  type('unknown').describe('The type of resource to tag on creation.'),
                ),
                'Tags?': type(
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type(TagSchema).and('unknown')).array(),
                  ),
                ).and(type('unknown').describe('The tags to apply to the resource.')),
              }).describe(
                "<p>The tags to apply to a resource when the resource is being created. When you specify a tag, you must specify the resource type to tag, otherwise the request will fail.</p> <note> <p>The <code>Valid Values</code> lists all the resource types that can be tagged. However, the action you're using might not support tagging all of these resource types. If you try to tag a resource type that is unsupported for the action you're using, you'll get an error.</p> </note>",
              ),
            ).and('unknown'),
          ).array(),
        ),
        'ClientToken?': 'string',
        Action: "'CreateIpamScope'",
        Version: "'2016-11-15'",
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=CreateIpamScope',
    describeRoute({
      operationId: 'POST_CreateIpamScope',
      description:
        '<p>Create an IPAM scope. In IPAM, a scope is the highest-level container within IPAM. An IPAM contains two default scopes. Each scope represents the IP space for a single network. The private scope is intended for all private IP address space. The public scope is intended for all public IP address space. Scopes enable you to reuse IP addresses across multiple unconnected networks without causing IP address overlap or conflict.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/add-scope-ipam.html">Add a scope</a> in the <i>Amazon VPC IPAM User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateIpamScopeResultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'CreateIpamScope'", Version: "'2016-11-15'" })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
