import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        AutoPlacement: z.enum(['on', 'off']).exactOptional(),
        AvailabilityZone: z.string(),
        ClientToken: z.string().exactOptional(),
        InstanceType: z.string().exactOptional(),
        InstanceFamily: z.string().exactOptional(),
        Quantity: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        TagSpecification: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.intersection(
                z
                  .object({
                    ResourceType: z
                      .intersection(
                        ResourceTypeSchema,
                        z.any().meta({ description: 'The type of resource to tag on creation.' }),
                      )
                      .exactOptional(),
                    Tags: z
                      .intersection(
                        z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.intersection(TagSchema, z.any())),
                        ),
                        z.any().meta({ description: 'The tags to apply to the resource.' }),
                      )
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      "<p>The tags to apply to a resource when the resource is being created. When you specify a tag, you must specify the resource type to tag, otherwise the request will fail.</p> <note> <p>The <code>Valid Values</code> lists all the resource types that can be tagged. However, the action you're using might not support tagging all of these resource types. If you try to tag a resource type that is unsupported for the action you're using, you'll get an error.</p> </note>",
                  }),
                z.any(),
              ),
            ),
          )
          .exactOptional(),
        HostRecovery: z.enum(['on', 'off']).exactOptional(),
        OutpostArn: z.string().exactOptional(),
        HostMaintenance: z.enum(['on', 'off']).exactOptional(),
        Action: z.literal('AllocateHosts'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    validator(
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
      z.object({ Action: z.literal('AllocateHosts'), Version: z.literal('2016-11-15') }),
    ),
    validator(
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
