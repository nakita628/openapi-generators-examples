import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceIdSchema,
  ShippingZoneSchema,
  ForbiddenResponse,
  NotFoundResponse,
  UnauthorizedResponse,
  ValidationErrorResponse,
} from '../components'

export const shippingZonesHandler = new Hono()
  .get(
    '/shipping-zones',
    describeRoute({
      description: 'Retrieve a list of shipping zones.\n',
      operationId: 'GetShippingZoneCollection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(ShippingZoneSchema)) } },
          description: 'A list of shipping zones was retrieved successfully.',
          headers: {
            'Pagination-Limit': { $ref: '#/components/headers/Pagination-Limit' },
            'Pagination-Offset': { $ref: '#/components/headers/Pagination-Offset' },
            'Pagination-Total': { $ref: '#/components/headers/Pagination-Total' },
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
      },
      summary: 'Retrieve a list of shipping zones',
      tags: ['Shipping Zones'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          filter: v.string(),
          sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          q: v.string(),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shipping-zones',
    describeRoute({
      description: 'Create a Shipping Zone.\n',
      operationId: 'PostShippingZone',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ShippingZoneSchema) } },
          description: 'Shipping Zone was created.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': ValidationErrorResponse,
      },
      summary: 'Create a Shipping Zone',
      tags: ['Shipping Zones'],
    }),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    validator('json', ShippingZoneSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipping-zones/:id',
    describeRoute({
      description: 'Retrieve a shipping zone with specified identifier string.\n',
      operationId: 'GetShippingZone',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ShippingZoneSchema) } },
          description: 'Shipping zone was retrieved successfully.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a shipping zone',
      tags: ['Shipping Zones'],
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/shipping-zones/:id',
    describeRoute({
      description: 'Create a shipping zone with predefined identifier string.\n',
      operationId: 'PutShippingZone',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ShippingZoneSchema) } },
          description: 'Shipping zone was updated.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '201': {
          content: { 'application/json': { schema: resolver(ShippingZoneSchema) } },
          description: 'Shipping zone was created.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': ValidationErrorResponse,
      },
      summary: 'Create a shipping zone with predefined ID',
      tags: ['Shipping Zones'],
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    validator('json', ShippingZoneSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shipping-zones/:id',
    describeRoute({
      description: 'Delete a shipping zone with predefined identifier string.\n',
      operationId: 'DeleteShippingZone',
      responses: {
        '204': {
          description: 'Shipping zone was deleted.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
      summary: 'Delete a shipping zone',
      tags: ['Shipping Zones'],
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
