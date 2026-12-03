import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AddOrderDealsRequestSchema,
  AddOrderDealsResponseSchema,
  AddOrderNotesRequestSchema,
  AddOrderNotesResponseSchema,
  CreateOrdersRequestSchema,
  CreateOrdersResponseSchema,
  DeleteOrderDealsRequestSchema,
  DeleteOrderDealsResponseSchema,
  EditAllOrderDealsRequestSchema,
  EditAllOrderDealsResponseSchema,
  GetOrderDealsResponseSchema,
  GetOrderNotesResponseSchema,
  GetOrdersResponseSchema,
  ProposalSchema,
} from '../components'

export const proposalsHandler = new Hono()
  .post(
    '/proposals/insert',
    describeRoute({
      description: 'Create the given list of proposals',
      operationId: 'adexchangebuyer.proposals.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CreateOrdersResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
      tags: ['proposals'],
    }),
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
    validator('json', CreateOrdersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/proposals/search',
    describeRoute({
      description: 'Search for proposals using pql query',
      operationId: 'adexchangebuyer.proposals.search',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetOrdersResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
      tags: ['proposals'],
    }),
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
          pqlQuery: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/proposals/:proposalId',
    describeRoute({
      description: 'Get a proposal given its id',
      operationId: 'adexchangebuyer.proposals.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProposalSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
      tags: ['proposals'],
    }),
    validator('param', v.object({ proposalId: v.string() })),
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
  .get(
    '/proposals/:proposalId/deals',
    describeRoute({
      description: 'List all the deals for a given proposal',
      operationId: 'adexchangebuyer.marketplacedeals.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetOrderDealsResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
      tags: ['marketplacedeals'],
    }),
    validator('param', v.object({ proposalId: v.string() })),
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
          pqlQuery: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/proposals/:proposalId/deals/delete',
    describeRoute({
      description: 'Delete the specified deals from the proposal',
      operationId: 'adexchangebuyer.marketplacedeals.delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeleteOrderDealsResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
      tags: ['marketplacedeals'],
    }),
    validator('param', v.object({ proposalId: v.string() })),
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
    validator('json', DeleteOrderDealsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/proposals/:proposalId/deals/insert',
    describeRoute({
      description: 'Add new deals for the specified proposal',
      operationId: 'adexchangebuyer.marketplacedeals.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AddOrderDealsResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
      tags: ['marketplacedeals'],
    }),
    validator('param', v.object({ proposalId: v.string() })),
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
    validator('json', AddOrderDealsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/proposals/:proposalId/deals/update',
    describeRoute({
      description: 'Replaces all the deals in the proposal with the passed in deals',
      operationId: 'adexchangebuyer.marketplacedeals.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EditAllOrderDealsResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
      tags: ['marketplacedeals'],
    }),
    validator('param', v.object({ proposalId: v.string() })),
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
    validator('json', EditAllOrderDealsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/proposals/:proposalId/notes',
    describeRoute({
      description: 'Get all the notes associated with a proposal',
      operationId: 'adexchangebuyer.marketplacenotes.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetOrderNotesResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
      tags: ['marketplacenotes'],
    }),
    validator('param', v.object({ proposalId: v.string() })),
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
          pqlQuery: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/proposals/:proposalId/notes/insert',
    describeRoute({
      description: 'Add notes to the proposal',
      operationId: 'adexchangebuyer.marketplacenotes.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AddOrderNotesResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
      tags: ['marketplacenotes'],
    }),
    validator('param', v.object({ proposalId: v.string() })),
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
    validator('json', AddOrderNotesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/proposals/:proposalId/setupcomplete',
    describeRoute({
      description: 'Update the given proposal to indicate that setup has been completed.',
      operationId: 'adexchangebuyer.proposals.setupcomplete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
      tags: ['proposals'],
    }),
    validator('param', v.object({ proposalId: v.string() })),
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
    '/proposals/:proposalId/:revisionNumber/:updateAction',
    describeRoute({
      description: 'Update the given proposal',
      operationId: 'adexchangebuyer.proposals.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProposalSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
      tags: ['proposals'],
    }),
    validator(
      'param',
      v.object({
        proposalId: v.string(),
        revisionNumber: v.string(),
        updateAction: v.picklist([
          'accept',
          'cancel',
          'propose',
          'proposeAndAccept',
          'unknownAction',
          'updateNonTerms',
        ]),
      }),
    ),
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
    validator('json', ProposalSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/proposals/:proposalId/:revisionNumber/:updateAction',
    describeRoute({
      description: 'Update the given proposal. This method supports patch semantics.',
      operationId: 'adexchangebuyer.proposals.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProposalSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
      tags: ['proposals'],
    }),
    validator(
      'param',
      v.object({
        proposalId: v.string(),
        revisionNumber: v.string(),
        updateAction: v.picklist([
          'accept',
          'cancel',
          'propose',
          'proposeAndAccept',
          'unknownAction',
          'updateNonTerms',
        ]),
      }),
    ),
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
    validator('json', ProposalSchema),
    (c) => { throw new Error('Not implemented') },
  )
