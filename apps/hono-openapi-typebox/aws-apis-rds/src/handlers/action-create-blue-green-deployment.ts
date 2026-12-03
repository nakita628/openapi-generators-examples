import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DBClusterNotFoundFaultSchema,
  InvalidDBClusterStateFaultSchema,
  DBInstanceNotFoundFaultSchema,
  InvalidDBInstanceStateFaultSchema,
  TagSchema,
  DBParameterGroupNotFoundFaultSchema,
  CreateBlueGreenDeploymentResponseSchema,
  SourceDatabaseNotSupportedFaultSchema,
  SourceClusterNotSupportedFaultSchema,
  BlueGreenDeploymentAlreadyExistsFaultSchema,
  DBClusterParameterGroupNotFoundFaultSchema,
  InstanceQuotaExceededFaultSchema,
  DBClusterQuotaExceededFaultSchema,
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

export const actionCreateBlueGreenDeploymentHandler = new Hono()
  .get(
    '/#Action=CreateBlueGreenDeployment',
    describeRoute({
      operationId: 'GET_CreateBlueGreenDeployment',
      description:
        '<p>Creates a blue/green deployment.</p> <p>A blue/green deployment creates a staging environment that copies the production environment. In a blue/green deployment, the blue environment is the current production environment. The green environment is the staging environment. The staging environment stays in sync with the current production environment using logical replication.</p> <p>You can make changes to the databases in the green environment without affecting production workloads. For example, you can upgrade the major or minor DB engine version, change database parameters, or make schema changes in the staging environment. You can thoroughly test changes in the green environment. When ready, you can switch over the environments to promote the green environment to be the new production environment. The switchover typically takes under a minute.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/blue-green-deployments.html"> Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon Aurora User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CreateBlueGreenDeploymentResponseSchema)),
            },
          },
        },
        '480': {
          description: 'DBInstanceNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBInstanceNotFoundFaultSchema)) },
          },
        },
        '481': {
          description: 'DBClusterNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBClusterNotFoundFaultSchema)) },
          },
        },
        '482': {
          description: 'SourceDatabaseNotSupportedFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(SourceDatabaseNotSupportedFaultSchema)),
            },
          },
        },
        '483': {
          description: 'SourceClusterNotSupportedFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(SourceClusterNotSupportedFaultSchema)),
            },
          },
        },
        '484': {
          description: 'BlueGreenDeploymentAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(BlueGreenDeploymentAlreadyExistsFaultSchema)),
            },
          },
        },
        '485': {
          description: 'DBParameterGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBParameterGroupNotFoundFaultSchema)),
            },
          },
        },
        '486': {
          description: 'DBClusterParameterGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBClusterParameterGroupNotFoundFaultSchema)),
            },
          },
        },
        '487': {
          description: 'InstanceQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InstanceQuotaExceededFaultSchema)) },
          },
        },
        '488': {
          description: 'DBClusterQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBClusterQuotaExceededFaultSchema)) },
          },
        },
        '489': {
          description: 'InvalidDBInstanceStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidDBInstanceStateFaultSchema)) },
          },
        },
        '490': {
          description: 'InvalidDBClusterStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidDBClusterStateFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          BlueGreenDeploymentName: Type.String({
            pattern: '[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*',
            minLength: 1,
            maxLength: 60,
          }),
          Source: Type.String({
            pattern: '^arn:[A-Za-z][0-9A-Za-z-:._]*',
            minLength: 1,
            maxLength: 2048,
          }),
          TargetEngineVersion: Type.Optional(
            Type.String({ pattern: '[0-9A-Za-z-_.]+', minLength: 1, maxLength: 64 }),
          ),
          TargetDBParameterGroupName: Type.Optional(
            Type.String({
              pattern:
                '[A-Za-z](?!.*--)[0-9A-Za-z-]*[^-]|^default(?!.*--)(?!.*\\.\\.)[0-9A-Za-z-.]*[^-]',
              minLength: 1,
              maxLength: 255,
            }),
          ),
          TargetDBClusterParameterGroupName: Type.Optional(
            Type.String({
              pattern:
                '[A-Za-z](?!.*--)[0-9A-Za-z-]*[^-]|^default(?!.*--)(?!.*\\.\\.)[0-9A-Za-z-.]*[^-]',
              minLength: 1,
              maxLength: 255,
            }),
          ),
          Tags: Type.Optional(
            Type.Array(Type.Intersect([TagSchema, Type.Any()]), {
              description:
                'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
            }),
          ),
          Action: Type.Literal('CreateBlueGreenDeployment'),
          Version: Type.Literal('2014-10-31'),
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
    '/#Action=CreateBlueGreenDeployment',
    describeRoute({
      operationId: 'POST_CreateBlueGreenDeployment',
      description:
        '<p>Creates a blue/green deployment.</p> <p>A blue/green deployment creates a staging environment that copies the production environment. In a blue/green deployment, the blue environment is the current production environment. The green environment is the staging environment. The staging environment stays in sync with the current production environment using logical replication.</p> <p>You can make changes to the databases in the green environment without affecting production workloads. For example, you can upgrade the major or minor DB engine version, change database parameters, or make schema changes in the staging environment. You can thoroughly test changes in the green environment. When ready, you can switch over the environments to promote the green environment to be the new production environment. The switchover typically takes under a minute.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/blue-green-deployments.html"> Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon Aurora User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CreateBlueGreenDeploymentResponseSchema)),
            },
          },
        },
        '480': {
          description: 'DBInstanceNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBInstanceNotFoundFaultSchema)) },
          },
        },
        '481': {
          description: 'DBClusterNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBClusterNotFoundFaultSchema)) },
          },
        },
        '482': {
          description: 'SourceDatabaseNotSupportedFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(SourceDatabaseNotSupportedFaultSchema)),
            },
          },
        },
        '483': {
          description: 'SourceClusterNotSupportedFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(SourceClusterNotSupportedFaultSchema)),
            },
          },
        },
        '484': {
          description: 'BlueGreenDeploymentAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(BlueGreenDeploymentAlreadyExistsFaultSchema)),
            },
          },
        },
        '485': {
          description: 'DBParameterGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBParameterGroupNotFoundFaultSchema)),
            },
          },
        },
        '486': {
          description: 'DBClusterParameterGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBClusterParameterGroupNotFoundFaultSchema)),
            },
          },
        },
        '487': {
          description: 'InstanceQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InstanceQuotaExceededFaultSchema)) },
          },
        },
        '488': {
          description: 'DBClusterQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBClusterQuotaExceededFaultSchema)) },
          },
        },
        '489': {
          description: 'InvalidDBInstanceStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidDBInstanceStateFaultSchema)) },
          },
        },
        '490': {
          description: 'InvalidDBClusterStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidDBClusterStateFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('CreateBlueGreenDeployment'),
          Version: Type.Literal('2014-10-31'),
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
