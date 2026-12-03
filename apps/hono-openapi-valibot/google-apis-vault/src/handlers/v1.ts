import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AddHeldAccountsRequestSchema,
  AddHeldAccountsResponseSchema,
  AddMatterPermissionsRequestSchema,
  CancelOperationRequestSchema,
  CloseMatterRequestSchema,
  CloseMatterResponseSchema,
  CountArtifactsRequestSchema,
  EmptySchema,
  ExportSchema,
  HeldAccountSchema,
  HoldSchema,
  ListExportsResponseSchema,
  ListHeldAccountsResponseSchema,
  ListHoldsResponseSchema,
  ListMattersResponseSchema,
  ListOperationsResponseSchema,
  ListSavedQueriesResponseSchema,
  MatterSchema,
  MatterPermissionSchema,
  OperationSchema,
  RemoveHeldAccountsRequestSchema,
  RemoveHeldAccountsResponseSchema,
  RemoveMatterPermissionsRequestSchema,
  ReopenMatterRequestSchema,
  ReopenMatterResponseSchema,
  SavedQuerySchema,
  UndeleteMatterRequestSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/matters',
    describeRoute({
      description: 'Lists matters the requestor has access to.',
      operationId: 'vault.matters.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListMattersResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery.readonly'],
        },
      ],
      tags: ['matters'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
          state: v.picklist(['STATE_UNSPECIFIED', 'OPEN', 'CLOSED', 'DELETED']),
          view: v.picklist(['VIEW_UNSPECIFIED', 'BASIC', 'FULL']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/matters',
    describeRoute({
      description:
        'Creates a matter with the given name and description. The initial state is open, and the owner is the method caller. Returns the created matter with default view.',
      operationId: 'vault.matters.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MatterSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery'],
        },
      ],
      tags: ['matters'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', MatterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/matters/:matterId',
    describeRoute({
      description: 'Gets the specified matter.',
      operationId: 'vault.matters.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MatterSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery.readonly'],
        },
      ],
      tags: ['matters'],
    }),
    validator('param', v.object({ matterId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          view: v.picklist(['VIEW_UNSPECIFIED', 'BASIC', 'FULL']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/matters/:matterId',
    describeRoute({
      description:
        'Updates the specified matter. This updates only the name and description of the matter, identified by matter ID. Changes to any other fields are ignored. Returns the default view of the matter.',
      operationId: 'vault.matters.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MatterSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery'],
        },
      ],
      tags: ['matters'],
    }),
    validator('param', v.object({ matterId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', MatterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/matters/:matterId',
    describeRoute({
      description: 'Deletes the specified matter. Returns the matter with updated state.',
      operationId: 'vault.matters.delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MatterSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery'],
        },
      ],
      tags: ['matters'],
    }),
    validator('param', v.object({ matterId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/matters/:matterId/exports',
    describeRoute({
      description: 'Lists details about the exports in the specified matter.',
      operationId: 'vault.matters.exports.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListExportsResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery.readonly'],
        },
      ],
      tags: ['matters'],
    }),
    validator('param', v.object({ matterId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/matters/:matterId/exports',
    describeRoute({
      description: 'Creates an export.',
      operationId: 'vault.matters.exports.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ExportSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery'],
        },
      ],
      tags: ['matters'],
    }),
    validator('param', v.object({ matterId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', ExportSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/matters/:matterId/exports/:exportId',
    describeRoute({
      description: 'Gets an export.',
      operationId: 'vault.matters.exports.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ExportSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery.readonly'],
        },
      ],
      tags: ['matters'],
    }),
    validator('param', v.object({ matterId: v.string(), exportId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/matters/:matterId/exports/:exportId',
    describeRoute({
      description: 'Deletes an export.',
      operationId: 'vault.matters.exports.delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery'],
        },
      ],
      tags: ['matters'],
    }),
    validator('param', v.object({ matterId: v.string(), exportId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/matters/:matterId/holds',
    describeRoute({
      description: 'Lists the holds in a matter.',
      operationId: 'vault.matters.holds.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListHoldsResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery.readonly'],
        },
      ],
      tags: ['matters'],
    }),
    validator('param', v.object({ matterId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
          view: v.picklist(['HOLD_VIEW_UNSPECIFIED', 'BASIC_HOLD', 'FULL_HOLD']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/matters/:matterId/holds',
    describeRoute({
      description: 'Creates a hold in the specified matter.',
      operationId: 'vault.matters.holds.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HoldSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery'],
        },
      ],
      tags: ['matters'],
    }),
    validator('param', v.object({ matterId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', HoldSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/matters/:matterId/holds/:holdId',
    describeRoute({
      description: 'Gets the specified hold.',
      operationId: 'vault.matters.holds.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HoldSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery.readonly'],
        },
      ],
      tags: ['matters'],
    }),
    validator('param', v.object({ matterId: v.string(), holdId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          view: v.picklist(['HOLD_VIEW_UNSPECIFIED', 'BASIC_HOLD', 'FULL_HOLD']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/matters/:matterId/holds/:holdId',
    describeRoute({
      description:
        'Updates the scope (organizational unit or accounts) and query parameters of a hold. You cannot add accounts to a hold that covers an organizational unit, nor can you add organizational units to a hold that covers individual accounts. If you try, the unsupported values are ignored.',
      operationId: 'vault.matters.holds.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HoldSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery'],
        },
      ],
      tags: ['matters'],
    }),
    validator('param', v.object({ matterId: v.string(), holdId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', HoldSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/matters/:matterId/holds/:holdId',
    describeRoute({
      description:
        'Removes the specified hold and releases the accounts or organizational unit covered by the hold. If the data is not preserved by another hold or retention rule, it might be purged.',
      operationId: 'vault.matters.holds.delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery'],
        },
      ],
      tags: ['matters'],
    }),
    validator('param', v.object({ matterId: v.string(), holdId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/matters/:matterId/holds/:holdId/accounts',
    describeRoute({
      description:
        'Lists the accounts covered by a hold. This can list only individually-specified accounts covered by the hold. If the hold covers an organizational unit, use the [Admin SDK](https://developers.google.com/admin-sdk/). to list the members of the organizational unit on hold.',
      operationId: 'vault.matters.holds.accounts.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListHeldAccountsResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery.readonly'],
        },
      ],
      tags: ['matters'],
    }),
    validator('param', v.object({ matterId: v.string(), holdId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/matters/:matterId/holds/:holdId/accounts',
    describeRoute({
      description:
        'Adds an account to a hold. Accounts can be added only to a hold that does not have an organizational unit set. If you try to add an account to an organizational unit-based hold, an error is returned.',
      operationId: 'vault.matters.holds.accounts.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HeldAccountSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery'],
        },
      ],
      tags: ['matters'],
    }),
    validator('param', v.object({ matterId: v.string(), holdId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', HeldAccountSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/matters/:matterId/holds/:holdId/accounts/:accountId',
    describeRoute({
      description: 'Removes an account from a hold.',
      operationId: 'vault.matters.holds.accounts.delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery'],
        },
      ],
      tags: ['matters'],
    }),
    validator(
      'param',
      v.object({ matterId: v.string(), holdId: v.string(), accountId: v.string() }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/matters/:matterId/holds/:holdId:addHeldAccounts',
    describeRoute({
      description:
        'Adds accounts to a hold. Returns a list of accounts that have been successfully added. Accounts can be added only to an existing account-based hold.',
      operationId: 'vault.matters.holds.addHeldAccounts',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AddHeldAccountsResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery'],
        },
      ],
      tags: ['matters'],
    }),
    validator('param', v.object({ matterId: v.string(), holdId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', AddHeldAccountsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/matters/:matterId/holds/:holdId:removeHeldAccounts',
    describeRoute({
      description:
        'Removes the specified accounts from a hold. Returns a list of statuses in the same order as the request.',
      operationId: 'vault.matters.holds.removeHeldAccounts',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RemoveHeldAccountsResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery'],
        },
      ],
      tags: ['matters'],
    }),
    validator('param', v.object({ matterId: v.string(), holdId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', RemoveHeldAccountsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/matters/:matterId/savedQueries',
    describeRoute({
      description: 'Lists the saved queries in a matter.',
      operationId: 'vault.matters.savedQueries.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListSavedQueriesResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery.readonly'],
        },
      ],
      tags: ['matters'],
    }),
    validator('param', v.object({ matterId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/matters/:matterId/savedQueries',
    describeRoute({
      description: 'Creates a saved query.',
      operationId: 'vault.matters.savedQueries.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SavedQuerySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery'],
        },
      ],
      tags: ['matters'],
    }),
    validator('param', v.object({ matterId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', SavedQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/matters/:matterId/savedQueries/:savedQueryId',
    describeRoute({
      description: 'Retrieves the specified saved query.',
      operationId: 'vault.matters.savedQueries.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SavedQuerySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery.readonly'],
        },
      ],
      tags: ['matters'],
    }),
    validator('param', v.object({ matterId: v.string(), savedQueryId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/matters/:matterId/savedQueries/:savedQueryId',
    describeRoute({
      description: 'Deletes the specified saved query.',
      operationId: 'vault.matters.savedQueries.delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery'],
        },
      ],
      tags: ['matters'],
    }),
    validator('param', v.object({ matterId: v.string(), savedQueryId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/matters/:matterId:addPermissions',
    describeRoute({
      description: 'Adds an account as a matter collaborator.',
      operationId: 'vault.matters.addPermissions',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MatterPermissionSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery'],
        },
      ],
      tags: ['matters'],
    }),
    validator('param', v.object({ matterId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', AddMatterPermissionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/matters/:matterId:close',
    describeRoute({
      description: 'Closes the specified matter. Returns the matter with updated state.',
      operationId: 'vault.matters.close',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CloseMatterResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery'],
        },
      ],
      tags: ['matters'],
    }),
    validator('param', v.object({ matterId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', CloseMatterRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/matters/:matterId:count',
    describeRoute({
      description: 'Counts the accounts processed by the specified query.',
      operationId: 'vault.matters.count',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OperationSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery'],
        },
      ],
      tags: ['matters'],
    }),
    validator('param', v.object({ matterId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', CountArtifactsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/matters/:matterId:removePermissions',
    describeRoute({
      description: 'Removes an account as a matter collaborator.',
      operationId: 'vault.matters.removePermissions',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery'],
        },
      ],
      tags: ['matters'],
    }),
    validator('param', v.object({ matterId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', RemoveMatterPermissionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/matters/:matterId:reopen',
    describeRoute({
      description: 'Reopens the specified matter. Returns the matter with updated state.',
      operationId: 'vault.matters.reopen',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ReopenMatterResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery'],
        },
      ],
      tags: ['matters'],
    }),
    validator('param', v.object({ matterId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', ReopenMatterRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/matters/:matterId:undelete',
    describeRoute({
      description: 'Undeletes the specified matter. Returns the matter with updated state.',
      operationId: 'vault.matters.undelete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MatterSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ediscovery'],
          Oauth2c: ['https://www.googleapis.com/auth/ediscovery'],
        },
      ],
      tags: ['matters'],
    }),
    validator('param', v.object({ matterId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', UndeleteMatterRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:name',
    describeRoute({
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'vault.operations.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListOperationsResponseSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['operations'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          filter: v.string(),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/:name',
    describeRoute({
      description:
        "Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.",
      operationId: 'vault.operations.delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: 'Successful response',
        },
      },
      tags: ['operations'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:name:cancel',
    describeRoute({
      description:
        "Starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`. Clients can use Operations.GetOperation or other methods to check whether the cancellation succeeded or whether the operation completed despite cancellation. On successful cancellation, the operation is not deleted; instead, it becomes an operation with an Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.",
      operationId: 'vault.operations.cancel',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: 'Successful response',
        },
      },
      tags: ['operations'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', CancelOperationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
