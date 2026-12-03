import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  AgentConnectorRequestSchema,
  AgentPSSODeviceRegistrationRequestSchema,
  AgentPSSOUserRegistrationRequestSchema,
  AppleIndependentSecureEnclaveRequestSchema,
  DeviceAccessGroupRequestSchema,
  DeviceFactsRequestSchema,
  DeviceUserBindingRequestSchema,
  EndpointDeviceRequestSchema,
  EnrollRequestSchema,
  EnrollmentTokenRequestSchema,
  FleetConnectorRequestSchema,
  GoogleChromeConnectorRequestSchema,
  MDMConfigRequestSchema,
  MicrosoftIntuneConnectorRequestSchema,
  PatchedAgentConnectorRequestSchema,
  PatchedAppleIndependentSecureEnclaveRequestSchema,
  PatchedDeviceAccessGroupRequestSchema,
  PatchedDeviceUserBindingRequestSchema,
  PatchedEndpointDeviceRequestSchema,
  PatchedEnrollmentTokenRequestSchema,
  PatchedFleetConnectorRequestSchema,
  PatchedGoogleChromeConnectorRequestSchema,
  PatchedMicrosoftIntuneConnectorRequestSchema,
} from '../components'

export const endpointsHandler = new Hono()
  .get(
    '/endpoints/agents/connectors/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.optionalKey(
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
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/agents/connectors/',
    sValidator('json', Schema.toStandardSchemaV1(AgentConnectorRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/agents/connectors/:connector_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ connector_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/endpoints/agents/connectors/:connector_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ connector_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AgentConnectorRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/endpoints/agents/connectors/:connector_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ connector_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/endpoints/agents/connectors/:connector_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ connector_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchedAgentConnectorRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/agents/connectors/:connector_uuid/mdm_config/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ connector_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MDMConfigRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/agents/connectors/:connector_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ connector_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/endpoints/agents/connectors/agent_config/', (c) => { throw new Error('Not implemented') })
  .post(
    '/endpoints/agents/connectors/auth_fed/',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ device: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/agents/connectors/auth_ia/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ login_hint: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/agents/connectors/check_in/',
    sValidator('json', Schema.toStandardSchemaV1(DeviceFactsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/agents/connectors/enroll/',
    sValidator('json', Schema.toStandardSchemaV1(EnrollRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/agents/enrollment_tokens/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connector: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          search: Schema.optionalKey(Schema.String),
          token_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/agents/enrollment_tokens/',
    sValidator('json', Schema.toStandardSchemaV1(EnrollmentTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/agents/enrollment_tokens/:token_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ token_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/endpoints/agents/enrollment_tokens/:token_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ token_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EnrollmentTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/endpoints/agents/enrollment_tokens/:token_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ token_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/endpoints/agents/enrollment_tokens/:token_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ token_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchedEnrollmentTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/agents/enrollment_tokens/:token_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ token_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/agents/enrollment_tokens/:token_uuid/view_key/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ token_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/agents/psso/ise/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apple_enclave_key_id: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          search: Schema.optionalKey(Schema.String),
          user: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/agents/psso/ise/',
    sValidator('json', Schema.toStandardSchemaV1(AppleIndependentSecureEnclaveRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/agents/psso/ise/:uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/endpoints/agents/psso/ise/:uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AppleIndependentSecureEnclaveRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/endpoints/agents/psso/ise/:uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/endpoints/agents/psso/ise/:uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(PatchedAppleIndependentSecureEnclaveRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/agents/psso/ise/:uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/endpoints/agents/psso/register/device/', (c) => { throw new Error('Not implemented') })
  .post(
    '/endpoints/agents/psso/register/device/',
    sValidator('json', Schema.toStandardSchemaV1(AgentPSSODeviceRegistrationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/endpoints/agents/psso/register/device/', (c) => { throw new Error('Not implemented') })
  .post(
    '/endpoints/agents/psso/register/user/',
    sValidator('json', Schema.toStandardSchemaV1(AgentPSSOUserRegistrationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/connectors/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/connectors/:connector_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ connector_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/endpoints/connectors/:connector_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ connector_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/connectors/:connector_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ connector_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/endpoints/connectors/types/', (c) => { throw new Error('Not implemented') })
  .get(
    '/endpoints/device_access_groups/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          pbm_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/device_access_groups/',
    sValidator('json', Schema.toStandardSchemaV1(DeviceAccessGroupRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/device_access_groups/:pbm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pbm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/endpoints/device_access_groups/:pbm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pbm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DeviceAccessGroupRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/endpoints/device_access_groups/:pbm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pbm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/endpoints/device_access_groups/:pbm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pbm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchedDeviceAccessGroupRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/device_access_groups/:pbm_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pbm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/device_bindings/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.optionalKey(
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
          order: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          policy: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          policy__isnull: Schema.optionalKey(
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
          search: Schema.optionalKey(Schema.String),
          target: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          target_in: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
            ),
          ),
          timeout: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/device_bindings/',
    sValidator('json', Schema.toStandardSchemaV1(DeviceUserBindingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/device_bindings/:policy_binding_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ policy_binding_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/endpoints/device_bindings/:policy_binding_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ policy_binding_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DeviceUserBindingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/endpoints/device_bindings/:policy_binding_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ policy_binding_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/endpoints/device_bindings/:policy_binding_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ policy_binding_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchedDeviceUserBindingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/device_bindings/:policy_binding_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ policy_binding_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/devices/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          identifier: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/devices/',
    sValidator('json', Schema.toStandardSchemaV1(EndpointDeviceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/devices/:device_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ device_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/endpoints/devices/:device_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ device_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EndpointDeviceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/endpoints/devices/:device_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ device_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/endpoints/devices/:device_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ device_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchedEndpointDeviceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/devices/:device_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ device_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/endpoints/devices/summary/', (c) => { throw new Error('Not implemented') })
  .get(
    '/endpoints/fleet/connectors/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/fleet/connectors/',
    sValidator('json', Schema.toStandardSchemaV1(FleetConnectorRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/fleet/connectors/:connector_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ connector_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/endpoints/fleet/connectors/:connector_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ connector_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(FleetConnectorRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/endpoints/fleet/connectors/:connector_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ connector_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/endpoints/fleet/connectors/:connector_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ connector_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchedFleetConnectorRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/fleet/connectors/:connector_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ connector_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/google_chrome/connectors/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/google_chrome/connectors/',
    sValidator('json', Schema.toStandardSchemaV1(GoogleChromeConnectorRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/google_chrome/connectors/:connector_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ connector_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/endpoints/google_chrome/connectors/:connector_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ connector_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GoogleChromeConnectorRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/endpoints/google_chrome/connectors/:connector_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ connector_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/endpoints/google_chrome/connectors/:connector_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ connector_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchedGoogleChromeConnectorRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/google_chrome/connectors/:connector_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ connector_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/microsoft_intune/connectors/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/microsoft_intune/connectors/',
    sValidator('json', Schema.toStandardSchemaV1(MicrosoftIntuneConnectorRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/microsoft_intune/connectors/:connector_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ connector_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/endpoints/microsoft_intune/connectors/:connector_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ connector_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MicrosoftIntuneConnectorRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/endpoints/microsoft_intune/connectors/:connector_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ connector_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/endpoints/microsoft_intune/connectors/:connector_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ connector_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchedMicrosoftIntuneConnectorRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/microsoft_intune/connectors/:connector_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ connector_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
