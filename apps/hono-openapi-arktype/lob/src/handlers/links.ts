import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ErrorSchema,
  CampaignIdSchema,
  LinkResponseSchema,
  LinkDeleteResponseSchema,
  LinkUpdateSchema,
  LinksResponseSchema,
  LinkSingleSchema,
} from '../components'

export const linksHandler = new Hono()
  .get(
    '/links/:link_id',
    describeRoute({
      operationId: 'links_get',
      summary: 'Retrieve a link',
      description: 'Retrieves a single shortened link.',
      tags: ['URL Shortener'],
      responses: {
        '200': {
          description: 'Returns a single link.',
          content: { 'application/json': { schema: resolver(LinkResponseSchema) } },
        },
        default: {
          description: 'Error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', type({ link_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/links/:link_id',
    describeRoute({
      operationId: 'links_delete',
      summary: 'Delete Link',
      description: 'Delete the shortened link.',
      tags: ['URL Shortener'],
      responses: {
        '200': {
          description: 'Returns the deleted short link object',
          content: { 'application/json': { schema: resolver(LinkDeleteResponseSchema) } },
        },
        default: {
          description: 'Error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', type({ link_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/links/:link_id',
    describeRoute({
      operationId: 'link_update',
      summary: 'Update a Link',
      description: 'Update any of the properties of a shortened link.',
      tags: ['URL Shortener'],
      responses: {
        '200': {
          description: 'Returns the updated link.',
          content: { 'application/json': { schema: resolver(LinkResponseSchema) } },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': {
              schema: resolver(ErrorSchema),
              example: {
                error: { code: 'invalid', message: 'redirect_link is required', status_code: 422 },
              },
            },
          },
        },
      },
    }),
    validator('param', type({ link_id: 'string' })),
    validator('json', LinkUpdateSchema),
    validator('form', LinkUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/links',
    describeRoute({
      operationId: 'links_list',
      summary: 'List all links',
      description:
        'Retrieves a list of shortened links. The list is sorted by  creation date, with the most recently created appearing first.',
      tags: ['URL Shortener'],
      responses: {
        '200': {
          description: 'Returns the deleted link object.',
          content: { 'application/json': { schema: resolver(LinksResponseSchema) } },
        },
        default: {
          description: 'Error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'before/after?': type(
          type({
            'before?': type('string').describe(
              'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            ),
            'after?': type('string').describe(
              'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            ),
          }),
        ).and('unknown | unknown'),
        'campaign_id?': CampaignIdSchema,
        'domain_id?': type('string').and(/^(dom)_[a-zA-Z0-9]+$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/links',
    describeRoute({
      operationId: 'link_create',
      summary: 'Create Link',
      description:
        "Given a long URL, shorten your URL either by using a custom domain or Lob's own short domain.",
      tags: ['URL Shortener'],
      responses: {
        '200': {
          description: 'Returns a successfully created link.',
          content: { 'application/json': { schema: resolver(LinkResponseSchema) } },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': {
              schema: resolver(ErrorSchema),
              example: {
                error: { code: 'invalid', message: 'redirect_link is required', status_code: 422 },
              },
            },
          },
        },
      },
    }),
    validator('json', LinkSingleSchema),
    validator('form', LinkSingleSchema),
    (c) => { throw new Error('Not implemented') },
  )
