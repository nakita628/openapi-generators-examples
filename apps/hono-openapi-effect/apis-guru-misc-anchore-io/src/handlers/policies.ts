import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PolicyBundleListSchema)),
            },
          },
          description: 'Policy listing',
        },
      },
      summary: 'List policies',
      tags: ['Policies'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          detail: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-anchore-account': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/policies',
    describeRoute({
      description: 'Adds a new policy bundle to the system',
      operationId: 'add_policy',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PolicyBundleRecordSchema)),
            },
          },
          description: 'Saved bundle',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiErrorResponseSchema)),
            },
          },
          description: 'Internal Error',
        },
      },
      summary: 'Add a new policy',
      tags: ['Policies'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-anchore-account': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PolicyBundleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/:policyId',
    describeRoute({
      description: 'Get the policy bundle content',
      operationId: 'get_policy',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PolicyBundleListSchema)),
            },
          },
          description: 'A list with a single fetched policy bundle record',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiErrorResponseSchema)),
            },
          },
          description: 'Internal Error',
        },
      },
      summary: 'Get specific policy',
      tags: ['Policies'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ policyId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          detail: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-anchore-account': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/policies/:policyId',
    describeRoute({
      description: 'Update/replace and existing policy',
      operationId: 'update_policy',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PolicyBundleListSchema)),
            },
          },
          description: 'A list with a single updated policy bundle record',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiErrorResponseSchema)),
            },
          },
          description: 'Internal Error',
        },
      },
      summary: 'Update policy',
      tags: ['Policies'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ policyId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          active: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-anchore-account': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PolicyBundleRecordSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiErrorResponseSchema)),
            },
          },
          description: 'Policy not found to delete',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiErrorResponseSchema)),
            },
          },
          description: 'Internal Error',
        },
      },
      summary: 'Delete policy',
      tags: ['Policies'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ policyId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-anchore-account': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
