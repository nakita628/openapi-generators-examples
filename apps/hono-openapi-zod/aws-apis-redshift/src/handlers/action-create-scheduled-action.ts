import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        ScheduledActionName: z.string().max(2147483647),
        TargetAction: z
          .object({
            ResizeCluster: z
              .intersection(
                z
                  .object({
                    ClusterIdentifier: z.intersection(
                      StringSchema,
                      z
                        .any()
                        .meta({ description: 'The unique identifier for the cluster to resize.' }),
                    ),
                    ClusterType: z
                      .intersection(
                        StringSchema,
                        z
                          .any()
                          .meta({ description: 'The new cluster type for the specified cluster.' }),
                      )
                      .exactOptional(),
                    NodeType: z
                      .intersection(
                        StringSchema,
                        z
                          .any()
                          .meta({
                            description:
                              "The new node type for the nodes you are adding. If not specified, the cluster's current node type is used.",
                          }),
                      )
                      .exactOptional(),
                    NumberOfNodes: z
                      .intersection(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                        z
                          .any()
                          .meta({
                            description:
                              "The new number of nodes for the cluster. If not specified, the cluster's current number of nodes is used.",
                          }),
                      )
                      .exactOptional(),
                    Classic: z
                      .intersection(
                        z.stringbool(),
                        z
                          .any()
                          .meta({
                            description:
                              "A boolean value indicating whether the resize operation is using the classic resize process. If you don't provide this parameter or set the value to <code>false</code>, the resize type is elastic. ",
                          }),
                      )
                      .exactOptional(),
                    ReservedNodeId: z
                      .intersection(
                        StringSchema,
                        z.any().meta({ description: 'The identifier of the reserved node.' }),
                      )
                      .exactOptional(),
                    TargetReservedNodeOfferingId: z
                      .intersection(
                        StringSchema,
                        z
                          .any()
                          .meta({
                            description: 'The identifier of the target reserved node offering.',
                          }),
                      )
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'Describes a resize cluster operation. For example, a scheduled action to run the <code>ResizeCluster</code> API operation. ',
                  }),
                z
                  .any()
                  .meta({
                    description: 'An action that runs a <code>ResizeCluster</code> API operation. ',
                  }),
              )
              .exactOptional(),
            PauseCluster: z
              .intersection(
                PauseClusterMessageSchema,
                z
                  .any()
                  .meta({
                    description: 'An action that runs a <code>PauseCluster</code> API operation. ',
                  }),
              )
              .exactOptional(),
            ResumeCluster: z
              .intersection(
                ResumeClusterMessageSchema,
                z
                  .any()
                  .meta({
                    description: 'An action that runs a <code>ResumeCluster</code> API operation. ',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The action type that specifies an Amazon Redshift API operation that is supported by the Amazon Redshift scheduler. ',
          }),
        Schedule: z.string().max(2147483647),
        IamRole: z.string().max(2147483647),
        ScheduledActionDescription: z.string().max(2147483647).exactOptional(),
        StartTime: z.iso.datetime({ offset: true }).exactOptional(),
        EndTime: z.iso.datetime({ offset: true }).exactOptional(),
        Enable: z.stringbool().exactOptional(),
        Action: z.literal('CreateScheduledAction'),
        Version: z.literal('2012-12-01'),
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
      z.object({ Action: z.literal('CreateScheduledAction'), Version: z.literal('2012-12-01') }),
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
