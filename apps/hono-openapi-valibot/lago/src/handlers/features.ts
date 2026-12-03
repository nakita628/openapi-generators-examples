import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  FeaturesPaginatedSchema,
  FeatureCreateInputSchema,
  FeatureSchema,
  FeatureUpdateInputSchema,
  UnauthorizedResponse,
  ForbiddenResponse,
  BadRequestResponse,
  UnprocessableEntityResponse,
  NotFoundResponse,
} from '../components'

export const featuresHandler = new Hono()
  .get(
    '/features',
    describeRoute({
      tags: ['features'],
      summary: 'List all features',
      description:
        'This endpoint retrieves all existing features that represent entitlement components of your application.',
      operationId: 'findAllFeatures',
      responses: {
        '200': {
          description: 'List of features',
          content: { 'application/json': { schema: resolver(FeaturesPaginatedSchema) } },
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
          search_term: v.pipe(v.string(), v.metadata({ examples: ['seats'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/features',
    describeRoute({
      tags: ['features'],
      summary: 'Create a feature',
      description:
        'This endpoint creates a new feature representing an entitlement component of your application.',
      operationId: 'createFeature',
      responses: {
        '200': {
          description: 'Feature created',
          content: { 'application/json': { schema: resolver(FeatureSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('json', FeatureCreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/features/:code',
    describeRoute({
      tags: ['features'],
      summary: 'Retrieve a feature',
      description:
        'This endpoint retrieves an existing feature that represents an entitlement component of your application. The feature is identified by its unique code.',
      operationId: 'findFeature',
      responses: {
        '200': {
          description: 'Feature',
          content: { 'application/json': { schema: resolver(FeatureSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['seats'] })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/features/:code',
    describeRoute({
      tags: ['features'],
      summary: 'Update a feature',
      description:
        'This endpoint updates an existing feature representing an entitlement component of your application. Only the fields present in the payload are updated. Privileges are matched by their code, an unknown code adds a new privilege and a known one updates its name and adds the select options of the payload to the existing ones. The value type of an existing privilege cannot be changed. Privileges left out of the payload are kept, use the delete privilege endpoint to remove one.',
      operationId: 'updateFeature',
      responses: {
        '200': {
          description: 'Feature updated',
          content: { 'application/json': { schema: resolver(FeatureSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['seats'] })) })),
    validator('json', FeatureUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/features/:code',
    describeRoute({
      tags: ['features'],
      summary: 'Delete a feature',
      description:
        'This endpoint deletes an existing feature representing an entitlement component of your application. Deleting a feature will remove it from all plans and subscriptions.',
      operationId: 'destroyFeature',
      responses: {
        '200': {
          description: 'Feature deleted',
          content: { 'application/json': { schema: resolver(FeatureSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['seats'] })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/features/:code/privileges/:privilege_code',
    describeRoute({
      tags: ['features'],
      summary: 'Delete a privilege',
      description:
        'This endpoint deletes a privilege from a feature. Deleting a privilege removes it from all plans and subscriptions.',
      operationId: 'deleteFeaturePrivilege',
      responses: {
        '200': {
          description: 'The feature without the deleted privilege.',
          content: { 'application/json': { schema: resolver(FeatureSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      v.object({
        code: v.pipe(v.string(), v.metadata({ examples: ['seats'] })),
        privilege_code: v.pipe(v.string(), v.metadata({ examples: ['max_admins'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
