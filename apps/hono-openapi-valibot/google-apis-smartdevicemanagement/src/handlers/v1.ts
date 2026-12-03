import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  GoogleHomeEnterpriseSdmV1ExecuteDeviceCommandRequestSchema,
  GoogleHomeEnterpriseSdmV1ExecuteDeviceCommandResponseSchema,
  GoogleHomeEnterpriseSdmV1ListDevicesResponseSchema,
  GoogleHomeEnterpriseSdmV1ListRoomsResponseSchema,
  GoogleHomeEnterpriseSdmV1ListStructuresResponseSchema,
  GoogleHomeEnterpriseSdmV1RoomSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/:name',
    describeRoute({
      description: 'Gets a room managed by the enterprise.',
      operationId: 'smartdevicemanagement.enterprises.structures.rooms.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GoogleHomeEnterpriseSdmV1RoomSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/sdm.service'],
          Oauth2c: ['https://www.googleapis.com/auth/sdm.service'],
        },
      ],
      tags: ['enterprises'],
    }),
    validator('param', v.object({ name: v.string() })),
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
    '/v1/:name:executeCommand',
    describeRoute({
      description: 'Executes a command to device managed by the enterprise.',
      operationId: 'smartdevicemanagement.enterprises.devices.executeCommand',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GoogleHomeEnterpriseSdmV1ExecuteDeviceCommandResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/sdm.service'],
          Oauth2c: ['https://www.googleapis.com/auth/sdm.service'],
        },
      ],
      tags: ['enterprises'],
    }),
    validator('param', v.object({ name: v.string() })),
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
    validator('json', GoogleHomeEnterpriseSdmV1ExecuteDeviceCommandRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:parent/devices',
    describeRoute({
      description: 'Lists devices managed by the enterprise.',
      operationId: 'smartdevicemanagement.enterprises.devices.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GoogleHomeEnterpriseSdmV1ListDevicesResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/sdm.service'],
          Oauth2c: ['https://www.googleapis.com/auth/sdm.service'],
        },
      ],
      tags: ['enterprises'],
    }),
    validator('param', v.object({ parent: v.string() })),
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
          filter: v.string(),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:parent/rooms',
    describeRoute({
      description: 'Lists rooms managed by the enterprise.',
      operationId: 'smartdevicemanagement.enterprises.structures.rooms.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GoogleHomeEnterpriseSdmV1ListRoomsResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/sdm.service'],
          Oauth2c: ['https://www.googleapis.com/auth/sdm.service'],
        },
      ],
      tags: ['enterprises'],
    }),
    validator('param', v.object({ parent: v.string() })),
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
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:parent/structures',
    describeRoute({
      description: 'Lists structures managed by the enterprise.',
      operationId: 'smartdevicemanagement.enterprises.structures.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GoogleHomeEnterpriseSdmV1ListStructuresResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/sdm.service'],
          Oauth2c: ['https://www.googleapis.com/auth/sdm.service'],
        },
      ],
      tags: ['enterprises'],
    }),
    validator('param', v.object({ parent: v.string() })),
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
          filter: v.string(),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
