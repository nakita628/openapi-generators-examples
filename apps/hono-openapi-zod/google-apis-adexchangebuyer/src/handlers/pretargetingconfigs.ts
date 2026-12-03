import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { PretargetingConfigSchema, PretargetingConfigListSchema } from '../components'

export const pretargetingconfigsHandler = new Hono()
  .get(
    '/pretargetingconfigs/:accountId',
    describeRoute({
      description: "Retrieves a list of the authenticated user's pretargeting configurations.",
      operationId: 'adexchangebuyer.pretargetingConfig.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PretargetingConfigListSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
      tags: ['pretargetingConfig'],
    }),
    validator('param', z.object({ accountId: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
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
  .post(
    '/pretargetingconfigs/:accountId',
    describeRoute({
      description: 'Inserts a new pretargeting configuration.',
      operationId: 'adexchangebuyer.pretargetingConfig.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PretargetingConfigSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
      tags: ['pretargetingConfig'],
    }),
    validator('param', z.object({ accountId: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    validator('json', PretargetingConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pretargetingconfigs/:accountId/:configId',
    describeRoute({
      description: 'Gets a specific pretargeting configuration',
      operationId: 'adexchangebuyer.pretargetingConfig.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PretargetingConfigSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
      tags: ['pretargetingConfig'],
    }),
    validator('param', z.object({ accountId: z.string(), configId: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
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
  .put(
    '/pretargetingconfigs/:accountId/:configId',
    describeRoute({
      description: 'Updates an existing pretargeting config.',
      operationId: 'adexchangebuyer.pretargetingConfig.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PretargetingConfigSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
      tags: ['pretargetingConfig'],
    }),
    validator('param', z.object({ accountId: z.string(), configId: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    validator('json', PretargetingConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/pretargetingconfigs/:accountId/:configId',
    describeRoute({
      description: 'Deletes an existing pretargeting config.',
      operationId: 'adexchangebuyer.pretargetingConfig.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
      tags: ['pretargetingConfig'],
    }),
    validator('param', z.object({ accountId: z.string(), configId: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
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
  .patch(
    '/pretargetingconfigs/:accountId/:configId',
    describeRoute({
      description: 'Updates an existing pretargeting config. This method supports patch semantics.',
      operationId: 'adexchangebuyer.pretargetingConfig.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PretargetingConfigSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
      tags: ['pretargetingConfig'],
    }),
    validator('param', z.object({ accountId: z.string(), configId: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    validator('json', PretargetingConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
