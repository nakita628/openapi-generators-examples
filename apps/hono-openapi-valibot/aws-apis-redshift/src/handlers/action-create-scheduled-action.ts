import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  StringSchema,
  UnauthorizedOperationSchema,
  ScheduledActionSchema,
  PauseClusterMessageSchema,
  ResumeClusterMessageSchema,
  ScheduledActionAlreadyExistsFaultSchema,
  ScheduledActionQuotaExceededFaultSchema,
  ScheduledActionTypeUnsupportedFaultSchema,
  InvalidScheduleFaultSchema,
  InvalidScheduledActionFaultSchema,
} from '../components'

export const actionCreateScheduledActionHandler = new Hono()
  .get(
    '/#Action=CreateScheduledAction',
    describeRoute({
      operationId: 'GET_CreateScheduledAction',
      description:
        'Creates a scheduled action. A scheduled action contains a schedule and an Amazon Redshift API action. For example, you can create a schedule of when to run the <code>ResizeCluster</code> API operation. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ScheduledActionSchema) } },
        },
        '480': {
          description: 'ScheduledActionAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(ScheduledActionAlreadyExistsFaultSchema) } },
        },
        '481': {
          description: 'ScheduledActionQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(ScheduledActionQuotaExceededFaultSchema) } },
        },
        '482': {
          description: 'ScheduledActionTypeUnsupportedFault',
          content: { 'text/xml': { schema: resolver(ScheduledActionTypeUnsupportedFaultSchema) } },
        },
        '483': {
          description: 'InvalidScheduleFault',
          content: { 'text/xml': { schema: resolver(InvalidScheduleFaultSchema) } },
        },
        '484': {
          description: 'InvalidScheduledActionFault',
          content: { 'text/xml': { schema: resolver(InvalidScheduledActionFaultSchema) } },
        },
        '485': {
          description: 'UnauthorizedOperation',
          content: { 'text/xml': { schema: resolver(UnauthorizedOperationSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        ScheduledActionName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        TargetAction: v.pipe(
          v.partial(
            v.object({
              ResizeCluster: v.intersect([
                v.pipe(
                  v.object({
                    ClusterIdentifier: v.intersect([
                      StringSchema,
                      v.pipe(
                        v.any(),
                        v.description('The unique identifier for the cluster to resize.'),
                      ),
                    ]),
                    ClusterType: v.optional(
                      v.intersect([
                        StringSchema,
                        v.pipe(
                          v.any(),
                          v.description('The new cluster type for the specified cluster.'),
                        ),
                      ]),
                    ),
                    NodeType: v.optional(
                      v.intersect([
                        StringSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            "The new node type for the nodes you are adding. If not specified, the cluster's current node type is used.",
                          ),
                        ),
                      ]),
                    ),
                    NumberOfNodes: v.optional(
                      v.intersect([
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        v.pipe(
                          v.any(),
                          v.description(
                            "The new number of nodes for the cluster. If not specified, the cluster's current number of nodes is used.",
                          ),
                        ),
                      ]),
                    ),
                    Classic: v.optional(
                      v.intersect([
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.pipe(
                          v.any(),
                          v.description(
                            "A boolean value indicating whether the resize operation is using the classic resize process. If you don't provide this parameter or set the value to <code>false</code>, the resize type is elastic. ",
                          ),
                        ),
                      ]),
                    ),
                    ReservedNodeId: v.optional(
                      v.intersect([
                        StringSchema,
                        v.pipe(v.any(), v.description('The identifier of the reserved node.')),
                      ]),
                    ),
                    TargetReservedNodeOfferingId: v.optional(
                      v.intersect([
                        StringSchema,
                        v.pipe(
                          v.any(),
                          v.description('The identifier of the target reserved node offering.'),
                        ),
                      ]),
                    ),
                  }),
                  v.description(
                    'Describes a resize cluster operation. For example, a scheduled action to run the <code>ResizeCluster</code> API operation. ',
                  ),
                ),
                v.pipe(
                  v.any(),
                  v.description('An action that runs a <code>ResizeCluster</code> API operation. '),
                ),
              ]),
              PauseCluster: v.intersect([
                PauseClusterMessageSchema,
                v.pipe(
                  v.any(),
                  v.description('An action that runs a <code>PauseCluster</code> API operation. '),
                ),
              ]),
              ResumeCluster: v.intersect([
                ResumeClusterMessageSchema,
                v.pipe(
                  v.any(),
                  v.description('An action that runs a <code>ResumeCluster</code> API operation. '),
                ),
              ]),
            }),
          ),
          v.description(
            'The action type that specifies an Amazon Redshift API operation that is supported by the Amazon Redshift scheduler. ',
          ),
        ),
        Schedule: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        IamRole: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        ScheduledActionDescription: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        StartTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        EndTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        Enable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('CreateScheduledAction'),
        Version: v.literal('2012-12-01'),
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
    '/#Action=CreateScheduledAction',
    describeRoute({
      operationId: 'POST_CreateScheduledAction',
      description:
        'Creates a scheduled action. A scheduled action contains a schedule and an Amazon Redshift API action. For example, you can create a schedule of when to run the <code>ResizeCluster</code> API operation. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ScheduledActionSchema) } },
        },
        '480': {
          description: 'ScheduledActionAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(ScheduledActionAlreadyExistsFaultSchema) } },
        },
        '481': {
          description: 'ScheduledActionQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(ScheduledActionQuotaExceededFaultSchema) } },
        },
        '482': {
          description: 'ScheduledActionTypeUnsupportedFault',
          content: { 'text/xml': { schema: resolver(ScheduledActionTypeUnsupportedFaultSchema) } },
        },
        '483': {
          description: 'InvalidScheduleFault',
          content: { 'text/xml': { schema: resolver(InvalidScheduleFaultSchema) } },
        },
        '484': {
          description: 'InvalidScheduledActionFault',
          content: { 'text/xml': { schema: resolver(InvalidScheduledActionFaultSchema) } },
        },
        '485': {
          description: 'UnauthorizedOperation',
          content: { 'text/xml': { schema: resolver(UnauthorizedOperationSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('CreateScheduledAction'), Version: v.literal('2012-12-01') }),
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
