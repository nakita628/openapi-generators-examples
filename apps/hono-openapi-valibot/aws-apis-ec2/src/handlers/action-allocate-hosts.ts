import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { AllocateHostsResultSchema, TagSchema, ResourceTypeSchema } from '../components'

export const actionAllocateHostsHandler = new Hono()
  .get(
    '/#Action=AllocateHosts',
    describeRoute({
      operationId: 'GET_AllocateHosts',
      description:
        'Allocates a Dedicated Host to your account. At a minimum, specify the supported instance type or instance family, the Availability Zone in which to allocate the host, and the number of hosts to allocate.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(AllocateHostsResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        AutoPlacement: v.optional(v.picklist(['on', 'off'])),
        AvailabilityZone: v.string(),
        ClientToken: v.optional(v.string()),
        InstanceType: v.optional(v.string()),
        InstanceFamily: v.optional(v.string()),
        Quantity: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
        HostRecovery: v.optional(v.picklist(['on', 'off'])),
        OutpostArn: v.optional(v.string()),
        HostMaintenance: v.optional(v.picklist(['on', 'off'])),
        Action: v.literal('AllocateHosts'),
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
    '/#Action=AllocateHosts',
    describeRoute({
      operationId: 'POST_AllocateHosts',
      description:
        'Allocates a Dedicated Host to your account. At a minimum, specify the supported instance type or instance family, the Availability Zone in which to allocate the host, and the number of hosts to allocate.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(AllocateHostsResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('AllocateHosts'), Version: v.literal('2016-11-15') }),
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
