import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CreateCampaignDTOSchema,
  CampaignSchema,
  CampaignPaginatedResponseSchema,
  UpdateCampaignDTOSchema,
} from '../components'

export const campaignHandler = new Hono()
  .get(
    '/campaign',
    describeRoute({
      operationId: 'CampaignController_findAll',
      summary: 'List Campaigns',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(CampaignPaginatedResponseSchema) } },
        },
      },
      tags: ['Campaigns'],
      security: [{ bearer: [] }],
    }),
    validator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        status: z
          .enum(['scheduled', 'in-progress', 'ended', 'cancelled', 'archived'])
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
        sortBy: z.enum(['createdAt', 'duration', 'cost']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(1000),
          )
          .exactOptional(),
        createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/campaign',
    describeRoute({
      operationId: 'CampaignController_create',
      summary: 'Create Campaign',
      responses: {
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(CampaignSchema) } },
        },
      },
      tags: ['Campaigns'],
      security: [{ bearer: [] }],
    }),
    validator('json', CreateCampaignDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/campaign/:id',
    describeRoute({
      operationId: 'CampaignController_findOne',
      summary: 'Get Campaign',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(CampaignSchema) } },
        },
      },
      tags: ['Campaigns'],
      security: [{ bearer: [] }],
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/campaign/:id',
    describeRoute({
      operationId: 'CampaignController_remove',
      summary: 'Delete Campaign',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(CampaignSchema) } },
        },
      },
      tags: ['Campaigns'],
      security: [{ bearer: [] }],
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/campaign/:id',
    describeRoute({
      operationId: 'CampaignController_update',
      summary: 'Update Campaign',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(CampaignSchema) } },
        },
      },
      tags: ['Campaigns'],
      security: [{ bearer: [] }],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('json', UpdateCampaignDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
