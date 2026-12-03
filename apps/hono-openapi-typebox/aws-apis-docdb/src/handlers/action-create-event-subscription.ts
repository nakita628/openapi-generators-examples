import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  SourceNotFoundFaultSchema,
  TagSchema,
  StringSchema,
  CreateEventSubscriptionResultSchema,
  EventSubscriptionQuotaExceededFaultSchema,
  SubscriptionAlreadyExistFaultSchema,
  SNSInvalidTopicFaultSchema,
  SNSNoAuthorizationFaultSchema,
  SNSTopicArnNotFoundFaultSchema,
  SubscriptionCategoryNotFoundFaultSchema,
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
        '<p>Creates an Amazon DocumentDB event notification subscription. This action requires a topic Amazon Resource Name (ARN) created by using the Amazon DocumentDB console, the Amazon SNS console, or the Amazon SNS API. To obtain an ARN with Amazon SNS, you must create a topic in Amazon SNS and subscribe to the topic. The ARN is displayed in the Amazon SNS console.</p> <p>You can specify the type of source (<code>SourceType</code>) that you want to be notified of. You can also provide a list of Amazon DocumentDB sources (<code>SourceIds</code>) that trigger the events, and you can provide a list of event categories (<code>EventCategories</code>) for events that you want to be notified of. For example, you can specify <code>SourceType = db-instance</code>, <code>SourceIds = mydbinstance1, mydbinstance2</code> and <code>EventCategories = Availability, Backup</code>.</p> <p>If you specify both the <code>SourceType</code> and <code>SourceIds</code> (such as <code>SourceType = db-instance</code> and <code>SourceIdentifier = myDBInstance1</code>), you are notified of all the <code>db-instance</code> events for the specified source. If you specify a <code>SourceType</code> but do not specify a <code>SourceIdentifier</code>, you receive notice of the events for that source type for all your Amazon DocumentDB sources. If you do not specify either the <code>SourceType</code> or the <code>SourceIdentifier</code>, you are notified of events generated from all Amazon DocumentDB sources belonging to your customer account.</p>',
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
          description: 'SubscriptionCategoryNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(SubscriptionCategoryNotFoundFaultSchema)),
            },
          },
        },
        '486': {
          description: 'SourceNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(SourceNotFoundFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          SubscriptionName: Type.String(),
          SnsTopicArn: Type.String(),
          SourceType: Type.Optional(Type.String()),
          EventCategories: Type.Optional(Type.Array(Type.Intersect([StringSchema, Type.Any()]))),
          SourceIds: Type.Optional(Type.Array(Type.Intersect([StringSchema, Type.Any()]))),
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
    '/#Action=CreateEventSubscription',
    describeRoute({
      operationId: 'POST_CreateEventSubscription',
      description:
        '<p>Creates an Amazon DocumentDB event notification subscription. This action requires a topic Amazon Resource Name (ARN) created by using the Amazon DocumentDB console, the Amazon SNS console, or the Amazon SNS API. To obtain an ARN with Amazon SNS, you must create a topic in Amazon SNS and subscribe to the topic. The ARN is displayed in the Amazon SNS console.</p> <p>You can specify the type of source (<code>SourceType</code>) that you want to be notified of. You can also provide a list of Amazon DocumentDB sources (<code>SourceIds</code>) that trigger the events, and you can provide a list of event categories (<code>EventCategories</code>) for events that you want to be notified of. For example, you can specify <code>SourceType = db-instance</code>, <code>SourceIds = mydbinstance1, mydbinstance2</code> and <code>EventCategories = Availability, Backup</code>.</p> <p>If you specify both the <code>SourceType</code> and <code>SourceIds</code> (such as <code>SourceType = db-instance</code> and <code>SourceIdentifier = myDBInstance1</code>), you are notified of all the <code>db-instance</code> events for the specified source. If you specify a <code>SourceType</code> but do not specify a <code>SourceIdentifier</code>, you receive notice of the events for that source type for all your Amazon DocumentDB sources. If you do not specify either the <code>SourceType</code> or the <code>SourceIdentifier</code>, you are notified of events generated from all Amazon DocumentDB sources belonging to your customer account.</p>',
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
          description: 'SubscriptionCategoryNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(SubscriptionCategoryNotFoundFaultSchema)),
            },
          },
        },
        '486': {
          description: 'SourceNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(SourceNotFoundFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('CreateEventSubscription'),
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
