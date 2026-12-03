import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AddMessageRequestSchema,
  EventTicketClassSchema,
  EventTicketClassAddMessageResponseSchema,
  EventTicketClassListResponseSchema,
  EventTicketObjectSchema,
  EventTicketObjectAddMessageResponseSchema,
  EventTicketObjectListResponseSchema,
  FlightClassSchema,
  FlightClassAddMessageResponseSchema,
  FlightClassListResponseSchema,
  FlightObjectSchema,
  FlightObjectAddMessageResponseSchema,
  FlightObjectListResponseSchema,
  GenericClassSchema,
  GenericClassListResponseSchema,
  GenericObjectSchema,
  GenericObjectListResponseSchema,
  GiftCardClassSchema,
  GiftCardClassAddMessageResponseSchema,
  GiftCardClassListResponseSchema,
  GiftCardObjectSchema,
  GiftCardObjectAddMessageResponseSchema,
  GiftCardObjectListResponseSchema,
  IssuerSchema,
  IssuerListResponseSchema,
  JwtInsertResponseSchema,
  JwtResourceSchema,
  LoyaltyClassSchema,
  LoyaltyClassAddMessageResponseSchema,
  LoyaltyClassListResponseSchema,
  LoyaltyObjectSchema,
  LoyaltyObjectAddMessageResponseSchema,
  LoyaltyObjectListResponseSchema,
  ModifyLinkedOfferObjectsRequestSchema,
  OfferClassSchema,
  OfferClassAddMessageResponseSchema,
  OfferClassListResponseSchema,
  OfferObjectSchema,
  OfferObjectAddMessageResponseSchema,
  OfferObjectListResponseSchema,
  PermissionsSchema,
  SmartTapSchema,
  TransitClassSchema,
  TransitClassAddMessageResponseSchema,
  TransitClassListResponseSchema,
  TransitObjectSchema,
  TransitObjectAddMessageResponseSchema,
  TransitObjectListResponseSchema,
  UploadPrivateDataRequestSchema,
  UploadPrivateDataResponseSchema,
  UploadPrivateImageResponseSchema,
} from '../components'

