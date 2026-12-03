import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  StringSchema,
  SNSInvalidTopicFaultSchema,
  SNSNoAuthorizationFaultSchema,
  SNSTopicArnNotFoundFaultSchema,
  SubscriptionEventIdNotFoundFaultSchema,
  SubscriptionCategoryNotFoundFaultSchema,
  SubscriptionSeverityNotFoundFaultSchema,
  SourceNotFoundFaultSchema,
  SubscriptionNotFoundFaultSchema,
  InvalidSubscriptionStateFaultSchema,
  ModifyEventSubscriptionResultSchema,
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

export const actionModifyEventSubscriptionHandler = new Hono()
  .get(
    '/#Action=ModifyEventSubscription',
    describeRoute({
      operationId: 'GET_ModifyEventSubscription',
      description: 'Modifies an existing Amazon Redshift event notification subscription.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ModifyEventSubscriptionResultSchema)),
            },
          },
        },
        '480': {
          description: 'SubscriptionNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(SubscriptionNotFoundFaultSchema)) },
          },
        },
        '481': {
          description: 'SNSInvalidTopicFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(SNSInvalidTopicFaultSchema)) },
          },
        },
        '482': {
          description: 'SNSNoAuthorizationFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(SNSNoAuthorizationFaultSchema)) },
          },
        },
        '483': {
          description: 'SNSTopicArnNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(SNSTopicArnNotFoundFaultSchema)) },
          },
        },
        '484': {
          description: 'SubscriptionEventIdNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(SubscriptionEventIdNotFoundFaultSchema)),
            },
          },
        },
        '485': {
          description: 'SubscriptionCategoryNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(SubscriptionCategoryNotFoundFaultSchema)),
            },
          },
        },
        '486': {
          description: 'SubscriptionSeverityNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(SubscriptionSeverityNotFoundFaultSchema)),
            },
          },
        },
        '487': {
          description: 'SourceNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(SourceNotFoundFaultSchema)) },
          },
        },
        '488': {
          description: 'InvalidSubscriptionStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidSubscriptionStateFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          SubscriptionName: Type.String({ maxLength: 2147483647 }),
          SnsTopicArn: Type.Optional(Type.String({ maxLength: 2147483647 })),
          SourceType: Type.Optional(Type.String({ maxLength: 2147483647 })),
          SourceIds: Type.Optional(Type.Array(Type.Intersect([StringSchema, Type.Any()]))),
          EventCategories: Type.Optional(Type.Array(Type.Intersect([StringSchema, Type.Any()]))),
          Severity: Type.Optional(Type.String({ maxLength: 2147483647 })),
          Enabled: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          Action: Type.Literal('ModifyEventSubscription'),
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
    '/#Action=ModifyEventSubscription',
    describeRoute({
      operationId: 'POST_ModifyEventSubscription',
      description: 'Modifies an existing Amazon Redshift event notification subscription.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ModifyEventSubscriptionResultSchema)),
            },
          },
        },
        '480': {
          description: 'SubscriptionNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(SubscriptionNotFoundFaultSchema)) },
          },
        },
        '481': {
          description: 'SNSInvalidTopicFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(SNSInvalidTopicFaultSchema)) },
          },
        },
        '482': {
          description: 'SNSNoAuthorizationFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(SNSNoAuthorizationFaultSchema)) },
          },
        },
        '483': {
          description: 'SNSTopicArnNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(SNSTopicArnNotFoundFaultSchema)) },
          },
        },
        '484': {
          description: 'SubscriptionEventIdNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(SubscriptionEventIdNotFoundFaultSchema)),
            },
          },
        },
        '485': {
          description: 'SubscriptionCategoryNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(SubscriptionCategoryNotFoundFaultSchema)),
            },
          },
        },
        '486': {
          description: 'SubscriptionSeverityNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(SubscriptionSeverityNotFoundFaultSchema)),
            },
          },
        },
        '487': {
          description: 'SourceNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(SourceNotFoundFaultSchema)) },
          },
        },
        '488': {
          description: 'InvalidSubscriptionStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidSubscriptionStateFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('ModifyEventSubscription'),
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
