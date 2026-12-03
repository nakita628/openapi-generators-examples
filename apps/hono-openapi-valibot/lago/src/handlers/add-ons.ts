import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AddOnsPaginatedSchema,
  AddOnCreateInputSchema,
  AddOnSchema,
  AddOnUpdateInputSchema,
  UnauthorizedResponse,
  ForbiddenResponse,
  BadRequestResponse,
  UnprocessableEntityResponse,
  NotFoundResponse,
} from '../components'

export const addOnsHandler = new Hono()
  .get(
    '/add_ons',
    describeRoute({
      tags: ['add_ons'],
      summary: 'List all add-ons',
      description: 'This endpoint is used to list all existing add-ons.',
      operationId: 'findAllAddOns',
      responses: {
        '200': {
          description: 'Add-ons',
          content: { 'application/json': { schema: resolver(AddOnsPaginatedSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/add_ons',
    describeRoute({
      tags: ['add_ons'],
      summary: 'Create an add-on',
      description:
        'This endpoint is used to create an add-on that can be then attached to a one-off invoice.',
      operationId: 'createAddOn',
      responses: {
        '200': {
          description: 'Add-on created',
          content: { 'application/json': { schema: resolver(AddOnSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('json', AddOnCreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/add_ons/:code',
    describeRoute({
      tags: ['add_ons'],
      summary: 'Retrieve an add-on',
      description: 'This endpoint is used to retrieve a specific add-on.',
      operationId: 'findAddOn',
      responses: {
        '200': {
          description: 'Add-on',
          content: { 'application/json': { schema: resolver(AddOnSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['setup_fee'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/add_ons/:code',
    describeRoute({
      tags: ['add_ons'],
      summary: 'Update an add-on',
      description: 'This endpoint is used to update an existing add-on.',
      operationId: 'updateAddOn',
      responses: {
        '200': {
          description: 'Add-on updated',
          content: { 'application/json': { schema: resolver(AddOnSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['setup_fee'] })) }),
    ),
    validator('json', AddOnUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/add_ons/:code',
    describeRoute({
      tags: ['add_ons'],
      summary: 'Delete an add-on',
      description:
        'This endpoint is used to delete an existing add-on. The fixed charges that use this add-on are deleted too.',
      operationId: 'destroyAddOn',
      responses: {
        '200': {
          description: 'Add-on deleted',
          content: { 'application/json': { schema: resolver(AddOnSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['setup_fee'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