export const walletobjectsHandler = new Hono()
  .get(
    '/walletobjects/v1/eventTicketClass',
    describeRoute({
      description: 'Returns a list of all event ticket classes for a given issuer ID.',
      operationId: 'walletobjects.eventticketclass.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EventTicketClassListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['eventticketclass'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          issuerId: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          token: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/walletobjects/v1/eventTicketClass',
    describeRoute({
      description: 'Inserts an event ticket class with the given ID and properties.',
      operationId: 'walletobjects.eventticketclass.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EventTicketClassSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['eventticketclass'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', EventTicketClassSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/walletobjects/v1/eventTicketClass/:resourceId',
    describeRoute({
      description: 'Returns the event ticket class with the given class ID.',
      operationId: 'walletobjects.eventticketclass.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EventTicketClassSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['eventticketclass'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/walletobjects/v1/eventTicketClass/:resourceId',
    describeRoute({
      description: 'Updates the event ticket class referenced by the given class ID.',
      operationId: 'walletobjects.eventticketclass.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EventTicketClassSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['eventticketclass'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', EventTicketClassSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/walletobjects/v1/eventTicketClass/:resourceId',
    describeRoute({
      description:
        'Updates the event ticket class referenced by the given class ID. This method supports patch semantics.',
      operationId: 'walletobjects.eventticketclass.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EventTicketClassSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['eventticketclass'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', EventTicketClassSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/walletobjects/v1/eventTicketClass/:resourceId/addMessage',
    describeRoute({
      description: 'Adds a message to the event ticket class referenced by the given class ID.',
      operationId: 'walletobjects.eventticketclass.addmessage',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(EventTicketClassAddMessageResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['eventticketclass'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', AddMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/walletobjects/v1/eventTicketObject',
    describeRoute({
      description: 'Returns a list of all event ticket objects for a given issuer ID.',
      operationId: 'walletobjects.eventticketobject.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(EventTicketObjectListResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['eventticketobject'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          classId: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          token: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/walletobjects/v1/eventTicketObject',
    describeRoute({
      description: 'Inserts an event ticket object with the given ID and properties.',
      operationId: 'walletobjects.eventticketobject.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EventTicketObjectSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['eventticketobject'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', EventTicketObjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/walletobjects/v1/eventTicketObject/:resourceId',
    describeRoute({
      description: 'Returns the event ticket object with the given object ID.',
      operationId: 'walletobjects.eventticketobject.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EventTicketObjectSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['eventticketobject'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/walletobjects/v1/eventTicketObject/:resourceId',
    describeRoute({
      description: 'Updates the event ticket object referenced by the given object ID.',
      operationId: 'walletobjects.eventticketobject.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EventTicketObjectSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['eventticketobject'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', EventTicketObjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/walletobjects/v1/eventTicketObject/:resourceId',
    describeRoute({
      description:
        'Updates the event ticket object referenced by the given object ID. This method supports patch semantics.',
      operationId: 'walletobjects.eventticketobject.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EventTicketObjectSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['eventticketobject'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', EventTicketObjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/walletobjects/v1/eventTicketObject/:resourceId/addMessage',
    describeRoute({
      description: 'Adds a message to the event ticket object referenced by the given object ID.',
      operationId: 'walletobjects.eventticketobject.addmessage',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(EventTicketObjectAddMessageResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['eventticketobject'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', AddMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/walletobjects/v1/eventTicketObject/:resourceId/modifyLinkedOfferObjects',
    describeRoute({
      description: 'Modifies linked offer objects for the event ticket object with the given ID.',
      operationId: 'walletobjects.eventticketobject.modifylinkedofferobjects',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EventTicketObjectSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['eventticketobject'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', ModifyLinkedOfferObjectsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/walletobjects/v1/flightClass',
    describeRoute({
      description: 'Returns a list of all flight classes for a given issuer ID.',
      operationId: 'walletobjects.flightclass.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FlightClassListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['flightclass'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          issuerId: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          token: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/walletobjects/v1/flightClass',
    describeRoute({
      description: 'Inserts an flight class with the given ID and properties.',
      operationId: 'walletobjects.flightclass.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FlightClassSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['flightclass'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', FlightClassSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/walletobjects/v1/flightClass/:resourceId',
    describeRoute({
      description: 'Returns the flight class with the given class ID.',
      operationId: 'walletobjects.flightclass.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FlightClassSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['flightclass'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/walletobjects/v1/flightClass/:resourceId',
    describeRoute({
      description: 'Updates the flight class referenced by the given class ID.',
      operationId: 'walletobjects.flightclass.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FlightClassSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['flightclass'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', FlightClassSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/walletobjects/v1/flightClass/:resourceId',
    describeRoute({
      description:
        'Updates the flight class referenced by the given class ID. This method supports patch semantics.',
      operationId: 'walletobjects.flightclass.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FlightClassSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['flightclass'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', FlightClassSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/walletobjects/v1/flightClass/:resourceId/addMessage',
    describeRoute({
      description: 'Adds a message to the flight class referenced by the given class ID.',
      operationId: 'walletobjects.flightclass.addmessage',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(FlightClassAddMessageResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['flightclass'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', AddMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/walletobjects/v1/flightObject',
    describeRoute({
      description: 'Returns a list of all flight objects for a given issuer ID.',
      operationId: 'walletobjects.flightobject.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FlightObjectListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['flightobject'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          classId: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          token: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/walletobjects/v1/flightObject',
    describeRoute({
      description: 'Inserts an flight object with the given ID and properties.',
      operationId: 'walletobjects.flightobject.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FlightObjectSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['flightobject'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', FlightObjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/walletobjects/v1/flightObject/:resourceId',
    describeRoute({
      description: 'Returns the flight object with the given object ID.',
      operationId: 'walletobjects.flightobject.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FlightObjectSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['flightobject'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/walletobjects/v1/flightObject/:resourceId',
    describeRoute({
      description: 'Updates the flight object referenced by the given object ID.',
      operationId: 'walletobjects.flightobject.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FlightObjectSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['flightobject'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', FlightObjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/walletobjects/v1/flightObject/:resourceId',
    describeRoute({
      description:
        'Updates the flight object referenced by the given object ID. This method supports patch semantics.',
      operationId: 'walletobjects.flightobject.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FlightObjectSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['flightobject'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', FlightObjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/walletobjects/v1/flightObject/:resourceId/addMessage',
    describeRoute({
      description: 'Adds a message to the flight object referenced by the given object ID.',
      operationId: 'walletobjects.flightobject.addmessage',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(FlightObjectAddMessageResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['flightobject'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', AddMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/walletobjects/v1/genericClass',
    describeRoute({
      description: 'Returns a list of all generic classes for a given issuer ID.',
      operationId: 'walletobjects.genericclass.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GenericClassListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['genericclass'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          issuerId: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          token: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/walletobjects/v1/genericClass',
    describeRoute({
      description: 'Inserts a generic class with the given ID and properties.',
      operationId: 'walletobjects.genericclass.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GenericClassSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['genericclass'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', GenericClassSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/walletobjects/v1/genericClass/:resourceId',
    describeRoute({
      description: 'Returns the generic class with the given class ID.',
      operationId: 'walletobjects.genericclass.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GenericClassSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['genericclass'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/walletobjects/v1/genericClass/:resourceId',
    describeRoute({
      description: 'Updates the Generic class referenced by the given class ID.',
      operationId: 'walletobjects.genericclass.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GenericClassSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['genericclass'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', GenericClassSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/walletobjects/v1/genericClass/:resourceId',
    describeRoute({
      description:
        'Updates the generic class referenced by the given class ID. This method supports patch semantics.',
      operationId: 'walletobjects.genericclass.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GenericClassSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['genericclass'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', GenericClassSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/walletobjects/v1/genericObject',
    describeRoute({
      description: 'Returns a list of all generic objects for a given issuer ID.',
      operationId: 'walletobjects.genericobject.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GenericObjectListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['genericobject'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          classId: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          token: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/walletobjects/v1/genericObject',
    describeRoute({
      description: 'Inserts a generic object with the given ID and properties.',
      operationId: 'walletobjects.genericobject.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GenericObjectSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['genericobject'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', GenericObjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/walletobjects/v1/genericObject/:resourceId',
    describeRoute({
      description: 'Returns the generic object with the given object ID.',
      operationId: 'walletobjects.genericobject.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GenericObjectSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['genericobject'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/walletobjects/v1/genericObject/:resourceId',
    describeRoute({
      description: 'Updates the generic object referenced by the given object ID.',
      operationId: 'walletobjects.genericobject.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GenericObjectSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['genericobject'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', GenericObjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/walletobjects/v1/genericObject/:resourceId',
    describeRoute({
      description:
        'Updates the generic object referenced by the given object ID. This method supports patch semantics.',
      operationId: 'walletobjects.genericobject.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GenericObjectSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['genericobject'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', GenericObjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/walletobjects/v1/giftCardClass',
    describeRoute({
      description: 'Returns a list of all gift card classes for a given issuer ID.',
      operationId: 'walletobjects.giftcardclass.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GiftCardClassListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['giftcardclass'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          issuerId: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          token: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/walletobjects/v1/giftCardClass',
    describeRoute({
      description: 'Inserts an gift card class with the given ID and properties.',
      operationId: 'walletobjects.giftcardclass.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GiftCardClassSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['giftcardclass'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', GiftCardClassSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/walletobjects/v1/giftCardClass/:resourceId',
    describeRoute({
      description: 'Returns the gift card class with the given class ID.',
      operationId: 'walletobjects.giftcardclass.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GiftCardClassSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['giftcardclass'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/walletobjects/v1/giftCardClass/:resourceId',
    describeRoute({
      description: 'Updates the gift card class referenced by the given class ID.',
      operationId: 'walletobjects.giftcardclass.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GiftCardClassSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['giftcardclass'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', GiftCardClassSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/walletobjects/v1/giftCardClass/:resourceId',
    describeRoute({
      description:
        'Updates the gift card class referenced by the given class ID. This method supports patch semantics.',
      operationId: 'walletobjects.giftcardclass.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GiftCardClassSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['giftcardclass'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', GiftCardClassSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/walletobjects/v1/giftCardClass/:resourceId/addMessage',
    describeRoute({
      description: 'Adds a message to the gift card class referenced by the given class ID.',
      operationId: 'walletobjects.giftcardclass.addmessage',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GiftCardClassAddMessageResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['giftcardclass'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', AddMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/walletobjects/v1/giftCardObject',
    describeRoute({
      description: 'Returns a list of all gift card objects for a given issuer ID.',
      operationId: 'walletobjects.giftcardobject.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GiftCardObjectListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['giftcardobject'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          classId: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          token: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/walletobjects/v1/giftCardObject',
    describeRoute({
      description: 'Inserts an gift card object with the given ID and properties.',
      operationId: 'walletobjects.giftcardobject.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GiftCardObjectSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['giftcardobject'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', GiftCardObjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/walletobjects/v1/giftCardObject/:resourceId',
    describeRoute({
      description: 'Returns the gift card object with the given object ID.',
      operationId: 'walletobjects.giftcardobject.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GiftCardObjectSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['giftcardobject'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/walletobjects/v1/giftCardObject/:resourceId',
    describeRoute({
      description: 'Updates the gift card object referenced by the given object ID.',
      operationId: 'walletobjects.giftcardobject.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GiftCardObjectSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['giftcardobject'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', GiftCardObjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/walletobjects/v1/giftCardObject/:resourceId',
    describeRoute({
      description:
        'Updates the gift card object referenced by the given object ID. This method supports patch semantics.',
      operationId: 'walletobjects.giftcardobject.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GiftCardObjectSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['giftcardobject'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', GiftCardObjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/walletobjects/v1/giftCardObject/:resourceId/addMessage',
    describeRoute({
      description: 'Adds a message to the gift card object referenced by the given object ID.',
      operationId: 'walletobjects.giftcardobject.addmessage',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GiftCardObjectAddMessageResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['giftcardobject'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', AddMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/walletobjects/v1/issuer',
    describeRoute({
      description: 'Returns a list of all issuers shared to the caller.',
      operationId: 'walletobjects.issuer.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IssuerListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['issuer'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/walletobjects/v1/issuer',
    describeRoute({
      description: 'Inserts an issuer with the given ID and properties.',
      operationId: 'walletobjects.issuer.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IssuerSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['issuer'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', IssuerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/walletobjects/v1/issuer/:resourceId',
    describeRoute({
      description: 'Returns the issuer with the given issuer ID.',
      operationId: 'walletobjects.issuer.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IssuerSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['issuer'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/walletobjects/v1/issuer/:resourceId',
    describeRoute({
      description: 'Updates the issuer referenced by the given issuer ID.',
      operationId: 'walletobjects.issuer.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IssuerSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['issuer'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', IssuerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/walletobjects/v1/issuer/:resourceId',
    describeRoute({
      description:
        'Updates the issuer referenced by the given issuer ID. This method supports patch semantics.',
      operationId: 'walletobjects.issuer.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IssuerSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['issuer'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', IssuerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/walletobjects/v1/jwt',
    describeRoute({
      description: 'Inserts the resources in the JWT.',
      operationId: 'walletobjects.jwt.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(JwtInsertResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['jwt'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', JwtResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/walletobjects/v1/loyaltyClass',
    describeRoute({
      description: 'Returns a list of all loyalty classes for a given issuer ID.',
      operationId: 'walletobjects.loyaltyclass.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LoyaltyClassListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['loyaltyclass'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          issuerId: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          token: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/walletobjects/v1/loyaltyClass',
    describeRoute({
      description: 'Inserts an loyalty class with the given ID and properties.',
      operationId: 'walletobjects.loyaltyclass.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LoyaltyClassSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['loyaltyclass'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', LoyaltyClassSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/walletobjects/v1/loyaltyClass/:resourceId',
    describeRoute({
      description: 'Returns the loyalty class with the given class ID.',
      operationId: 'walletobjects.loyaltyclass.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LoyaltyClassSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['loyaltyclass'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/walletobjects/v1/loyaltyClass/:resourceId',
    describeRoute({
      description: 'Updates the loyalty class referenced by the given class ID.',
      operationId: 'walletobjects.loyaltyclass.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LoyaltyClassSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['loyaltyclass'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', LoyaltyClassSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/walletobjects/v1/loyaltyClass/:resourceId',
    describeRoute({
      description:
        'Updates the loyalty class referenced by the given class ID. This method supports patch semantics.',
      operationId: 'walletobjects.loyaltyclass.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LoyaltyClassSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['loyaltyclass'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', LoyaltyClassSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/walletobjects/v1/loyaltyClass/:resourceId/addMessage',
    describeRoute({
      description: 'Adds a message to the loyalty class referenced by the given class ID.',
      operationId: 'walletobjects.loyaltyclass.addmessage',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(LoyaltyClassAddMessageResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['loyaltyclass'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', AddMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/walletobjects/v1/loyaltyObject',
    describeRoute({
      description: 'Returns a list of all loyalty objects for a given issuer ID.',
      operationId: 'walletobjects.loyaltyobject.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LoyaltyObjectListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['loyaltyobject'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          classId: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          token: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/walletobjects/v1/loyaltyObject',
    describeRoute({
      description: 'Inserts an loyalty object with the given ID and properties.',
      operationId: 'walletobjects.loyaltyobject.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LoyaltyObjectSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['loyaltyobject'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', LoyaltyObjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/walletobjects/v1/loyaltyObject/:resourceId',
    describeRoute({
      description: 'Returns the loyalty object with the given object ID.',
      operationId: 'walletobjects.loyaltyobject.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LoyaltyObjectSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['loyaltyobject'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/walletobjects/v1/loyaltyObject/:resourceId',
    describeRoute({
      description: 'Updates the loyalty object referenced by the given object ID.',
      operationId: 'walletobjects.loyaltyobject.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LoyaltyObjectSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['loyaltyobject'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', LoyaltyObjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/walletobjects/v1/loyaltyObject/:resourceId',
    describeRoute({
      description:
        'Updates the loyalty object referenced by the given object ID. This method supports patch semantics.',
      operationId: 'walletobjects.loyaltyobject.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LoyaltyObjectSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['loyaltyobject'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', LoyaltyObjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/walletobjects/v1/loyaltyObject/:resourceId/addMessage',
    describeRoute({
      description: 'Adds a message to the loyalty object referenced by the given object ID.',
      operationId: 'walletobjects.loyaltyobject.addmessage',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(LoyaltyObjectAddMessageResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['loyaltyobject'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', AddMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/walletobjects/v1/loyaltyObject/:resourceId/modifyLinkedOfferObjects',
    describeRoute({
      description: 'Modifies linked offer objects for the loyalty object with the given ID.',
      operationId: 'walletobjects.loyaltyobject.modifylinkedofferobjects',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LoyaltyObjectSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['loyaltyobject'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', ModifyLinkedOfferObjectsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/walletobjects/v1/offerClass',
    describeRoute({
      description: 'Returns a list of all offer classes for a given issuer ID.',
      operationId: 'walletobjects.offerclass.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OfferClassListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['offerclass'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          issuerId: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          token: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/walletobjects/v1/offerClass',
    describeRoute({
      description: 'Inserts an offer class with the given ID and properties.',
      operationId: 'walletobjects.offerclass.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OfferClassSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['offerclass'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', OfferClassSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/walletobjects/v1/offerClass/:resourceId',
    describeRoute({
      description: 'Returns the offer class with the given class ID.',
      operationId: 'walletobjects.offerclass.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OfferClassSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['offerclass'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/walletobjects/v1/offerClass/:resourceId',
    describeRoute({
      description: 'Updates the offer class referenced by the given class ID.',
      operationId: 'walletobjects.offerclass.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OfferClassSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['offerclass'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', OfferClassSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/walletobjects/v1/offerClass/:resourceId',
    describeRoute({
      description:
        'Updates the offer class referenced by the given class ID. This method supports patch semantics.',
      operationId: 'walletobjects.offerclass.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OfferClassSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['offerclass'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', OfferClassSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/walletobjects/v1/offerClass/:resourceId/addMessage',
    describeRoute({
      description: 'Adds a message to the offer class referenced by the given class ID.',
      operationId: 'walletobjects.offerclass.addmessage',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OfferClassAddMessageResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['offerclass'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', AddMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/walletobjects/v1/offerObject',
    describeRoute({
      description: 'Returns a list of all offer objects for a given issuer ID.',
      operationId: 'walletobjects.offerobject.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OfferObjectListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['offerobject'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          classId: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          token: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/walletobjects/v1/offerObject',
    describeRoute({
      description: 'Inserts an offer object with the given ID and properties.',
      operationId: 'walletobjects.offerobject.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OfferObjectSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['offerobject'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', OfferObjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/walletobjects/v1/offerObject/:resourceId',
    describeRoute({
      description: 'Returns the offer object with the given object ID.',
      operationId: 'walletobjects.offerobject.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OfferObjectSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['offerobject'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/walletobjects/v1/offerObject/:resourceId',
    describeRoute({
      description: 'Updates the offer object referenced by the given object ID.',
      operationId: 'walletobjects.offerobject.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OfferObjectSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['offerobject'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', OfferObjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/walletobjects/v1/offerObject/:resourceId',
    describeRoute({
      description:
        'Updates the offer object referenced by the given object ID. This method supports patch semantics.',
      operationId: 'walletobjects.offerobject.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OfferObjectSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['offerobject'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', OfferObjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/walletobjects/v1/offerObject/:resourceId/addMessage',
    describeRoute({
      description: 'Adds a message to the offer object referenced by the given object ID.',
      operationId: 'walletobjects.offerobject.addmessage',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(OfferObjectAddMessageResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['offerobject'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', AddMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/walletobjects/v1/permissions/:resourceId',
    describeRoute({
      description: 'Returns the permissions for the given issuer id.',
      operationId: 'walletobjects.permissions.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PermissionsSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['permissions'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/walletobjects/v1/permissions/:resourceId',
    describeRoute({
      description: 'Updates the permissions for the given issuer.',
      operationId: 'walletobjects.permissions.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PermissionsSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['permissions'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', PermissionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/walletobjects/v1/privateContent/uploadPrivateData',
    describeRoute({
      description: 'Upload private data (text or URI) and returns an Id to be used in its place.',
      operationId: 'walletobjects.walletobjects.v1.privateContent.uploadPrivateData',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UploadPrivateDataResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['walletobjects'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', UploadPrivateDataRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/walletobjects/v1/privateContent/:issuerId/uploadPrivateImage',
    describeRoute({
      description: 'Uploads a private image and returns an Id to be used in its place.',
      operationId: 'walletobjects.media.upload',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UploadPrivateImageResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['media'],
    }),
    validator('param', v.object({ issuerId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/walletobjects/v1/smartTap',
    describeRoute({
      description: 'Inserts the smart tap.',
      operationId: 'walletobjects.smarttap.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SmartTapSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['smarttap'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', SmartTapSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/walletobjects/v1/transitClass',
    describeRoute({
      description: 'Returns a list of all transit classes for a given issuer ID.',
      operationId: 'walletobjects.transitclass.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransitClassListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['transitclass'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          issuerId: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          token: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/walletobjects/v1/transitClass',
    describeRoute({
      description: 'Inserts a transit class with the given ID and properties.',
      operationId: 'walletobjects.transitclass.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransitClassSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['transitclass'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', TransitClassSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/walletobjects/v1/transitClass/:resourceId',
    describeRoute({
      description: 'Returns the transit class with the given class ID.',
      operationId: 'walletobjects.transitclass.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransitClassSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['transitclass'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/walletobjects/v1/transitClass/:resourceId',
    describeRoute({
      description: 'Updates the transit class referenced by the given class ID.',
      operationId: 'walletobjects.transitclass.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransitClassSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['transitclass'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', TransitClassSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/walletobjects/v1/transitClass/:resourceId',
    describeRoute({
      description:
        'Updates the transit class referenced by the given class ID. This method supports patch semantics.',
      operationId: 'walletobjects.transitclass.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransitClassSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['transitclass'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', TransitClassSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/walletobjects/v1/transitClass/:resourceId/addMessage',
    describeRoute({
      description: 'Adds a message to the transit class referenced by the given class ID.',
      operationId: 'walletobjects.transitclass.addmessage',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(TransitClassAddMessageResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['transitclass'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', AddMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/walletobjects/v1/transitObject',
    describeRoute({
      description: 'Returns a list of all transit objects for a given issuer ID.',
      operationId: 'walletobjects.transitobject.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransitObjectListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['transitobject'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          classId: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          token: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/walletobjects/v1/transitObject',
    describeRoute({
      description: 'Inserts an transit object with the given ID and properties.',
      operationId: 'walletobjects.transitobject.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransitObjectSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['transitobject'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', TransitObjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/walletobjects/v1/transitObject/:resourceId',
    describeRoute({
      description: 'Returns the transit object with the given object ID.',
      operationId: 'walletobjects.transitobject.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransitObjectSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['transitobject'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/walletobjects/v1/transitObject/:resourceId',
    describeRoute({
      description: 'Updates the transit object referenced by the given object ID.',
      operationId: 'walletobjects.transitobject.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransitObjectSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['transitobject'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', TransitObjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/walletobjects/v1/transitObject/:resourceId',
    describeRoute({
      description:
        'Updates the transit object referenced by the given object ID. This method supports patch semantics.',
      operationId: 'walletobjects.transitobject.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransitObjectSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['transitobject'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', TransitObjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/walletobjects/v1/transitObject/:resourceId/addMessage',
    describeRoute({
      description: 'Adds a message to the transit object referenced by the given object ID.',
      operationId: 'walletobjects.transitobject.addmessage',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(TransitObjectAddMessageResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
      tags: ['transitobject'],
    }),
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', AddMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
