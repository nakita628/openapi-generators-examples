import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { StringSchema, PauseClusterMessageSchema, ResumeClusterMessageSchema } from '../components'

export const actionModifyScheduledActionHandler = new Hono()
  .get(
    '/#Action=ModifyScheduledAction',
    sValidator(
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
          })
          .exactOptional(),
        Schedule: z.string().max(2147483647).exactOptional(),
        IamRole: z.string().max(2147483647).exactOptional(),
        ScheduledActionDescription: z.string().max(2147483647).exactOptional(),
        StartTime: z.iso.datetime({ offset: true }).exactOptional(),
        EndTime: z.iso.datetime({ offset: true }).exactOptional(),
        Enable: z.stringbool().exactOptional(),
        Action: z.literal('ModifyScheduledAction'),
        Version: z.literal('2012-12-01'),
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
    '/#Action=ModifyScheduledAction',
    sValidator(
      'query',
      z.object({ Action: z.literal('ModifyScheduledAction'), Version: z.literal('2012-12-01') }),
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
