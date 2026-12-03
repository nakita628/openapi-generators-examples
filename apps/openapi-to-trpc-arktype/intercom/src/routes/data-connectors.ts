import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateDataConnectorRequestSchema,
  DataConnectorDetailSchema,
  DataConnectorExecutionResultListSchema,
  DataConnectorExecutionResultSchema,
  DataConnectorListSchema,
  DataConnectorVersionListSchema,
  DataConnectorVersionSchema,
  DeletedDataConnectorObjectSchema,
} from '../components'

const t = initTRPC.create()

export const dataConnectorsRouter = t.router({
  getDataConnectors: t.procedure
    .input(
      type({
        'per_page?': 'number.integer >= 1 & number.integer <= 50',
        'starting_after?': 'string',
      }),
    )
    .output(DataConnectorListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataConnectors: t.procedure
    .input(CreateDataConnectorRequestSchema)
    .output(DataConnectorDetailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataConnectorsId: t.procedure
    .input(type({ id: 'string', 'state_version?': "'draft' | 'live'" }))
    .output(DataConnectorDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataConnectorsId: t.procedure
    .input(type({ id: 'string' }))
    .output(DeletedDataConnectorObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDataConnectorsId: t.procedure
    .input(
      type({
        id: 'string',
        'name?': type('string').describe('The name of the data connector.'),
        'description?': type('string').describe('A description of what this data connector does.'),
        'internal_description?': type('string').describe(
          "The internal description of the data connector. If omitted, it keeps its current value, unless the connector has no internal description yet, in which case it is set to the connector's `description`.",
        ),
        'state?': type("'draft' | 'live'").describe('The desired state of the connector.'),
        'http_method?': type("'get' | 'post' | 'put' | 'delete' | 'patch'").describe(
          'The HTTP method used by the data connector.',
        ),
        'url?': type('string').describe(
          'The URL of the external API endpoint. Supports template variables like `{{order_id}}`.',
        ),
        'body?': type('string').describe('The request body template. Supports template variables.'),
        'direct_fin_usage?': type('boolean').describe(
          'Whether this connector is used directly by Fin.',
        ),
        'audiences?': type("'leads' | 'users' | 'visitors'")
          .array()
          .describe('The audience types this connector targets.'),
        'headers?': type(
          type({
            name: type('string').describe('The header name.'),
            value: type('string').describe('The header value. Supports template variables.'),
          }),
        )
          .array()
          .describe(
            "HTTP headers to include in the request. Don't put credentials such as API keys here: header values are recorded unmasked in the connector's execution logs, except `Authorization`, which is always masked. Attach an authentication token with `token_ids` instead; its value is masked in execution logs.\n",
          ),
        'data_inputs?': type(
          type({
            name: type('string').describe('The name of the input parameter.'),
            type: type("'string' | 'integer' | 'decimal' | 'boolean'").describe(
              'The data type of the input.',
            ),
            description: type('string').describe(
              'A description of the input parameter. Required for each input.',
            ),
            required: type('boolean').describe('Whether this input is required.'),
            'default_value?': type('string').describe('The default value for this input, if any.'),
          }),
        )
          .array()
          .describe(
            'The input parameters accepted by this data connector. Replaces all existing inputs.',
          ),
        'customer_authentication?': type('boolean').describe(
          'Whether OTP authentication is enabled for this connector.',
        ),
        'bypass_authentication?': type('boolean').describe(
          'Whether authentication is bypassed for this connector.',
        ),
        'enforce_auth?': type('boolean').describe(
          'Whether authentication is enforced. On workspaces where this is supported, it takes precedence over `customer_authentication` and `bypass_authentication` when sent together, and setting it to false disables OTP.',
        ),
        'validate_missing_attributes?': type('boolean').describe(
          'Whether to validate missing attributes before execution.',
        ),
        'mock_response?': type({}).describe(
          'A sample JSON response from the external API. Auto-generates `response_fields` and sets `configuration_response_type` to `mock_response_type`.',
        ),
        'token_ids?': type('string[]').describe(
          'IDs of authentication tokens to attach to this data connector. An empty array removes all tokens.',
        ),
      }),
    )
    .output(DataConnectorDetailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataConnectorsDataConnectorIdExecutionResults: t.procedure
    .input(
      type({
        data_connector_id: 'string',
        'per_page?': 'number.integer >= 1 & number.integer <= 30',
        'starting_after?': 'string',
        'success?': "'true' | 'false'",
        'error_type?':
          "'request_configuration_error' | 'faraday_error' | '3rd_party_error' | 'response_mapping_error' | 'token_refresh_error' | 'fin_action_response_formatting_error' | 'fin_action_identity_verification_error' | 'email_verification_error' | 'non_fin_standalone_action_identity_verification_error' | 'request_validation_error' | 'client_side_action_error' | 'code_block_transformation_error' | 'otp_preview_not_supported_error'",
        'start_ts?': 'number.integer',
        'end_ts?': 'number.integer',
        'include_bodies?': "'true' | 'false'",
      }),
    )
    .output(DataConnectorExecutionResultListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataConnectorsDataConnectorIdExecutionResultsId: t.procedure
    .input(type({ data_connector_id: 'string', id: 'string' }))
    .output(DataConnectorExecutionResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataConnectorsIdVersions: t.procedure
    .input(
      type({
        id: 'string',
        'per_page?': 'number.integer >= 1 & number.integer <= 50',
        'starting_after?': 'string',
      }),
    )
    .output(DataConnectorVersionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataConnectorsIdVersionsVersionId: t.procedure
    .input(type({ id: 'string', version_id: 'number.integer' }))
    .output(DataConnectorVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDataConnectorsIdVersionsVersionId: t.procedure
    .input(
      type({
        id: 'string',
        version_id: 'number.integer',
        note: type('string | null').describe(
          'The new note for the version. Sending `null`, an empty string, or a whitespace-only string clears the note.',
        ),
      }),
    )
    .output(DataConnectorVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
