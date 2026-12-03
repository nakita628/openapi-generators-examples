import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AdClientSchema,
  AdClientsSchema,
  CustomChannelSchema,
  CustomChannelsSchema,
  UrlChannelSchema,
  UrlChannelsSchema,
} from '../components'

export const adclientsHandler = new Hono()
  .get(
    '/adclients',
    describeRoute({
      description: 'List all host ad clients in this AdSense account.',
      operationId: 'adsensehost.adclients.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AdClientsSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
      tags: ['adclients'],
    }),
    validator(
      'query',
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/adclients/:adClientId',
    describeRoute({
      description: 'Get information about one of the ad clients in the Host AdSense account.',
      operationId: 'adsensehost.adclients.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AdClientSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
      tags: ['adclients'],
    }),
    validator('param', z.object({ adClientId: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/adclients/:adClientId/customchannels',
    describeRoute({
      description: 'List all host custom channels in this AdSense account.',
      operationId: 'adsensehost.customchannels.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CustomChannelsSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
      tags: ['customchannels'],
    }),
    validator('param', z.object({ adClientId: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/adclients/:adClientId/customchannels',
    describeRoute({
      description: 'Update a custom channel in the host AdSense account.',
      operationId: 'adsensehost.customchannels.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CustomChannelSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
      tags: ['customchannels'],
    }),
    validator('param', z.object({ adClientId: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    validator('json', CustomChannelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/adclients/:adClientId/customchannels',
    describeRoute({
      description: 'Add a new custom channel to the host AdSense account.',
      operationId: 'adsensehost.customchannels.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CustomChannelSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
      tags: ['customchannels'],
    }),
    validator('param', z.object({ adClientId: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    validator('json', CustomChannelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/adclients/:adClientId/customchannels',
    describeRoute({
      description:
        'Update a custom channel in the host AdSense account. This method supports patch semantics.',
      operationId: 'adsensehost.customchannels.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CustomChannelSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
      tags: ['customchannels'],
    }),
    validator('param', z.object({ adClientId: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        customChannelId: z.string(),
      }),
    ),
    validator('json', CustomChannelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/adclients/:adClientId/customchannels/:customChannelId',
    describeRoute({
      description: 'Get a specific custom channel from the host AdSense account.',
      operationId: 'adsensehost.customchannels.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CustomChannelSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
      tags: ['customchannels'],
    }),
    validator('param', z.object({ adClientId: z.string(), customChannelId: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/adclients/:adClientId/customchannels/:customChannelId',
    describeRoute({
      description: 'Delete a specific custom channel from the host AdSense account.',
      operationId: 'adsensehost.customchannels.delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CustomChannelSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
      tags: ['customchannels'],
    }),
    validator('param', z.object({ adClientId: z.string(), customChannelId: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/adclients/:adClientId/urlchannels',
    describeRoute({
      description: 'List all host URL channels in the host AdSense account.',
      operationId: 'adsensehost.urlchannels.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UrlChannelsSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
      tags: ['urlchannels'],
    }),
    validator('param', z.object({ adClientId: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/adclients/:adClientId/urlchannels',
    describeRoute({
      description: 'Add a new URL channel to the host AdSense account.',
      operationId: 'adsensehost.urlchannels.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UrlChannelSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
      tags: ['urlchannels'],
    }),
    validator('param', z.object({ adClientId: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    validator('json', UrlChannelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/adclients/:adClientId/urlchannels/:urlChannelId',
    describeRoute({
      description: 'Delete a URL channel from the host AdSense account.',
      operationId: 'adsensehost.urlchannels.delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UrlChannelSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
      tags: ['urlchannels'],
    }),
    validator('param', z.object({ adClientId: z.string(), urlChannelId: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
