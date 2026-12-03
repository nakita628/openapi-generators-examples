import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ApiErrorResponseSchema,
  PolicyBundleSchema,
  PolicyBundleListSchema,
  PolicyBundleRecordSchema,
} from '../components'

export const policiesHandler = new Hono()
  .get(
    '/policies',
    describeRoute({
      description: 'List all saved policy bundles',
      operationId: 'list_policies',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PolicyBundleListSchema) } },
          description: 'Policy listing',
        },
      },
      summary: 'List policies',
      tags: ['Policies'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          detail: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/policies',
    describeRoute({
      description: 'Adds a new policy bundle to the system',
      operationId: 'add_policy',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PolicyBundleRecordSchema) } },
          description: 'Saved bundle',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Internal Error',
        },
      },
      summary: 'Add a new policy',
      tags: ['Policies'],
    }),
    validator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
    validator('json', PolicyBundleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/:policyId',
    describeRoute({
      description: 'Get the policy bundle content',
      operationId: 'get_policy',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PolicyBundleListSchema) } },
          description: 'A list with a single fetched policy bundle record',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Internal Error',
        },
      },
      summary: 'Get specific policy',
      tags: ['Policies'],
    }),
    validator('param', v.object({ policyId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          detail: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/policies/:policyId',
    describeRoute({
      description: 'Update/replace and existing policy',
      operationId: 'update_policy',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PolicyBundleListSchema) } },
          description: 'A list with a single updated policy bundle record',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Internal Error',
        },
      },
      summary: 'Update policy',
      tags: ['Policies'],
    }),
    validator('param', v.object({ policyId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          active: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
    validator('json', PolicyBundleRecordSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/policies/:policyId',
    describeRoute({
      description: 'Delete the specified policy',
      operationId: 'delete_policy',
      responses: {
        '200': { description: 'Delete success' },
        '404': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Policy not found to delete',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Internal Error',
        },
      },
      summary: 'Delete policy',
      tags: ['Policies'],
    }),
    validator('param', v.object({ policyId: v.string() })),
    validator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
