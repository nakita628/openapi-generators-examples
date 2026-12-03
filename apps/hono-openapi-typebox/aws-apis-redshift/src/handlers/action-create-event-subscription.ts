import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  StringSchema,
  TagSchema,
  TagLimitExceededFaultSchema,
  InvalidTagFaultSchema,
  CreateEventSubscriptionResultSchema,
  EventSubscriptionQuotaExceededFaultSchema,
  SubscriptionAlreadyExistFaultSchema,
  SNSInvalidTopicFaultSchema,
  SNSNoAuthorizationFaultSchema,
  SNSTopicArnNotFoundFaultSchema,
  SubscriptionEventIdNotFoundFaultSchema,
  SubscriptionCategoryNotFoundFaultSchema,
  SubscriptionSeverityNotFoundFaultSchema,
  SourceNotFoundFaultSchema,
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

export const actionCreateEventSubscriptionHandler = new Hono()
  .get(
    '/#Action=CreateEventSubscription',
    describeRoute({
      operationId: 'GET_CreateEventSubscription',
      description:
        '<p>Creates an Amazon Redshift event notification subscription. This action requires an ARN (Amazon Resource Name) of an Amazon SNS topic created by either the Amazon Redshift console, the Amazon SNS console, or the Amazon SNS API. To obtain an ARN with Amazon SNS, you must create a topic in Amazon SNS and subscribe to the topic. The ARN is displayed in the SNS console.</p> <p>You can specify the source type, and lists of Amazon Redshift source IDs, event categories, and event severities. Notifications will be sent for all events you want that match those criteria. For example, you can specify source type = cluster, source ID = my-cluster-1 and mycluster2, event categories = Availability, Backup, and severity = ERROR. The subscription will only send notifications for those ERROR events in the Availability and Backup categories for the specified clusters.</p> <p>If you specify both the source type and source IDs, such as source type = cluster and source identifier = my-cluster-1, notifications will be sent for all the cluster events for my-cluster-1. If you specify a source type but do not specify a source identifier, you will receive notice of the events for the objects of that type in your Amazon Web Services account. If you do not specify either the SourceType nor the SourceIdentifier, you will be notified of events generated from all Amazon Redshift sources belonging to your Amazon Web Services account. You must specify a source type if you specify a source ID.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CreateEventSubscriptionResultSchema)),
            },
          },
        },
        '480': {
          description: 'EventSubscriptionQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(EventSubscriptionQuotaExceededFaultSchema)),
            },
          },
        },
        '481': {
          description: 'SubscriptionAlreadyExistFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(SubscriptionAlreadyExistFaultSchema)),
            },
          },
        },
        '482': {
          description: 'SNSInvalidTopicFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(SNSInvalidTopicFaultSchema)) },
          },
        },
        '483': {
          description: 'SNSNoAuthorizationFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(SNSNoAuthorizationFaultSchema)) },
          },
        },
        '484': {
          description: 'SNSTopicArnNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(SNSTopicArnNotFoundFaultSchema)) },
          },
        },
        '485': {
          description: 'SubscriptionEventIdNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(SubscriptionEventIdNotFoundFaultSchema)),
            },
          },
        },
        '486': {
          description: 'SubscriptionCategoryNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(SubscriptionCategoryNotFoundFaultSchema)),
            },
          },
        },
        '487': {
          description: 'SubscriptionSeverityNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(SubscriptionSeverityNotFoundFaultSchema)),
            },
          },
        },
        '488': {
          description: 'SourceNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(SourceNotFoundFaultSchema)) },
          },
        },
        '489': {
          description: 'TagLimitExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(TagLimitExceededFaultSchema)) },
          },
        },
        '490': {
          description: 'InvalidTagFault',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(InvalidTagFaultSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          SubscriptionName: Type.String({ maxLength: 2147483647 }),
          SnsTopicArn: Type.String({ maxLength: 2147483647 }),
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
          Tags: Type.Optional(Type.Array(Type.Intersect([TagSchema, Type.Any()]))),
          Action: Type.Literal('CreateEventSubscription'),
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
    '/#Action=CreateEventSubscription',
    describeRoute({
      operationId: 'POST_CreateEventSubscription',
      description:
        '<p>Creates an Amazon Redshift event notification subscription. This action requires an ARN (Amazon Resource Name) of an Amazon SNS topic created by either the Amazon Redshift console, the Amazon SNS console, or the Amazon SNS API. To obtain an ARN with Amazon SNS, you must create a topic in Amazon SNS and subscribe to the topic. The ARN is displayed in the SNS console.</p> <p>You can specify the source type, and lists of Amazon Redshift source IDs, event categories, and event severities. Notifications will be sent for all events you want that match those criteria. For example, you can specify source type = cluster, source ID = my-cluster-1 and mycluster2, event categories = Availability, Backup, and severity = ERROR. The subscription will only send notifications for those ERROR events in the Availability and Backup categories for the specified clusters.</p> <p>If you specify both the source type and source IDs, such as source type = cluster and source identifier = my-cluster-1, notifications will be sent for all the cluster events for my-cluster-1. If you specify a source type but do not specify a source identifier, you will receive notice of the events for the objects of that type in your Amazon Web Services account. If you do not specify either the SourceType nor the SourceIdentifier, you will be notified of events generated from all Amazon Redshift sources belonging to your Amazon Web Services account. You must specify a source type if you specify a source ID.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CreateEventSubscriptionResultSchema)),
            },
          },
        },
        '480': {
          description: 'EventSubscriptionQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(EventSubscriptionQuotaExceededFaultSchema)),
            },
          },
        },
        '481': {
          description: 'SubscriptionAlreadyExistFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(SubscriptionAlreadyExistFaultSchema)),
            },
          },
        },
        '482': {
          description: 'SNSInvalidTopicFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(SNSInvalidTopicFaultSchema)) },
          },
        },
        '483': {
          description: 'SNSNoAuthorizationFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(SNSNoAuthorizationFaultSchema)) },
          },
        },
        '484': {
          description: 'SNSTopicArnNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(SNSTopicArnNotFoundFaultSchema)) },
          },
        },
        '485': {
          description: 'SubscriptionEventIdNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(SubscriptionEventIdNotFoundFaultSchema)),
            },
          },
        },
        '486': {
          description: 'SubscriptionCategoryNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(SubscriptionCategoryNotFoundFaultSchema)),
            },
          },
        },
        '487': {
          description: 'SubscriptionSeverityNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(SubscriptionSeverityNotFoundFaultSchema)),
            },
          },
        },
        '488': {
          description: 'SourceNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(SourceNotFoundFaultSchema)) },
          },
        },
        '489': {
          description: 'TagLimitExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(TagLimitExceededFaultSchema)) },
          },
        },
        '490': {
          description: 'InvalidTagFault',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(InvalidTagFaultSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('CreateEventSubscription'),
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
