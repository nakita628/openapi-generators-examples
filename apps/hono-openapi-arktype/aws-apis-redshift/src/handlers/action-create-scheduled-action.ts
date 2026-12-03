import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        ScheduledActionName: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        TargetAction: type({
          'ResizeCluster?': type(
            type({
              ClusterIdentifier: type(StringSchema).and(
                type('unknown').describe('The unique identifier for the cluster to resize.'),
              ),
              'ClusterType?': type(StringSchema).and(
                type('unknown').describe('The new cluster type for the specified cluster.'),
              ),
              'NodeType?': type(StringSchema).and(
                type('unknown').describe(
                  "The new node type for the nodes you are adding. If not specified, the cluster's current node type is used.",
                ),
              ),
              'NumberOfNodes?': type(
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
              ).and(
                type('unknown').describe(
                  "The new number of nodes for the cluster. If not specified, the cluster's current number of nodes is used.",
                ),
              ),
              'Classic?': type(
                type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                  /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
              ).and(
                type('unknown').describe(
                  "A boolean value indicating whether the resize operation is using the classic resize process. If you don't provide this parameter or set the value to <code>false</code>, the resize type is elastic. ",
                ),
              ),
              'ReservedNodeId?': type(StringSchema).and(
                type('unknown').describe('The identifier of the reserved node.'),
              ),
              'TargetReservedNodeOfferingId?': type(StringSchema).and(
                type('unknown').describe('The identifier of the target reserved node offering.'),
              ),
            }).describe(
              'Describes a resize cluster operation. For example, a scheduled action to run the <code>ResizeCluster</code> API operation. ',
            ),
          ).and(
            type('unknown').describe(
              'An action that runs a <code>ResizeCluster</code> API operation. ',
            ),
          ),
          'PauseCluster?': type(PauseClusterMessageSchema).and(
            type('unknown').describe(
              'An action that runs a <code>PauseCluster</code> API operation. ',
            ),
          ),
          'ResumeCluster?': type(ResumeClusterMessageSchema).and(
            type('unknown').describe(
              'An action that runs a <code>ResumeCluster</code> API operation. ',
            ),
          ),
        }).describe(
          'The action type that specifies an Amazon Redshift API operation that is supported by the Amazon Redshift scheduler. ',
        ),
        Schedule: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        IamRole: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'ScheduledActionDescription?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'StartTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'EndTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'Enable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'CreateScheduledAction'",
        Version: "'2012-12-01'",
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
    validator('query', type({ Action: "'CreateScheduledAction'", Version: "'2012-12-01'" })),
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
