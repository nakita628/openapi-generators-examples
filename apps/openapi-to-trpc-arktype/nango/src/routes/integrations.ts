import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  IntegrationCredentialsInputSchema,
  IntegrationFullSchema,
  IntegrationNangoManagedCredentialsInputSchema,
  IntegrationSchema,
  ListedNangoFunctionSchema,
} from '../components'

const t = initTRPC.create()

export const integrationsRouter = t.router({
  getIntegrations: t.procedure.output(type({ data: type(IntegrationSchema).array() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postIntegrations: t.procedure
    .input(
      type({
        unique_key: type('string').describe(
          'A unique integration ID, which you will use in the other API calls to reference this integration.',
        ),
        provider: type('string').describe('The provider unique name.'),
        'display_name?': type('string').describe('The integration display name.'),
        'forward_webhooks?': type('boolean').describe(
          'Whether to forward webhooks received for this integration. Defaults to true.',
        ),
        'credentials?': type(IntegrationCredentialsInputSchema)
          .or(IntegrationNangoManagedCredentialsInputSchema)
          .describe(
            'Developer app credentials for the integration. Omit them to create the integration without credentials and provide them later, either with an update request or per connection at connection time. Set `type` to `NANGO_MANAGED` to use a Nango-managed developer app instead.\n',
          ),
        'integration_config?': type({ '[string]': 'string' }).describe(
          'Provider-specific configuration for providers that declare an `integration_config` schema (e.g. `private-api-generic`, `aws-sigv4`). Keys and required fields depend on the provider; values are validated against the provider schema.\n',
        ),
        'custom?': type({ '[string]': 'string' }).describe(
          'Free-form key-value settings stored on the integration, for providers without an `integration_config` schema. Rejected for providers that declare one; use `integration_config` instead.\n',
        ),
      }),
    )
    .output(type({ data: IntegrationSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIntegrationsQuickstart: t.procedure
    .input(
      type({
        unique_key: type('string').describe(
          'A unique integration ID, which you will use in the other API calls to reference this integration.',
        ),
        provider: type('string').describe('The provider unique name.'),
        'display_name?': type('string').describe('The integration display name.'),
        'forward_webhooks?': type('boolean').describe(
          'Whether to forward webhooks for this integration.',
        ),
      }),
    )
    .output(type({ data: IntegrationSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsUniqueKey: t.procedure
    .input(type({ uniqueKey: 'string', 'include?': type("'webhook' | 'credentials'").array() }))
    .output(type({ data: IntegrationFullSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIntegrationsUniqueKey: t.procedure
    .input(type({ uniqueKey: 'string' }))
    .output(type({ success: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIntegrationsUniqueKey: t.procedure
    .input(
      type({
        uniqueKey: 'string',
        'unique_key?': type('string').describe(
          'A unique integration ID, which you will use in the other API calls to reference this integration.',
        ),
        'display_name?': type('string').describe('The integration display name.'),
        'forward_webhooks?': type('boolean').describe(
          'Whether to forward webhooks received for this integration.',
        ),
        'credentials?': IntegrationCredentialsInputSchema.describe(
          'Developer app credentials for the integration. Only the fields you pass are updated; the ones you leave out keep their current value.\n',
        ),
        'integration_config?': type({ '[string]': 'string' }).describe(
          'Provider-specific configuration for providers that declare an `integration_config` schema (e.g. `private-api-generic`, `aws-sigv4`). Only the fields you pass are updated.\n',
        ),
        'custom?': type({ '[string]': 'string' }).describe(
          'Free-form key-value settings stored on the integration, for providers without an `integration_config` schema. Merged with existing values. Rejected for providers that declare one; use `integration_config` instead.\n',
        ),
      }),
    )
    .output(type({ data: IntegrationSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsUniqueKeyFunctions: t.procedure
    .input(
      type({
        uniqueKey: 'string',
        'type?': "'sync' | 'on-event' | 'tool'",
        'search?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'page?': 'number.integer >= 0',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(
      type({
        data: type(ListedNangoFunctionSchema).array(),
        pagination: type({
          total: 'number.integer',
          page: 'number.integer',
          limit: 'number.integer',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsUniqueKeyFunctionsName: t.procedure
    .input(type({ uniqueKey: 'string', name: 'string', 'type?': "'sync' | 'on-event' | 'tool'" }))
    .output(type({ data: ListedNangoFunctionSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIntegrationsUniqueKeyFunctionsName: t.procedure
    .input(
      type({
        uniqueKey: 'string',
        name: 'string',
        type: "'action' | 'sync' | 'tool' | 'function'",
      }),
    )
    .output(type({ data: type({ success: 'boolean' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsUniqueKeyFunctionsNameCode: t.procedure
    .input(type({ uniqueKey: 'string', name: 'string', 'type?': "'sync' | 'on-event' | 'tool'" }))
    .output(
      type({
        type: type("'sync' | 'action' | 'on-event' | 'tool'").describe(
          'The function type. `action` is deprecated.',
        ),
        code: type('string').describe('The TypeScript source code of the function.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
