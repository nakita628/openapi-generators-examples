import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CreateOrUpdateCompanyRequestSchema,
  UpdateCompanyRequestSchema,
  IntercomVersionSchema,
  CompanySearchRequestSchema,
} from '../components'

export const companiesHandler = new Hono()
  .get(
    '/companies',
    sValidator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        company_id: z.string().exactOptional(),
        tag_id: z.string().exactOptional(),
        segment_id: z.string().exactOptional(),
        type: z.enum(['user', 'users']).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(60),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies',
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', CreateOrUpdateCompanyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:company_id',
    sValidator('param', z.object({ company_id: z.string() })),
    sValidator(
      'query',
      z.object({
        type: z.enum(['user', 'users']).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(60),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/companies/:company_id',
    sValidator('param', z.object({ company_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', UpdateCompanyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/companies/:company_id',
    sValidator('param', z.object({ company_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:company_id/contacts',
    sValidator('param', z.object({ company_id: z.string() })),
    sValidator(
      'query',
      z.object({
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        starting_after: z.string().exactOptional(),
        include_merge_history: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:company_id/segments',
    sValidator('param', z.object({ company_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:company_id/notes',
    sValidator('param', z.object({ company_id: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        order: z.enum(['asc', 'desc']).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:company_id/notes',
    sValidator('param', z.object({ company_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator(
      'json',
      z.object({
        body: z.string().meta({ description: 'The text of the note.', examples: ['New note'] }),
        admin_id: z
          .string()
          .meta({
            description:
              'The unique identifier of the admin creating the note. If not provided, defaults to the admin associated with the access token.',
            examples: ['991267583'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/search',
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', CompanySearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/list',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(60),
          )
          .exactOptional(),
        order: z.enum(['asc', 'desc']).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/scroll',
    sValidator('query', z.object({ scroll_param: z.string().exactOptional() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
