import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(ScheduledActionSchema)) } },
        },
        '480': {
          description: 'ScheduledActionAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ScheduledActionAlreadyExistsFaultSchema)),
            },
          },
        },
        '481': {
          description: 'ScheduledActionQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ScheduledActionQuotaExceededFaultSchema)),
            },
          },
        },
        '482': {
          description: 'ScheduledActionTypeUnsupportedFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ScheduledActionTypeUnsupportedFaultSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidScheduleFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidScheduleFaultSchema)) },
          },
        },
        '484': {
          description: 'InvalidScheduledActionFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidScheduledActionFaultSchema)) },
          },
        },
        '485': {
          description: 'UnauthorizedOperation',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UnauthorizedOperationSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ScheduledActionName: Type.String({ maxLength: 2147483647 }),
          TargetAction: Type.Object(
            {
              ResizeCluster: Type.Optional(
                Type.Intersect([
                  Type.Object(
                    {
                      ClusterIdentifier: Type.Intersect([
                        StringSchema,
                        Type.Any({
                          description: 'The unique identifier for the cluster to resize.',
                        }),
                      ]),
                      ClusterType: Type.Optional(
                        Type.Intersect([
                          StringSchema,
                          Type.Any({
                            description: 'The new cluster type for the specified cluster.',
                          }),
                        ]),
                      ),
                      NodeType: Type.Optional(
                        Type.Intersect([
                          StringSchema,
                          Type.Any({
                            description:
                              "The new node type for the nodes you are adding. If not specified, the cluster's current node type is used.",
                          }),
                        ]),
                      ),
                      NumberOfNodes: Type.Optional(
                        Type.Intersect([
                          Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          Type.Any({
                            description:
                              "The new number of nodes for the cluster. If not specified, the cluster's current number of nodes is used.",
                          }),
                        ]),
                      ),
                      Classic: Type.Optional(
                        Type.Intersect([
                          Codec(
                            Type.String({
                              pattern:
                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                            }),
                          )
                            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                            .Encode((value) => (value ? 'true' : 'false')),
                          Type.Any({
                            description:
                              "A boolean value indicating whether the resize operation is using the classic resize process. If you don't provide this parameter or set the value to <code>false</code>, the resize type is elastic. ",
                          }),
                        ]),
                      ),
                      ReservedNodeId: Type.Optional(
                        Type.Intersect([
                          StringSchema,
                          Type.Any({ description: 'The identifier of the reserved node.' }),
                        ]),
                      ),
                      TargetReservedNodeOfferingId: Type.Optional(
                        Type.Intersect([
                          StringSchema,
                          Type.Any({
                            description: 'The identifier of the target reserved node offering.',
                          }),
                        ]),
                      ),
                    },
                    {
                      description:
                        'Describes a resize cluster operation. For example, a scheduled action to run the <code>ResizeCluster</code> API operation. ',
                    },
                  ),
                  Type.Any({
                    description: 'An action that runs a <code>ResizeCluster</code> API operation. ',
                  }),
                ]),
              ),
              PauseCluster: Type.Optional(
                Type.Intersect([
                  PauseClusterMessageSchema,
                  Type.Any({
                    description: 'An action that runs a <code>PauseCluster</code> API operation. ',
                  }),
                ]),
              ),
              ResumeCluster: Type.Optional(
                Type.Intersect([
                  ResumeClusterMessageSchema,
                  Type.Any({
                    description: 'An action that runs a <code>ResumeCluster</code> API operation. ',
                  }),
                ]),
              ),
            },
            {
              description:
                'The action type that specifies an Amazon Redshift API operation that is supported by the Amazon Redshift scheduler. ',
            },
          ),
          Schedule: Type.String({ maxLength: 2147483647 }),
          IamRole: Type.String({ maxLength: 2147483647 }),
          ScheduledActionDescription: Type.Optional(Type.String({ maxLength: 2147483647 })),
          StartTime: Type.Optional(Type.String({ format: 'date-time' })),
          EndTime: Type.Optional(Type.String({ format: 'date-time' })),
          Enable: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          Action: Type.Literal('CreateScheduledAction'),
          Version: Type.Literal('2012-12-01'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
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
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(ScheduledActionSchema)) } },
        },
        '480': {
          description: 'ScheduledActionAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ScheduledActionAlreadyExistsFaultSchema)),
            },
          },
        },
        '481': {
          description: 'ScheduledActionQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ScheduledActionQuotaExceededFaultSchema)),
            },
          },
        },
        '482': {
          description: 'ScheduledActionTypeUnsupportedFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ScheduledActionTypeUnsupportedFaultSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidScheduleFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidScheduleFaultSchema)) },
          },
        },
        '484': {
          description: 'InvalidScheduledActionFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidScheduledActionFaultSchema)) },
          },
        },
        '485': {
          description: 'UnauthorizedOperation',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UnauthorizedOperationSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('CreateScheduledAction'),
          Version: Type.Literal('2012-12-01'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
