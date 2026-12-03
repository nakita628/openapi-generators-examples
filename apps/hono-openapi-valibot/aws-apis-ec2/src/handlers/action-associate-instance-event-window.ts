import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        InstanceEventWindowId: v.string(),
        AssociationTarget: v.pipe(
          v.partial(
            v.object({
              InstanceIds: v.intersect([
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.intersect([InstanceIdSchema, v.any()])),
                ),
                v.pipe(
                  v.any(),
                  v.description(
                    "The IDs of the instances to associate with the event window. If the instance is on a Dedicated Host, you can't specify the Instance ID parameter; you must use the Dedicated Host ID parameter.",
                  ),
                ),
              ]),
              InstanceTags: v.intersect([
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.intersect([TagSchema, v.any()])),
                ),
                v.pipe(
                  v.any(),
                  v.description(
                    'The instance tags to associate with the event window. Any instances associated with the tags will be associated with the event window.',
                  ),
                ),
              ]),
              DedicatedHostIds: v.intersect([
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.intersect([DedicatedHostIdSchema, v.any()])),
                ),
                v.pipe(
                  v.any(),
                  v.description(
                    'The IDs of the Dedicated Hosts to associate with the event window.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'One or more targets associated with the specified event window. Only one <i>type</i> of target (instance ID, instance tag, or Dedicated Host ID) can be associated with an event window.',
          ),
        ),
        Action: v.literal('AssociateInstanceEventWindow'),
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
      v.object({
        Action: v.literal('AssociateInstanceEventWindow'),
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
