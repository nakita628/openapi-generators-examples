import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CacheSecurityGroupNotFoundFaultSchema,
  AuthorizeCacheSecurityGroupIngressResultSchema,
  InvalidCacheSecurityGroupStateFaultSchema,
  AuthorizationAlreadyExistsFaultSchema,
  InvalidParameterValueExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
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

export const actionAuthorizeCacheSecurityGroupIngressHandler = new Hono()
  .get(
    '/#Action=AuthorizeCacheSecurityGroupIngress',
    describeRoute({
      operationId: 'GET_AuthorizeCacheSecurityGroupIngress',
      description:
        '<p>Allows network ingress to a cache security group. Applications using ElastiCache must be running on Amazon EC2, and Amazon EC2 security groups are used as the authorization mechanism.</p> <note> <p>You cannot authorize ingress from an Amazon EC2 security group in one region to an ElastiCache cluster in another region.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(AuthorizeCacheSecurityGroupIngressResultSchema)),
            },
          },
        },
        '480': {
          description: 'CacheSecurityGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CacheSecurityGroupNotFoundFaultSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidCacheSecurityGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidCacheSecurityGroupStateFaultSchema)),
            },
          },
        },
        '482': {
          description: 'AuthorizationAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(AuthorizationAlreadyExistsFaultSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidParameterValueException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidParameterCombinationException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidParameterCombinationExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          CacheSecurityGroupName: Type.String(),
          EC2SecurityGroupName: Type.String(),
          EC2SecurityGroupOwnerId: Type.String(),
          Action: Type.Literal('AuthorizeCacheSecurityGroupIngress'),
          Version: Type.Literal('2015-02-02'),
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
    '/#Action=AuthorizeCacheSecurityGroupIngress',
    describeRoute({
      operationId: 'POST_AuthorizeCacheSecurityGroupIngress',
      description:
        '<p>Allows network ingress to a cache security group. Applications using ElastiCache must be running on Amazon EC2, and Amazon EC2 security groups are used as the authorization mechanism.</p> <note> <p>You cannot authorize ingress from an Amazon EC2 security group in one region to an ElastiCache cluster in another region.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(AuthorizeCacheSecurityGroupIngressResultSchema)),
            },
          },
        },
        '480': {
          description: 'CacheSecurityGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CacheSecurityGroupNotFoundFaultSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidCacheSecurityGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidCacheSecurityGroupStateFaultSchema)),
            },
          },
        },
        '482': {
          description: 'AuthorizationAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(AuthorizationAlreadyExistsFaultSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidParameterValueException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidParameterCombinationException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidParameterCombinationExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('AuthorizeCacheSecurityGroupIngress'),
          Version: Type.Literal('2015-02-02'),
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
