import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { CollectionResponseWithTotalDomainSchema, DomainSchema, ErrorResponse } from '../components'

export const cmsHandler = new Hono()
  .get(
    '/cms/domains/2026-09',
    describeRoute({
      tags: ['Basic'],
      summary: 'List Domains',
      description:
        'Retrieve a list of content domains associated with your HubSpot account. This endpoint allows filtering by creation and update timestamps, sorting, and pagination. It is useful for managing and reviewing the domains configured in your CMS.',
      operationId: 'get-/cms/domains/2026-09_/cms/domains/v3',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(CollectionResponseWithTotalDomainSchema),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['cms.domains.read'] },
        { oauth2: ['content'] },
        { oauth2: ['cms.domains.write'] },
        { oauth2: ['cms.knowledge_base.settings.read'] },
        { oauth2: ['cms.knowledge_base.settings.write'] },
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
          .meta({ examples: [null] })
          .exactOptional(),
        createdAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/domains/2026-09/:domainId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Get a single domain',
      description: 'Returns a single domains with the id specified.',
      operationId: 'get-/cms/domains/2026-09/{domainId}_getById',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(DomainSchema), example: null } },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['cms.domains.read'] },
        { oauth2: ['content'] },
        { oauth2: ['cms.domains.write'] },
        { oauth2: ['cms.knowledge_base.settings.read'] },
        { oauth2: ['cms.knowledge_base.settings.write'] },
      ],
    }),
    validator('param', z.object({ domainId: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
