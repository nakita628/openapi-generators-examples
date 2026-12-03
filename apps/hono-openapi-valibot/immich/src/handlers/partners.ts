import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(v.array(PartnerResponseDtoSchema)) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve partners',
      tags: ['Partners'],
    }),
    validator('query', v.object({ direction: PartnerDirectionSchema })),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
