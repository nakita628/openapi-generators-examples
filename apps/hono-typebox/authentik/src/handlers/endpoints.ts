import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        enabled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        name: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
        page: Type.Optional(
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
        page_size: Type.Optional(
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
        search: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/agents/connectors/',
    tbValidator('json', AgentConnectorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/agents/connectors/:connector_uuid/',
    tbValidator('param', Type.Object({ connector_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/endpoints/agents/connectors/:connector_uuid/',
    tbValidator('param', Type.Object({ connector_uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', AgentConnectorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/endpoints/agents/connectors/:connector_uuid/',
    tbValidator('param', Type.Object({ connector_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/endpoints/agents/connectors/:connector_uuid/',
    tbValidator('param', Type.Object({ connector_uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', PatchedAgentConnectorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/agents/connectors/:connector_uuid/mdm_config/',
    tbValidator('param', Type.Object({ connector_uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', MDMConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/agents/connectors/:connector_uuid/used_by/',
    tbValidator('param', Type.Object({ connector_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/endpoints/agents/connectors/agent_config/', (c) => { throw new Error('Not implemented') })
  .post(
    '/endpoints/agents/connectors/auth_fed/',
    tbValidator('query', Type.Object({ device: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/agents/connectors/auth_ia/',
    tbValidator('query', Type.Object({ login_hint: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/agents/connectors/check_in/',
    tbValidator('json', DeviceFactsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/endpoints/agents/connectors/enroll/', tbValidator('json', EnrollRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/endpoints/agents/enrollment_tokens/',
    tbValidator(
      'query',
      Type.Object({
        connector: Type.Optional(Type.String({ format: 'uuid' })),
        ordering: Type.Optional(Type.String()),
        page: Type.Optional(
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
        page_size: Type.Optional(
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
        search: Type.Optional(Type.String()),
        token_uuid: Type.Optional(Type.String({ format: 'uuid' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/agents/enrollment_tokens/',
    tbValidator('json', EnrollmentTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/agents/enrollment_tokens/:token_uuid/',
    tbValidator('param', Type.Object({ token_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/endpoints/agents/enrollment_tokens/:token_uuid/',
    tbValidator('param', Type.Object({ token_uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', EnrollmentTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/endpoints/agents/enrollment_tokens/:token_uuid/',
    tbValidator('param', Type.Object({ token_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/endpoints/agents/enrollment_tokens/:token_uuid/',
    tbValidator('param', Type.Object({ token_uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', PatchedEnrollmentTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/agents/enrollment_tokens/:token_uuid/used_by/',
    tbValidator('param', Type.Object({ token_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/agents/enrollment_tokens/:token_uuid/view_key/',
    tbValidator('param', Type.Object({ token_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/agents/psso/ise/',
    tbValidator(
      'query',
      Type.Object({
        apple_enclave_key_id: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
        page: Type.Optional(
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
        page_size: Type.Optional(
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
        search: Type.Optional(Type.String()),
        user: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/agents/psso/ise/',
    tbValidator('json', AppleIndependentSecureEnclaveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/agents/psso/ise/:uuid/',
    tbValidator('param', Type.Object({ uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/endpoints/agents/psso/ise/:uuid/',
    tbValidator('param', Type.Object({ uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', AppleIndependentSecureEnclaveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/endpoints/agents/psso/ise/:uuid/',
    tbValidator('param', Type.Object({ uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/endpoints/agents/psso/ise/:uuid/',
    tbValidator('param', Type.Object({ uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', PatchedAppleIndependentSecureEnclaveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/agents/psso/ise/:uuid/used_by/',
    tbValidator('param', Type.Object({ uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/endpoints/agents/psso/register/device/', (c) => { throw new Error('Not implemented') })
  .post(
    '/endpoints/agents/psso/register/device/',
    tbValidator('json', AgentPSSODeviceRegistrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/endpoints/agents/psso/register/device/', (c) => { throw new Error('Not implemented') })
  .post(
    '/endpoints/agents/psso/register/user/',
    tbValidator('json', AgentPSSOUserRegistrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/connectors/',
    tbValidator(
      'query',
      Type.Object({
        ordering: Type.Optional(Type.String()),
        page: Type.Optional(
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
        page_size: Type.Optional(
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
        search: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/connectors/:connector_uuid/',
    tbValidator('param', Type.Object({ connector_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/endpoints/connectors/:connector_uuid/',
    tbValidator('param', Type.Object({ connector_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/connectors/:connector_uuid/used_by/',
    tbValidator('param', Type.Object({ connector_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/endpoints/connectors/types/', (c) => { throw new Error('Not implemented') })
  .get(
    '/endpoints/device_access_groups/',
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
        page: Type.Optional(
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
        page_size: Type.Optional(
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
        pbm_uuid: Type.Optional(Type.String({ format: 'uuid' })),
        search: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/device_access_groups/',
    tbValidator('json', DeviceAccessGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/device_access_groups/:pbm_uuid/',
    tbValidator('param', Type.Object({ pbm_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/endpoints/device_access_groups/:pbm_uuid/',
    tbValidator('param', Type.Object({ pbm_uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', DeviceAccessGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/endpoints/device_access_groups/:pbm_uuid/',
    tbValidator('param', Type.Object({ pbm_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/endpoints/device_access_groups/:pbm_uuid/',
    tbValidator('param', Type.Object({ pbm_uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', PatchedDeviceAccessGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/device_access_groups/:pbm_uuid/used_by/',
    tbValidator('param', Type.Object({ pbm_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/device_bindings/',
    tbValidator(
      'query',
      Type.Object({
        enabled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        order: Type.Optional(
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
        ordering: Type.Optional(Type.String()),
        page: Type.Optional(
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
        page_size: Type.Optional(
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
        policy: Type.Optional(Type.String({ format: 'uuid' })),
        policy__isnull: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        search: Type.Optional(Type.String()),
        target: Type.Optional(Type.String({ format: 'uuid' })),
        target_in: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
        timeout: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/device_bindings/',
    tbValidator('json', DeviceUserBindingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/device_bindings/:policy_binding_uuid/',
    tbValidator('param', Type.Object({ policy_binding_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/endpoints/device_bindings/:policy_binding_uuid/',
    tbValidator('param', Type.Object({ policy_binding_uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', DeviceUserBindingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/endpoints/device_bindings/:policy_binding_uuid/',
    tbValidator('param', Type.Object({ policy_binding_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/endpoints/device_bindings/:policy_binding_uuid/',
    tbValidator('param', Type.Object({ policy_binding_uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', PatchedDeviceUserBindingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/device_bindings/:policy_binding_uuid/used_by/',
    tbValidator('param', Type.Object({ policy_binding_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/devices/',
    tbValidator(
      'query',
      Type.Object({
        identifier: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
        page: Type.Optional(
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
        page_size: Type.Optional(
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
        search: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/endpoints/devices/', tbValidator('json', EndpointDeviceRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/endpoints/devices/:device_uuid/',
    tbValidator('param', Type.Object({ device_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/endpoints/devices/:device_uuid/',
    tbValidator('param', Type.Object({ device_uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', EndpointDeviceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/endpoints/devices/:device_uuid/',
    tbValidator('param', Type.Object({ device_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/endpoints/devices/:device_uuid/',
    tbValidator('param', Type.Object({ device_uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', PatchedEndpointDeviceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/devices/:device_uuid/used_by/',
    tbValidator('param', Type.Object({ device_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/endpoints/devices/summary/', (c) => { throw new Error('Not implemented') })
  .get(
    '/endpoints/fleet/connectors/',
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
        page: Type.Optional(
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
        page_size: Type.Optional(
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
        search: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/endpoints/fleet/connectors/', tbValidator('json', FleetConnectorRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/endpoints/fleet/connectors/:connector_uuid/',
    tbValidator('param', Type.Object({ connector_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/endpoints/fleet/connectors/:connector_uuid/',
    tbValidator('param', Type.Object({ connector_uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', FleetConnectorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/endpoints/fleet/connectors/:connector_uuid/',
    tbValidator('param', Type.Object({ connector_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/endpoints/fleet/connectors/:connector_uuid/',
    tbValidator('param', Type.Object({ connector_uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', PatchedFleetConnectorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/fleet/connectors/:connector_uuid/used_by/',
    tbValidator('param', Type.Object({ connector_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/google_chrome/connectors/',
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
        page: Type.Optional(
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
        page_size: Type.Optional(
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
        search: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/google_chrome/connectors/',
    tbValidator('json', GoogleChromeConnectorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/google_chrome/connectors/:connector_uuid/',
    tbValidator('param', Type.Object({ connector_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/endpoints/google_chrome/connectors/:connector_uuid/',
    tbValidator('param', Type.Object({ connector_uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', GoogleChromeConnectorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/endpoints/google_chrome/connectors/:connector_uuid/',
    tbValidator('param', Type.Object({ connector_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/endpoints/google_chrome/connectors/:connector_uuid/',
    tbValidator('param', Type.Object({ connector_uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', PatchedGoogleChromeConnectorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/google_chrome/connectors/:connector_uuid/used_by/',
    tbValidator('param', Type.Object({ connector_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/microsoft_intune/connectors/',
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
        page: Type.Optional(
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
        page_size: Type.Optional(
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
        search: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/microsoft_intune/connectors/',
    tbValidator('json', MicrosoftIntuneConnectorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/microsoft_intune/connectors/:connector_uuid/',
    tbValidator('param', Type.Object({ connector_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/endpoints/microsoft_intune/connectors/:connector_uuid/',
    tbValidator('param', Type.Object({ connector_uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', MicrosoftIntuneConnectorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/endpoints/microsoft_intune/connectors/:connector_uuid/',
    tbValidator('param', Type.Object({ connector_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/endpoints/microsoft_intune/connectors/:connector_uuid/',
    tbValidator('param', Type.Object({ connector_uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', PatchedMicrosoftIntuneConnectorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/microsoft_intune/connectors/:connector_uuid/used_by/',
    tbValidator('param', Type.Object({ connector_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
