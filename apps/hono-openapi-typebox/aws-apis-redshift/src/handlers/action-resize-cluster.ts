import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ReservedNodeNotFoundFaultSchema,
  InvalidReservedNodeStateFaultSchema,
  ReservedNodeAlreadyMigratedFaultSchema,
  ReservedNodeOfferingNotFoundFaultSchema,
  UnsupportedOperationFaultSchema,
  DependentServiceUnavailableFaultSchema,
  ReservedNodeAlreadyExistsFaultSchema,
  ClusterNotFoundFaultSchema,
  InvalidClusterStateFaultSchema,
  LimitExceededFaultSchema,
  InsufficientClusterCapacityFaultSchema,
  NumberOfNodesQuotaExceededFaultSchema,
  NumberOfNodesPerClusterLimitExceededFaultSchema,
  UnauthorizedOperationSchema,
  UnsupportedOptionFaultSchema,
  ResizeClusterResultSchema,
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

export const actionResizeClusterHandler = new Hono()
  .get(
    '/#Action=ResizeCluster',
    describeRoute({
      operationId: 'GET_ResizeCluster',
      description:
        "<p>Changes the size of the cluster. You can change the cluster's type, or change the number or type of nodes. The default behavior is to use the elastic resize method. With an elastic resize, your cluster is available for read and write operations more quickly than with the classic resize method. </p> <p>Elastic resize operations have the following restrictions:</p> <ul> <li> <p>You can only resize clusters of the following types:</p> <ul> <li> <p>dc1.large (if your cluster is in a VPC)</p> </li> <li> <p>dc1.8xlarge (if your cluster is in a VPC)</p> </li> <li> <p>dc2.large</p> </li> <li> <p>dc2.8xlarge</p> </li> <li> <p>ds2.xlarge</p> </li> <li> <p>ds2.8xlarge</p> </li> <li> <p>ra3.xlplus</p> </li> <li> <p>ra3.4xlarge</p> </li> <li> <p>ra3.16xlarge</p> </li> </ul> </li> <li> <p>The type of nodes that you add must match the node type for the cluster.</p> </li> </ul>",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ResizeClusterResultSchema)) },
          },
        },
        '480': {
          description: 'InvalidClusterStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidClusterStateFaultSchema)) },
          },
        },
        '481': {
          description: 'ClusterNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ClusterNotFoundFaultSchema)) },
          },
        },
        '482': {
          description: 'NumberOfNodesQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(NumberOfNodesQuotaExceededFaultSchema)),
            },
          },
        },
        '483': {
          description: 'NumberOfNodesPerClusterLimitExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(NumberOfNodesPerClusterLimitExceededFaultSchema)),
            },
          },
        },
        '484': {
          description: 'InsufficientClusterCapacityFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InsufficientClusterCapacityFaultSchema)),
            },
          },
        },
        '485': {
          description: 'UnsupportedOptionFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UnsupportedOptionFaultSchema)) },
          },
        },
        '486': {
          description: 'UnsupportedOperationFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UnsupportedOperationFaultSchema)) },
          },
        },
        '487': {
          description: 'UnauthorizedOperation',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UnauthorizedOperationSchema)) },
          },
        },
        '488': {
          description: 'LimitExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(LimitExceededFaultSchema)) },
          },
        },
        '489': {
          description: 'ReservedNodeNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ReservedNodeNotFoundFaultSchema)) },
          },
        },
        '490': {
          description: 'InvalidReservedNodeStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidReservedNodeStateFaultSchema)),
            },
          },
        },
        '491': {
          description: 'ReservedNodeAlreadyMigratedFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ReservedNodeAlreadyMigratedFaultSchema)),
            },
          },
        },
        '492': {
          description: 'ReservedNodeOfferingNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ReservedNodeOfferingNotFoundFaultSchema)),
            },
          },
        },
        '493': {
          description: 'DependentServiceUnavailableFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DependentServiceUnavailableFaultSchema)),
            },
          },
        },
        '494': {
          description: 'ReservedNodeAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ReservedNodeAlreadyExistsFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ClusterIdentifier: Type.String({ maxLength: 2147483647 }),
          ClusterType: Type.Optional(Type.String({ maxLength: 2147483647 })),
          NodeType: Type.Optional(Type.String({ maxLength: 2147483647 })),
          NumberOfNodes: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Classic: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          ReservedNodeId: Type.Optional(Type.String({ maxLength: 2147483647 })),
          TargetReservedNodeOfferingId: Type.Optional(Type.String({ maxLength: 2147483647 })),
          Action: Type.Literal('ResizeCluster'),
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
    '/#Action=ResizeCluster',
    describeRoute({
      operationId: 'POST_ResizeCluster',
      description:
        "<p>Changes the size of the cluster. You can change the cluster's type, or change the number or type of nodes. The default behavior is to use the elastic resize method. With an elastic resize, your cluster is available for read and write operations more quickly than with the classic resize method. </p> <p>Elastic resize operations have the following restrictions:</p> <ul> <li> <p>You can only resize clusters of the following types:</p> <ul> <li> <p>dc1.large (if your cluster is in a VPC)</p> </li> <li> <p>dc1.8xlarge (if your cluster is in a VPC)</p> </li> <li> <p>dc2.large</p> </li> <li> <p>dc2.8xlarge</p> </li> <li> <p>ds2.xlarge</p> </li> <li> <p>ds2.8xlarge</p> </li> <li> <p>ra3.xlplus</p> </li> <li> <p>ra3.4xlarge</p> </li> <li> <p>ra3.16xlarge</p> </li> </ul> </li> <li> <p>The type of nodes that you add must match the node type for the cluster.</p> </li> </ul>",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ResizeClusterResultSchema)) },
          },
        },
        '480': {
          description: 'InvalidClusterStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidClusterStateFaultSchema)) },
          },
        },
        '481': {
          description: 'ClusterNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ClusterNotFoundFaultSchema)) },
          },
        },
        '482': {
          description: 'NumberOfNodesQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(NumberOfNodesQuotaExceededFaultSchema)),
            },
          },
        },
        '483': {
          description: 'NumberOfNodesPerClusterLimitExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(NumberOfNodesPerClusterLimitExceededFaultSchema)),
            },
          },
        },
        '484': {
          description: 'InsufficientClusterCapacityFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InsufficientClusterCapacityFaultSchema)),
            },
          },
        },
        '485': {
          description: 'UnsupportedOptionFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UnsupportedOptionFaultSchema)) },
          },
        },
        '486': {
          description: 'UnsupportedOperationFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UnsupportedOperationFaultSchema)) },
          },
        },
        '487': {
          description: 'UnauthorizedOperation',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UnauthorizedOperationSchema)) },
          },
        },
        '488': {
          description: 'LimitExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(LimitExceededFaultSchema)) },
          },
        },
        '489': {
          description: 'ReservedNodeNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ReservedNodeNotFoundFaultSchema)) },
          },
        },
        '490': {
          description: 'InvalidReservedNodeStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidReservedNodeStateFaultSchema)),
            },
          },
        },
        '491': {
          description: 'ReservedNodeAlreadyMigratedFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ReservedNodeAlreadyMigratedFaultSchema)),
            },
          },
        },
        '492': {
          description: 'ReservedNodeOfferingNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ReservedNodeOfferingNotFoundFaultSchema)),
            },
          },
        },
        '493': {
          description: 'DependentServiceUnavailableFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DependentServiceUnavailableFaultSchema)),
            },
          },
        },
        '494': {
          description: 'ReservedNodeAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ReservedNodeAlreadyExistsFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ Action: Type.Literal('ResizeCluster'), Version: Type.Literal('2012-12-01') }),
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
