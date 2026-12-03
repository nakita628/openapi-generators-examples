import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  PartnerCreateDtoSchema,
  PartnerDirectionSchema,
  PartnerResponseDtoSchema,
  PartnerUpdateDtoSchema,
} from '../components'

export const partnersHandler = new Hono()
  .get(
    '/partners',
    describeRoute({
      description: 'Retrieve a list of partners with whom assets are shared.',
      operationId: 'getPartners',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(PartnerResponseDtoSchema)) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve partners',
      tags: ['Partners'],
    }),
    validator('query', z.object({ direction: PartnerDirectionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/partners',
    describeRoute({
      description: 'Create a new partner to share assets with.',
      operationId: 'createPartner',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(PartnerResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Create a partner',
      tags: ['Partners'],
    }),
    validator('json', PartnerCreateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/partners/:id',
    describeRoute({
      description: "Specify whether a partner's assets should appear in the user's timeline.",
      operationId: 'updatePartner',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PartnerResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Update a partner',
      tags: ['Partners'],
    }),
    validator(
      'param',
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
      }),
    ),
    validator('json', PartnerUpdateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/partners/:id',
    describeRoute({
      description: 'Stop sharing assets with a partner.',
      operationId: 'removePartner',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Remove a partner',
      tags: ['Partners'],
    }),
    validator(
      'param',
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
