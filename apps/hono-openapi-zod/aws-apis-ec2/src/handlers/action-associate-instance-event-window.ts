import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AssociateInstanceEventWindowResultSchema,
  TagSchema,
  InstanceIdSchema,
  DedicatedHostIdSchema,
} from '../components'

export const actionAssociateInstanceEventWindowHandler = new Hono()
  .get(
    '/#Action=AssociateInstanceEventWindow',
    describeRoute({
      operationId: 'GET_AssociateInstanceEventWindow',
      description:
        '<p>Associates one or more targets with an event window. Only one type of target (instance IDs, Dedicated Host IDs, or tags) can be specified with an event window.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/event-windows.html">Define event windows for scheduled events</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(AssociateInstanceEventWindowResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        DryRun: z.stringbool().exactOptional(),
        InstanceEventWindowId: z.string(),
        AssociationTarget: z
          .object({
            InstanceIds: z
              .intersection(
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.intersection(InstanceIdSchema, z.any())),
                ),
                z
                  .any()
                  .meta({
                    description:
                      "The IDs of the instances to associate with the event window. If the instance is on a Dedicated Host, you can't specify the Instance ID parameter; you must use the Dedicated Host ID parameter.",
                  }),
              )
              .exactOptional(),
            InstanceTags: z
              .intersection(
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.intersection(TagSchema, z.any())),
                ),
                z
                  .any()
                  .meta({
                    description:
                      'The instance tags to associate with the event window. Any instances associated with the tags will be associated with the event window.',
                  }),
              )
              .exactOptional(),
            DedicatedHostIds: z
              .intersection(
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.intersection(DedicatedHostIdSchema, z.any())),
                ),
                z
                  .any()
                  .meta({
                    description:
                      'The IDs of the Dedicated Hosts to associate with the event window.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'One or more targets associated with the specified event window. Only one <i>type</i> of target (instance ID, instance tag, or Dedicated Host ID) can be associated with an event window.',
          }),
        Action: z.literal('AssociateInstanceEventWindow'),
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
    '/#Action=AssociateInstanceEventWindow',
    describeRoute({
      operationId: 'POST_AssociateInstanceEventWindow',
      description:
        '<p>Associates one or more targets with an event window. Only one type of target (instance IDs, Dedicated Host IDs, or tags) can be specified with an event window.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/event-windows.html">Define event windows for scheduled events</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(AssociateInstanceEventWindowResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('AssociateInstanceEventWindow'),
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
