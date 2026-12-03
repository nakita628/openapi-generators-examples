import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DBInstanceNotFoundFaultSchema,
  InvalidDBInstanceStateFaultSchema,
  DBParameterGroupNotFoundFaultSchema,
  StorageQuotaExceededFaultSchema,
  InvalidVPCNetworkStateFaultSchema,
  DBInstanceAlreadyExistsFaultSchema,
  InsufficientDBInstanceCapacityFaultSchema,
  DBSecurityGroupNotFoundFaultSchema,
  StorageTypeNotSupportedFaultSchema,
  AuthorizationNotFoundFaultSchema,
  CertificateNotFoundFaultSchema,
  InvalidDBSecurityGroupStateFaultSchema,
  ModifyDBInstanceResultSchema,
  DBUpgradeDependencyFailureFaultSchema,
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

export const actionModifyDbInstanceHandler = new Hono()
  .get(
    '/#Action=ModifyDBInstance',
    describeRoute({
      operationId: 'GET_ModifyDBInstance',
      description:
        'Modifies settings for an instance. You can change one or more database configuration parameters by specifying these parameters and the new values in the request.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ModifyDBInstanceResultSchema)) },
          },
        },
        '480': {
          description: 'InvalidDBInstanceStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidDBInstanceStateFaultSchema)) },
          },
        },
        '481': {
          description: 'InvalidDBSecurityGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidDBSecurityGroupStateFaultSchema)),
            },
          },
        },
        '482': {
          description: 'DBInstanceAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBInstanceAlreadyExistsFaultSchema)),
            },
          },
        },
        '483': {
          description: 'DBInstanceNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBInstanceNotFoundFaultSchema)) },
          },
        },
        '484': {
          description: 'DBSecurityGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBSecurityGroupNotFoundFaultSchema)),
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
          description: 'InsufficientDBInstanceCapacityFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InsufficientDBInstanceCapacityFaultSchema)),
            },
          },
        },
        '487': {
          description: 'StorageQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(StorageQuotaExceededFaultSchema)) },
          },
        },
        '488': {
          description: 'InvalidVPCNetworkStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidVPCNetworkStateFaultSchema)) },
          },
        },
        '489': {
          description: 'DBUpgradeDependencyFailureFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBUpgradeDependencyFailureFaultSchema)),
            },
          },
        },
        '490': {
          description: 'StorageTypeNotSupportedFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(StorageTypeNotSupportedFaultSchema)),
            },
          },
        },
        '491': {
          description: 'AuthorizationNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(AuthorizationNotFoundFaultSchema)) },
          },
        },
        '492': {
          description: 'CertificateNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(CertificateNotFoundFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          DBInstanceIdentifier: Type.String(),
          DBInstanceClass: Type.Optional(Type.String()),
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
          PreferredMaintenanceWindow: Type.Optional(Type.String()),
          AutoMinorVersionUpgrade: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          NewDBInstanceIdentifier: Type.Optional(Type.String()),
          CACertificateIdentifier: Type.Optional(Type.String()),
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
          PromotionTier: Type.Optional(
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
          EnablePerformanceInsights: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          PerformanceInsightsKMSKeyId: Type.Optional(Type.String()),
          Action: Type.Literal('ModifyDBInstance'),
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
    '/#Action=ModifyDBInstance',
    describeRoute({
      operationId: 'POST_ModifyDBInstance',
      description:
        'Modifies settings for an instance. You can change one or more database configuration parameters by specifying these parameters and the new values in the request.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ModifyDBInstanceResultSchema)) },
          },
        },
        '480': {
          description: 'InvalidDBInstanceStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidDBInstanceStateFaultSchema)) },
          },
        },
        '481': {
          description: 'InvalidDBSecurityGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidDBSecurityGroupStateFaultSchema)),
            },
          },
        },
        '482': {
          description: 'DBInstanceAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBInstanceAlreadyExistsFaultSchema)),
            },
          },
        },
        '483': {
          description: 'DBInstanceNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBInstanceNotFoundFaultSchema)) },
          },
        },
        '484': {
          description: 'DBSecurityGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBSecurityGroupNotFoundFaultSchema)),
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
          description: 'InsufficientDBInstanceCapacityFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InsufficientDBInstanceCapacityFaultSchema)),
            },
          },
        },
        '487': {
          description: 'StorageQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(StorageQuotaExceededFaultSchema)) },
          },
        },
        '488': {
          description: 'InvalidVPCNetworkStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidVPCNetworkStateFaultSchema)) },
          },
        },
        '489': {
          description: 'DBUpgradeDependencyFailureFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBUpgradeDependencyFailureFaultSchema)),
            },
          },
        },
        '490': {
          description: 'StorageTypeNotSupportedFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(StorageTypeNotSupportedFaultSchema)),
            },
          },
        },
        '491': {
          description: 'AuthorizationNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(AuthorizationNotFoundFaultSchema)) },
          },
        },
        '492': {
          description: 'CertificateNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(CertificateNotFoundFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('ModifyDBInstance'),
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
