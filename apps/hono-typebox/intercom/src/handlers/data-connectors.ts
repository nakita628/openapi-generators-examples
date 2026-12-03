import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  CreateDataConnectorRequestSchema,
  UpdateDataConnectorRequestSchema,
  UpdateDataConnectorVersionRequestSchema,
  IntercomVersionSchema,
} from '../components'

export const dataConnectorsHandler = new Hono()
  .get(
    '/data_connectors',
    tbValidator(
      'query',
      Type.Object({
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        starting_after: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data_connectors',
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    tbValidator('json', CreateDataConnectorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data_connectors/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        state_version: Type.Optional(
          Type.Union([Type.Literal('draft'), Type.Literal('live')], { default: 'live' }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/data_connectors/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/data_connectors/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    tbValidator('json', UpdateDataConnectorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data_connectors/:data_connector_id/execution_results',
    tbValidator('param', Type.Object({ data_connector_id: Type.String({ examples: ['12345'] }) })),
    tbValidator(
      'query',
      Type.Object({
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 30,
              () => 'must be <= 30',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        starting_after: Type.Optional(Type.String()),
        success: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
        error_type: Type.Optional(
          Type.Union([
            Type.Literal('request_configuration_error'),
            Type.Literal('faraday_error'),
            Type.Literal('3rd_party_error'),
            Type.Literal('response_mapping_error'),
            Type.Literal('token_refresh_error'),
            Type.Literal('fin_action_response_formatting_error'),
            Type.Literal('fin_action_identity_verification_error'),
            Type.Literal('email_verification_error'),
            Type.Literal('non_fin_standalone_action_identity_verification_error'),
            Type.Literal('request_validation_error'),
            Type.Literal('client_side_action_error'),
            Type.Literal('code_block_transformation_error'),
            Type.Literal('otp_preview_not_supported_error'),
          ]),
        ),
        start_ts: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end_ts: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include_bodies: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data_connectors/:data_connector_id/execution_results/:id',
    tbValidator(
      'param',
      Type.Object({
        data_connector_id: Type.String({ examples: ['12345'] }),
        id: Type.String({ examples: ['99001'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data_connectors/:id/versions',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['12345'] }) })),
    tbValidator(
      'query',
      Type.Object({
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        starting_after: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data_connectors/:id/versions/:version_id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['12345'] }),
        version_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/data_connectors/:id/versions/:version_id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['12345'] }),
        version_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    tbValidator('json', UpdateDataConnectorVersionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
