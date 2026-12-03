import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/endpoints/agents/connectors/', sValidator('json', AgentConnectorRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/endpoints/agents/connectors/:connector_uuid/',
    sValidator('param', type({ connector_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/endpoints/agents/connectors/:connector_uuid/',
    sValidator('param', type({ connector_uuid: 'string.uuid' })),
    sValidator('json', AgentConnectorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/endpoints/agents/connectors/:connector_uuid/',
    sValidator('param', type({ connector_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/endpoints/agents/connectors/:connector_uuid/',
    sValidator('param', type({ connector_uuid: 'string.uuid' })),
    sValidator('json', PatchedAgentConnectorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/agents/connectors/:connector_uuid/mdm_config/',
    sValidator('param', type({ connector_uuid: 'string.uuid' })),
    sValidator('json', MDMConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/agents/connectors/:connector_uuid/used_by/',
    sValidator('param', type({ connector_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/endpoints/agents/connectors/agent_config/', (c) => { throw new Error('Not implemented') })
  .post(
    '/endpoints/agents/connectors/auth_fed/',
    sValidator('query', type({ device: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/agents/connectors/auth_ia/',
    sValidator('query', type({ 'login_hint?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/agents/connectors/check_in/',
    sValidator('json', DeviceFactsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/endpoints/agents/connectors/enroll/', sValidator('json', EnrollRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/endpoints/agents/enrollment_tokens/',
    sValidator(
      'query',
      type({
        'connector?': 'string.uuid',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'token_uuid?': 'string.uuid',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/agents/enrollment_tokens/',
    sValidator('json', EnrollmentTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/agents/enrollment_tokens/:token_uuid/',
    sValidator('param', type({ token_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/endpoints/agents/enrollment_tokens/:token_uuid/',
    sValidator('param', type({ token_uuid: 'string.uuid' })),
    sValidator('json', EnrollmentTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/endpoints/agents/enrollment_tokens/:token_uuid/',
    sValidator('param', type({ token_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/endpoints/agents/enrollment_tokens/:token_uuid/',
    sValidator('param', type({ token_uuid: 'string.uuid' })),
    sValidator('json', PatchedEnrollmentTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/agents/enrollment_tokens/:token_uuid/used_by/',
    sValidator('param', type({ token_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/agents/enrollment_tokens/:token_uuid/view_key/',
    sValidator('param', type({ token_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/agents/psso/ise/',
    sValidator(
      'query',
      type({
        'apple_enclave_key_id?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'user?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/agents/psso/ise/',
    sValidator('json', AppleIndependentSecureEnclaveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/agents/psso/ise/:uuid/',
    sValidator('param', type({ uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/endpoints/agents/psso/ise/:uuid/',
    sValidator('param', type({ uuid: 'string.uuid' })),
    sValidator('json', AppleIndependentSecureEnclaveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/endpoints/agents/psso/ise/:uuid/',
    sValidator('param', type({ uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/endpoints/agents/psso/ise/:uuid/',
    sValidator('param', type({ uuid: 'string.uuid' })),
    sValidator('json', PatchedAppleIndependentSecureEnclaveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/agents/psso/ise/:uuid/used_by/',
    sValidator('param', type({ uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/endpoints/agents/psso/register/device/', (c) => { throw new Error('Not implemented') })
  .post(
    '/endpoints/agents/psso/register/device/',
    sValidator('json', AgentPSSODeviceRegistrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/endpoints/agents/psso/register/device/', (c) => { throw new Error('Not implemented') })
  .post(
    '/endpoints/agents/psso/register/user/',
    sValidator('json', AgentPSSOUserRegistrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/connectors/',
    sValidator(
      'query',
      type({
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/connectors/:connector_uuid/',
    sValidator('param', type({ connector_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/endpoints/connectors/:connector_uuid/',
    sValidator('param', type({ connector_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/connectors/:connector_uuid/used_by/',
    sValidator('param', type({ connector_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/endpoints/connectors/types/', (c) => { throw new Error('Not implemented') })
  .get(
    '/endpoints/device_access_groups/',
    sValidator(
      'query',
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pbm_uuid?': 'string.uuid',
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/device_access_groups/',
    sValidator('json', DeviceAccessGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/device_access_groups/:pbm_uuid/',
    sValidator('param', type({ pbm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/endpoints/device_access_groups/:pbm_uuid/',
    sValidator('param', type({ pbm_uuid: 'string.uuid' })),
    sValidator('json', DeviceAccessGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/endpoints/device_access_groups/:pbm_uuid/',
    sValidator('param', type({ pbm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/endpoints/device_access_groups/:pbm_uuid/',
    sValidator('param', type({ pbm_uuid: 'string.uuid' })),
    sValidator('json', PatchedDeviceAccessGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/device_access_groups/:pbm_uuid/used_by/',
    sValidator('param', type({ pbm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/device_bindings/',
    sValidator(
      'query',
      type({
        'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'order?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'policy?': 'string.uuid',
        'policy__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'search?': 'string',
        'target?': 'string.uuid',
        'target_in?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'timeout?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/device_bindings/',
    sValidator('json', DeviceUserBindingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/device_bindings/:policy_binding_uuid/',
    sValidator('param', type({ policy_binding_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/endpoints/device_bindings/:policy_binding_uuid/',
    sValidator('param', type({ policy_binding_uuid: 'string.uuid' })),
    sValidator('json', DeviceUserBindingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/endpoints/device_bindings/:policy_binding_uuid/',
    sValidator('param', type({ policy_binding_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/endpoints/device_bindings/:policy_binding_uuid/',
    sValidator('param', type({ policy_binding_uuid: 'string.uuid' })),
    sValidator('json', PatchedDeviceUserBindingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/device_bindings/:policy_binding_uuid/used_by/',
    sValidator('param', type({ policy_binding_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/devices/',
    sValidator(
      'query',
      type({
        'identifier?': 'string',
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/endpoints/devices/', sValidator('json', EndpointDeviceRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/endpoints/devices/:device_uuid/',
    sValidator('param', type({ device_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/endpoints/devices/:device_uuid/',
    sValidator('param', type({ device_uuid: 'string.uuid' })),
    sValidator('json', EndpointDeviceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/endpoints/devices/:device_uuid/',
    sValidator('param', type({ device_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/endpoints/devices/:device_uuid/',
    sValidator('param', type({ device_uuid: 'string.uuid' })),
    sValidator('json', PatchedEndpointDeviceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/devices/:device_uuid/used_by/',
    sValidator('param', type({ device_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/endpoints/devices/summary/', (c) => { throw new Error('Not implemented') })
  .get(
    '/endpoints/fleet/connectors/',
    sValidator(
      'query',
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/endpoints/fleet/connectors/', sValidator('json', FleetConnectorRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/endpoints/fleet/connectors/:connector_uuid/',
    sValidator('param', type({ connector_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/endpoints/fleet/connectors/:connector_uuid/',
    sValidator('param', type({ connector_uuid: 'string.uuid' })),
    sValidator('json', FleetConnectorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/endpoints/fleet/connectors/:connector_uuid/',
    sValidator('param', type({ connector_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/endpoints/fleet/connectors/:connector_uuid/',
    sValidator('param', type({ connector_uuid: 'string.uuid' })),
    sValidator('json', PatchedFleetConnectorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/fleet/connectors/:connector_uuid/used_by/',
    sValidator('param', type({ connector_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/google_chrome/connectors/',
    sValidator(
      'query',
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/google_chrome/connectors/',
    sValidator('json', GoogleChromeConnectorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/google_chrome/connectors/:connector_uuid/',
    sValidator('param', type({ connector_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/endpoints/google_chrome/connectors/:connector_uuid/',
    sValidator('param', type({ connector_uuid: 'string.uuid' })),
    sValidator('json', GoogleChromeConnectorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/endpoints/google_chrome/connectors/:connector_uuid/',
    sValidator('param', type({ connector_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/endpoints/google_chrome/connectors/:connector_uuid/',
    sValidator('param', type({ connector_uuid: 'string.uuid' })),
    sValidator('json', PatchedGoogleChromeConnectorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/google_chrome/connectors/:connector_uuid/used_by/',
    sValidator('param', type({ connector_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/microsoft_intune/connectors/',
    sValidator(
      'query',
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/microsoft_intune/connectors/',
    sValidator('json', MicrosoftIntuneConnectorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/microsoft_intune/connectors/:connector_uuid/',
    sValidator('param', type({ connector_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/endpoints/microsoft_intune/connectors/:connector_uuid/',
    sValidator('param', type({ connector_uuid: 'string.uuid' })),
    sValidator('json', MicrosoftIntuneConnectorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/endpoints/microsoft_intune/connectors/:connector_uuid/',
    sValidator('param', type({ connector_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/endpoints/microsoft_intune/connectors/:connector_uuid/',
    sValidator('param', type({ connector_uuid: 'string.uuid' })),
    sValidator('json', PatchedMicrosoftIntuneConnectorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/microsoft_intune/connectors/:connector_uuid/used_by/',
    sValidator('param', type({ connector_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
