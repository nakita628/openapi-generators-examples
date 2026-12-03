import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CollectionResponsePublicOwnerForwardPagingSchema,
  PublicOwnerSchema,
  ErrorResponse,
} from '../components'

export const crmHandler = new Hono()
  .get(
    '/crm/owners/2026-09',
    describeRoute({
      tags: ['Basic'],
      summary: 'List owners',
      description:
        "Retrieve a paginated list of owners from your HubSpot account. This endpoint allows filtering by email and supports pagination through the 'after' parameter. You can also specify the maximum number of results per page and choose to include archived owners in the response.",
      operationId: 'get-/crm/owners/2026-09_/crm/owners/v3',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(CollectionResponsePublicOwnerForwardPagingSchema),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['automation'] },
        { oauth2: ['crm.objects.owners.read'] },
        { oauth2: ['crm.pipelines.approval.read'] },
        { oauth2: ['crm.pipelines.governance.write'] },
      ],
    }),
    validator(
      'query',
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .stringbool()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
        email: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/owners/2026-09/:ownerId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve a specific owner by ID',
      description: "Retrieve details of a specific owner using either their 'id' or 'userId'.",
      operationId: 'get-/crm/owners/2026-09/{ownerId}_getById',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(PublicOwnerSchema), example: null } },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['automation'] },
        { oauth2: ['crm.objects.owners.read'] },
        { oauth2: ['crm.pipelines.approval.read'] },
        { oauth2: ['crm.pipelines.governance.write'] },
      ],
    }),
    validator(
      'param',
      z.object({
        ownerId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
      }),
    ),
    validator(
      'query',
      z.object({
        archived: z
          .stringbool()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
        idProperty: z
          .enum(['id', 'userId'])
          .default('id')
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
