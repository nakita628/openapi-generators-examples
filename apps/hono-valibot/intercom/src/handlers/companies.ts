import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          name: v.string(),
          company_id: v.string(),
          tag_id: v.string(),
          segment_id: v.string(),
          type: v.picklist(['user', 'users']),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 60 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(60),
          ),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies',
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    sValidator('json', CreateOrUpdateCompanyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:company_id',
    sValidator('param', v.object({ company_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          type: v.picklist(['user', 'users']),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 60 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(60),
          ),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/companies/:company_id',
    sValidator('param', v.object({ company_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    sValidator('json', UpdateCompanyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/companies/:company_id',
    sValidator('param', v.object({ company_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:company_id/contacts',
    sValidator('param', v.object({ company_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          starting_after: v.string(),
          include_merge_history: v.string(),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:company_id/segments',
    sValidator('param', v.object({ company_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:company_id/notes',
    sValidator('param', v.object({ company_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          order: v.picklist(['asc', 'desc']),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:company_id/notes',
    sValidator('param', v.object({ company_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    sValidator(
      'json',
      v.object({
        body: v.pipe(
          v.string(),
          v.description('The text of the note.'),
          v.metadata({ examples: ['New note'] }),
        ),
        admin_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique identifier of the admin creating the note. If not provided, defaults to the admin associated with the access token.',
            ),
            v.metadata({ examples: ['991267583'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/search',
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    sValidator('json', CompanySearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/list',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 60 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(60),
          ),
          order: v.picklist(['asc', 'desc']),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/scroll',
    sValidator('query', v.partial(v.object({ scroll_param: v.string() }))),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
