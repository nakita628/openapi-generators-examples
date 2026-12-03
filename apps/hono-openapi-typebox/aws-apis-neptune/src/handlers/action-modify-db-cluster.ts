import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DBClusterNotFoundFaultSchema,
  InvalidDBClusterStateFaultSchema,
  StringSchema,
  DBClusterAlreadyExistsFaultSchema,
  StorageQuotaExceededFaultSchema,
  DBSubnetGroupNotFoundFaultSchema,
  InvalidVPCNetworkStateFaultSchema,
  InvalidDBSubnetGroupStateFaultSchema,
  InvalidSubnetSchema,
  InvalidDBInstanceStateFaultSchema,
  DBClusterParameterGroupNotFoundFaultSchema,
  ModifyDBClusterResultSchema,
  LogTypeListSchema,
  InvalidDBSecurityGroupStateFaultSchema,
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

export const actionModifyDbClusterHandler = new Hono()
  .get(
    '/#Action=ModifyDBCluster',
    describeRoute({
      operationId: 'GET_ModifyDBCluster',
      description:
        'Modify a setting for a DB cluster. You can change one or more database configuration parameters by specifying these parameters and the new values in the request.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ModifyDBClusterResultSchema)) },
          },
        },
        '480': {
          description: 'DBClusterNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBClusterNotFoundFaultSchema)) },
          },
        },
        '481': {
          description: 'InvalidDBClusterStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidDBClusterStateFaultSchema)) },
          },
        },
        '482': {
          description: 'StorageQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(StorageQuotaExceededFaultSchema)) },
          },
        },
        '483': {
          description: 'DBSubnetGroupNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBSubnetGroupNotFoundFaultSchema)) },
          },
        },
        '484': {
          description: 'InvalidVPCNetworkStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidVPCNetworkStateFaultSchema)) },
          },
        },
        '485': {
          description: 'InvalidDBSubnetGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidDBSubnetGroupStateFaultSchema)),
            },
          },
        },
        '486': {
          description: 'InvalidSubnet',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(InvalidSubnetSchema)) } },
        },
        '487': {
          description: 'DBClusterParameterGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBClusterParameterGroupNotFoundFaultSchema)),
            },
          },
        },
        '488': {
          description: 'InvalidDBSecurityGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidDBSecurityGroupStateFaultSchema)),
            },
          },
        },
        '489': {
          description: 'InvalidDBInstanceStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidDBInstanceStateFaultSchema)) },
          },
        },
        '490': {
          description: 'DBClusterAlreadyExistsFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBClusterAlreadyExistsFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          DBClusterIdentifier: Type.String(),
          NewDBClusterIdentifier: Type.Optional(Type.String()),
          ApplyImmediately: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          BackupRetentionPeriod: Type.Optional(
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
          DBClusterParameterGroupName: Type.Optional(Type.String()),
          VpcSecurityGroupIds: Type.Optional(
            Type.Array(Type.Intersect([StringSchema, Type.Any()])),
          ),
          Port: Type.Optional(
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
          MasterUserPassword: Type.Optional(Type.String()),
          OptionGroupName: Type.Optional(Type.String()),
          PreferredBackupWindow: Type.Optional(Type.String()),
          PreferredMaintenanceWindow: Type.Optional(Type.String()),
          EnableIAMDatabaseAuthentication: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          CloudwatchLogsExportConfiguration: Type.Optional(
            Type.Object(
              {
                EnableLogTypes: Type.Optional(
                  Type.Intersect([
                    LogTypeListSchema,
                    Type.Any({ description: 'The list of log types to enable.' }),
                  ]),
                ),
                DisableLogTypes: Type.Optional(
                  Type.Intersect([
                    LogTypeListSchema,
                    Type.Any({ description: 'The list of log types to disable.' }),
                  ]),
                ),
              },
              {
                description:
                  '<p>The configuration setting for the log types to be enabled for export to CloudWatch Logs for a specific DB instance or DB cluster.</p> <p>The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs will be exported (or not exported) to CloudWatch Logs.</p>',
              },
            ),
          ),
          EngineVersion: Type.Optional(Type.String()),
          AllowMajorVersionUpgrade: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          DBInstanceParameterGroupName: Type.Optional(Type.String()),
          DeletionProtection: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          CopyTagsToSnapshot: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          ServerlessV2ScalingConfiguration: Type.Optional(
            Type.Object(
              {
                MinCapacity: Type.Optional(
                  Type.Intersect([
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Any({
                      description:
                        'The minimum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 8, 8.5, 9, and so on.',
                    }),
                  ]),
                ),
                MaxCapacity: Type.Optional(
                  Type.Intersect([
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Any({
                      description:
                        'The maximum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 40, 40.5, 41, and so on.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  '<p>Contains the scaling configuration of a Neptune Serverless DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/neptune/latest/userguide/neptune-serverless-using.html">Using Amazon Neptune Serverless</a> in the <i>Amazon Neptune User Guide</i>.</p>',
              },
            ),
          ),
          Action: Type.Literal('ModifyDBCluster'),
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
    '/#Action=ModifyDBCluster',
    describeRoute({
      operationId: 'POST_ModifyDBCluster',
      description:
        'Modify a setting for a DB cluster. You can change one or more database configuration parameters by specifying these parameters and the new values in the request.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ModifyDBClusterResultSchema)) },
          },
        },
        '480': {
          description: 'DBClusterNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBClusterNotFoundFaultSchema)) },
          },
        },
        '481': {
          description: 'InvalidDBClusterStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidDBClusterStateFaultSchema)) },
          },
        },
        '482': {
          description: 'StorageQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(StorageQuotaExceededFaultSchema)) },
          },
        },
        '483': {
          description: 'DBSubnetGroupNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBSubnetGroupNotFoundFaultSchema)) },
          },
        },
        '484': {
          description: 'InvalidVPCNetworkStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidVPCNetworkStateFaultSchema)) },
          },
        },
        '485': {
          description: 'InvalidDBSubnetGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidDBSubnetGroupStateFaultSchema)),
            },
          },
        },
        '486': {
          description: 'InvalidSubnet',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(InvalidSubnetSchema)) } },
        },
        '487': {
          description: 'DBClusterParameterGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBClusterParameterGroupNotFoundFaultSchema)),
            },
          },
        },
        '488': {
          description: 'InvalidDBSecurityGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidDBSecurityGroupStateFaultSchema)),
            },
          },
        },
        '489': {
          description: 'InvalidDBInstanceStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidDBInstanceStateFaultSchema)) },
          },
        },
        '490': {
          description: 'DBClusterAlreadyExistsFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBClusterAlreadyExistsFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('ModifyDBCluster'),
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
