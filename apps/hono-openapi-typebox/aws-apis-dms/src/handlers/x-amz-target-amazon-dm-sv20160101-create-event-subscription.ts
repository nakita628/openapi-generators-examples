import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ResourceNotFoundFaultSchema,
  ResourceAlreadyExistsFaultSchema,
  ResourceQuotaExceededFaultSchema,
  CreateEventSubscriptionResponseSchema,
  CreateEventSubscriptionMessageSchema,
  SNSInvalidTopicFaultSchema,
  SNSNoAuthorizationFaultSchema,
  KMSAccessDeniedFaultSchema,
  KMSDisabledFaultSchema,
  KMSInvalidStateFaultSchema,
  KMSNotFoundFaultSchema,
  KMSThrottlingFaultSchema,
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

export const xAmzTargetAmazonDmSv20160101CreateEventSubscriptionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.CreateEventSubscription',
  describeRoute({
    operationId: 'CreateEventSubscription',
    description:
      '<p> Creates an DMS event notification subscription. </p> <p>You can specify the type of source (<code>SourceType</code>) you want to be notified of, provide a list of DMS source IDs (<code>SourceIds</code>) that triggers the events, and provide a list of event categories (<code>EventCategories</code>) for events you want to be notified of. If you specify both the <code>SourceType</code> and <code>SourceIds</code>, such as <code>SourceType = replication-instance</code> and <code>SourceIdentifier = my-replinstance</code>, you will be notified of all the replication instance events for the specified source. If you specify a <code>SourceType</code> but don\'t specify a <code>SourceIdentifier</code>, you receive notice of the events for that source type for all your DMS sources. If you don\'t specify either <code>SourceType</code> nor <code>SourceIdentifier</code>, you will be notified of events generated from all DMS sources belonging to your customer account.</p> <p>For more information about DMS events, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Events.html">Working with Events and Notifications</a> in the <i>Database Migration Service User Guide.</i> </p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CreateEventSubscriptionResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ResourceQuotaExceededFault',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceQuotaExceededFaultSchema)),
          },
        },
      },
      '481': {
        description: 'ResourceNotFoundFault',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ResourceNotFoundFaultSchema)) },
        },
      },
      '482': {
        description: 'ResourceAlreadyExistsFault',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceAlreadyExistsFaultSchema)),
          },
        },
      },
      '483': {
        description: 'SNSInvalidTopicFault',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(SNSInvalidTopicFaultSchema)) },
        },
      },
      '484': {
        description: 'SNSNoAuthorizationFault',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(SNSNoAuthorizationFaultSchema)),
          },
        },
      },
      '485': {
        description: 'KMSAccessDeniedFault',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(KMSAccessDeniedFaultSchema)) },
        },
      },
      '486': {
        description: 'KMSDisabledFault',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(KMSDisabledFaultSchema)) },
        },
      },
      '487': {
        description: 'KMSInvalidStateFault',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(KMSInvalidStateFaultSchema)) },
        },
      },
      '488': {
        description: 'KMSNotFoundFault',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(KMSNotFoundFaultSchema)) },
        },
      },
      '489': {
        description: 'KMSThrottlingFault',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(KMSThrottlingFaultSchema)) },
        },
      },
    },
  }),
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
        'x-amz-target': Type.Literal('AmazonDMSv20160101.CreateEventSubscription'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(CreateEventSubscriptionMessageSchema)),
  (c) => { throw new Error('Not implemented') },
)
