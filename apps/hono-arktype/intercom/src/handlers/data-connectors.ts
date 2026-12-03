import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CreateDataConnectorRequestSchema,
  UpdateDataConnectorRequestSchema,
  UpdateDataConnectorVersionRequestSchema,
  IntercomVersionSchema,
} from '../components'

export const dataConnectorsHandler = new Hono()
  .get(
    '/data_connectors',
    sValidator(
      'query',
      type({
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
        'starting_after?': 'string',
      }),
    ),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data_connectors',
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    sValidator('json', CreateDataConnectorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data_connectors/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'state_version?': "'draft' | 'live'" })),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/data_connectors/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/data_connectors/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    sValidator('json', UpdateDataConnectorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data_connectors/:data_connector_id/execution_results',
    sValidator('param', type({ data_connector_id: 'string' })),
    sValidator(
      'query',
      type({
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 30'),
        'starting_after?': 'string',
        'success?': "'true' | 'false'",
        'error_type?':
          "'request_configuration_error' | 'faraday_error' | '3rd_party_error' | 'response_mapping_error' | 'token_refresh_error' | 'fin_action_response_formatting_error' | 'fin_action_identity_verification_error' | 'email_verification_error' | 'non_fin_standalone_action_identity_verification_error' | 'request_validation_error' | 'client_side_action_error' | 'code_block_transformation_error' | 'otp_preview_not_supported_error'",
        'start_ts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'end_ts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'include_bodies?': "'true' | 'false'",
      }),
    ),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data_connectors/:data_connector_id/execution_results/:id',
    sValidator('param', type({ data_connector_id: 'string', id: 'string' })),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data_connectors/:id/versions',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
        'starting_after?': 'string',
      }),
    ),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data_connectors/:id/versions/:version_id',
    sValidator(
      'param',
      type({
        id: 'string',
        version_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/data_connectors/:id/versions/:version_id',
    sValidator(
      'param',
      type({
        id: 'string',
        version_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    sValidator('json', UpdateDataConnectorVersionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
