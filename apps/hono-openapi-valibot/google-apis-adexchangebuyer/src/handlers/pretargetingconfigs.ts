import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ accountId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          userIp: v.string(),
        }),
      ),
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
    validator('param', v.object({ accountId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          userIp: v.string(),
        }),
      ),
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
    validator('param', v.object({ accountId: v.string(), configId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          userIp: v.string(),
        }),
      ),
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
    validator('param', v.object({ accountId: v.string(), configId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          userIp: v.string(),
        }),
      ),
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
    validator('param', v.object({ accountId: v.string(), configId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          userIp: v.string(),
        }),
      ),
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
    validator('param', v.object({ accountId: v.string(), configId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          userIp: v.string(),
        }),
      ),
    ),
    validator('json', PretargetingConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
