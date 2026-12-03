import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AddOrderDealsRequestSchema,
  AddOrderNotesRequestSchema,
  CreateOrdersRequestSchema,
  DeleteOrderDealsRequestSchema,
  EditAllOrderDealsRequestSchema,
  ProposalSchema,
} from '../components'

export const proposalsHandler = new Hono()
  .post(
    '/proposals/insert',
    sValidator(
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
    sValidator('json', CreateOrdersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/proposals/search',
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        pqlQuery: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/proposals/:proposalId',
    sValidator('param', z.object({ proposalId: z.string() })),
    sValidator(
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
  .get(
    '/proposals/:proposalId/deals',
    sValidator('param', z.object({ proposalId: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        pqlQuery: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/proposals/:proposalId/deals/delete',
    sValidator('param', z.object({ proposalId: z.string() })),
    sValidator(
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
    sValidator('json', DeleteOrderDealsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/proposals/:proposalId/deals/insert',
    sValidator('param', z.object({ proposalId: z.string() })),
    sValidator(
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
    sValidator('json', AddOrderDealsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/proposals/:proposalId/deals/update',
    sValidator('param', z.object({ proposalId: z.string() })),
    sValidator(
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
    sValidator('json', EditAllOrderDealsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/proposals/:proposalId/notes',
    sValidator('param', z.object({ proposalId: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        pqlQuery: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/proposals/:proposalId/notes/insert',
    sValidator('param', z.object({ proposalId: z.string() })),
    sValidator(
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
    sValidator('json', AddOrderNotesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/proposals/:proposalId/setupcomplete',
    sValidator('param', z.object({ proposalId: z.string() })),
    sValidator(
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
    '/proposals/:proposalId/:revisionNumber/:updateAction',
    sValidator(
      'param',
      z.object({
        proposalId: z.string(),
        revisionNumber: z.string(),
        updateAction: z.enum([
          'accept',
          'cancel',
          'propose',
          'proposeAndAccept',
          'unknownAction',
          'updateNonTerms',
        ]),
      }),
    ),
    sValidator(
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
    sValidator('json', ProposalSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/proposals/:proposalId/:revisionNumber/:updateAction',
    sValidator(
      'param',
      z.object({
        proposalId: z.string(),
        revisionNumber: z.string(),
        updateAction: z.enum([
          'accept',
          'cancel',
          'propose',
          'proposeAndAccept',
          'unknownAction',
          'updateNonTerms',
        ]),
      }),
    ),
    sValidator(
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
    sValidator('json', ProposalSchema),
    (c) => { throw new Error('Not implemented') },
  )
